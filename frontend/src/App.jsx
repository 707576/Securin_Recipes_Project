import React, { useEffect, useMemo, useState } from 'react';
import { Container, FormControl, InputLabel, MenuItem, Select, Typography } from '@mui/material';
import RecipeTable from './components/RecipeTable.jsx';
import RecipeDrawer from './components/RecipeDrawer.jsx';
import ColumnFilters from './components/ColumnFilters.jsx';
import { getRecipes, searchRecipes } from './lib/api.js';

const PAGE_SIZES = [15, 20, 25, 30, 40, 50];

export default function App() {
  const [recipes, setRecipes] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [total, setTotal] = useState(0);
  const [selected, setSelected] = useState(null);
  const [filters, setFilters] = useState({ title: '', cuisine: '', ratingOp: '>=', ratingVal: '', timeOp: '<=', timeVal: '', calOp: '<=', calVal: '' });
  const [mode, setMode] = useState('list'); // 'list' or 'search'

  useEffect(() => {
    if (mode === 'list') {
      (async () => {
        const res = await getRecipes(page, limit);
        setRecipes(res.data);
        setTotal(res.total);
      })();
    }
  }, [page, limit, mode]);

  const onSearch = async () => {
    const params = {};
    if (filters.title) params.title = filters.title;
    if (filters.cuisine) params.cuisine = filters.cuisine;
    if (filters.ratingVal) params.rating = `${filters.ratingOp}${filters.ratingVal}`;
    if (filters.timeVal) params.total_time = `${filters.timeOp}${filters.timeVal}`;
    if (filters.calVal) params.calories = `${filters.calOp}${filters.calVal}`;
    const { data } = await searchRecipes(params);
    setRecipes(data);
    setMode('search');
  };

  const onClear = async () => {
    setFilters({ title: '', cuisine: '', ratingOp: '>=', ratingVal: '', timeOp: '<=', timeVal: '', calOp: '<=', calVal: '' });
    setMode('list');
    setPage(1);
    const res = await getRecipes(1, limit);
    setRecipes(res.data);
    setTotal(res.total);
  };

  const pageCount = useMemo(() => Math.max(Math.ceil(total / limit), 1), [total, limit]);

  return (
    <Container maxWidth="lg" className="py-6">
      <Typography variant="h4" className="mb-4">Securin Recipes</Typography>

      <ColumnFilters filters={filters} setFilters={setFilters} onSearch={onSearch} onClear={onClear} />

      <div className="flex items-center gap-4 my-4">
        <div className="text-sm text-gray-600">{mode === 'list' ? `Page ${page} of ${pageCount}` : `${recipes.length} result(s)`}</div>
        <div className="ml-auto flex items-center gap-3">
          <FormControl size="small">
            <InputLabel id="limit-label">Rows</InputLabel>
            <Select labelId="limit-label" value={limit} label="Rows" onChange={(e) => setLimit(e.target.value)}>
              {PAGE_SIZES.map(n => <MenuItem key={n} value={n}>{n}</MenuItem>)}
            </Select>
          </FormControl>
        </div>
      </div>

      <RecipeTable
        rows={recipes}
        page={page}
        setPage={setPage}
        pageCount={pageCount}
        mode={mode}
        onRowClick={setSelected}
      />

      <RecipeDrawer recipe={selected} onClose={() => setSelected(null)} />

      {recipes.length === 0 && (
        <div className="text-center text-gray-500 my-12">
          {mode === 'search' ? 'No results found' : 'No data available'}
        </div>
      )}
    </Container>
  );
}
