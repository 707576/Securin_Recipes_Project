import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { query } from '../src/db.js';

dotenv.config();

const SEED_JSON = process.env.SEED_JSON || '../US_recipes.json';
const BATCH_SIZE = Number(process.env.BATCH_SIZE || 1000);

function cleanNumber(n) {
  if (n === null || n === undefined) return null;
  const num = Number(n);
  return Number.isNaN(num) ? null : num;
}

(async function run() {
  try {
    const filePath = path.resolve(process.cwd(), SEED_JSON);
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw);

    const arr = Array.isArray(data) ? data : Object.values(data);

    console.log(`Loaded ${arr.length} recipes from ${SEED_JSON}`);

    await query('TRUNCATE TABLE recipes RESTART IDENTITY');

    let batch = [];
    for (const r of arr) {
      const row = {
        cuisine: r.cuisine ?? null,
        title: r.title ?? null,
        rating: cleanNumber(r.rating),
        prep_time: cleanNumber(r.prep_time),
        cook_time: cleanNumber(r.cook_time),
        total_time: cleanNumber(r.total_time),
        description: r.description ?? null,
        nutrients: r.nutrients ?? null,
        serves: r.serves ?? null
      };
      batch.push(row);
      if (batch.length >= BATCH_SIZE) {
        await insertBatch(batch);
        batch = [];
      }
    }
    if (batch.length) await insertBatch(batch);

    console.log('✔ Seeding complete');
    process.exit(0);
  } catch (e) {
    console.error('Seeder failed:', e);
    process.exit(1);
  }
})();

async function insertBatch(rows) {
  const values = [];
  const params = [];
  let i = 0;
  for (const r of rows) {
    params.push(r.cuisine, r.title, r.rating, r.prep_time, r.cook_time, r.total_time, r.description, JSON.stringify(r.nutrients), r.serves);
    const placeholders = Array.from({ length: 9 }, () => `$${++i}`);
    values.push(`(${placeholders.join(',')})`);
  }
  const sql = `
    INSERT INTO recipes (
      cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves
    ) VALUES ${values.join(',')}
  `;
  await query(sql, params);
  console.log(`Inserted ${rows.length} rows`);
}
