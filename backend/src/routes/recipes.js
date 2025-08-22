import express from 'express';
import { query } from '../db.js';
import { parseOp } from '../utils/parseOps.js';

const router = express.Router();

// GET /api/recipes  (paginated, sorted by rating desc)
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100);
    const offset = (page - 1) * limit;

    const totalRes = await query('SELECT COUNT(*)::int AS count FROM recipes');
    const total = totalRes.rows[0].count;

    const dataRes = await query(
      `SELECT id, cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves
       FROM recipes
       ORDER BY rating DESC NULLS LAST, id ASC
       OFFSET $1 LIMIT $2`,
      [offset, limit]
    );

    res.json({ page, limit, total, data: dataRes.rows });
  } catch (err) {
    next(err);
  }
});

// GET /api/recipes/search
router.get('/search', async (req, res, next) => {
  try {
    const { title, cuisine } = req.query;
    const rating = parseOp(req.query.rating);
    const totalTime = parseOp(req.query.total_time);
    const calories = parseOp(req.query.calories);

    const where = [];
    const params = [];

    if (title) {
      params.push(`%${title}%`);
      where.push(`title ILIKE $${params.length}`);
    }

    if (cuisine) {
      params.push(cuisine);
      where.push(`cuisine = $${params.length}`);
    }

    if (rating) {
      params.push(rating.val);
      where.push(`rating ${rating.op} $${params.length}`);
    }

    if (totalTime) {
      params.push(totalTime.val);
      where.push(`total_time ${totalTime.op} $${params.length}`);
    }

    if (calories) {
      const calExpr = `NULLIF(regexp_replace((nutrients->>'calories')::text, '[^0-9.]', '', 'g'), '')::numeric`;
      params.push(calories.val);
      where.push(`${calExpr} ${calories.op} $${params.length}`);
    }

    const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const sql = `
      SELECT id, cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves
      FROM recipes
      ${whereSql}
      ORDER BY rating DESC NULLS LAST, id ASC
      LIMIT 200
    `;

    const { rows } = await query(sql, params);
    res.json({ data: rows });
  } catch (err) {
    next(err);
  }
});

export default router;
