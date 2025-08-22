# Backend (Express + PostgreSQL)

## Setup
1. Ensure PostgreSQL is running and create a DB, e.g. `recipes_db`.
2. Load schema:
   ```bash
   psql "postgres://postgres:postgres@localhost:5432/recipes_db" -f schema.sql
   ```
3. Install & run:
   ```bash
   npm install
   npm run seed
   npm start
   ```

## Endpoints
- `GET /api/recipes?page=1&limit=10` → `{ page, limit, total, data }` (sorted by rating desc)
- `GET /api/recipes/search?title=pie&cuisine=American&rating=>=4.5&total_time=<=120&calories=<=400` → `{ data }`

Notes:
- Title uses case-insensitive partial match (`ILIKE`).
- Cuisine is exact match.
- Numeric filters support `<=, >=, =, <, >`.
- Calories parsed from `nutrients.calories` (e.g., `"389 kcal" → 389`).

Health check: `GET /health` → `{ "ok": true }`.
