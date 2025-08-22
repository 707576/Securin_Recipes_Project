DROP TABLE IF EXISTS recipes;

-- Create recipes table
CREATE TABLE recipes (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    cuisine TEXT,
    description TEXT,
    rating NUMERIC(2,1),
    total_time INT,
    prep_time INT,
    cook_time INT,
    servings INT,
    calories INT,
    fat NUMERIC,
    protein NUMERIC,
    carbs NUMERIC
);

-- Indexes to optimize searching & filtering
CREATE INDEX idx_recipes_title ON recipes (title);
CREATE INDEX idx_recipes_cuisine ON recipes (cuisine);

-- Index for sorting by rating
CREATE INDEX idx_recipes_rating_desc 
ON recipes (rating DESC NULLS LAST);

-- Index for sorting by total_time
CREATE INDEX idx_recipes_total_time 
ON recipes (total_time);