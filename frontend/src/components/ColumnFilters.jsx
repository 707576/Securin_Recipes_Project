import React from 'react';
import { Button, MenuItem, TextField } from '@mui/material';

const Ops = ['>=', '<=', '=', '>', '<'];

export default function ColumnFilters({ filters, setFilters, onSearch, onClear }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mb-4">
      <TextField size="small" label="Title contains" value={filters.title} onChange={e => setFilters(v => ({ ...v, title: e.target.value }))} />
      <TextField size="small" label="Cuisine (exact)" value={filters.cuisine} onChange={e => setFilters(v => ({ ...v, cuisine: e.target.value }))} />

      <div className="flex gap-2">
        <TextField select size="small" label="Rating" value={filters.ratingOp} onChange={e => setFilters(v => ({ ...v, ratingOp: e.target.value }))} className="w-24">
          {Ops.map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
        </TextField>
        <TextField size="small" type="number" placeholder="4.5" value={filters.ratingVal} onChange={e => setFilters(v => ({ ...v, ratingVal: e.target.value }))} />
      </div>

      <div className="flex gap-2">
        <TextField select size="small" label="Total Time (min)" value={filters.timeOp} onChange={e => setFilters(v => ({ ...v, timeOp: e.target.value }))} className="w-36">
          {Ops.map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
        </TextField>
        <TextField size="small" type="number" placeholder="120" value={filters.timeVal} onChange={e => setFilters(v => ({ ...v, timeVal: e.target.value }))} />
      </div>

      <div className="flex gap-2">
        <TextField select size="small" label="Calories" value={filters.calOp} onChange={e => setFilters(v => ({ ...v, calOp: e.target.value }))} className="w-28">
          {Ops.map(o => <MenuItem key={o} value={o}>{o}</MenuItem>)}
        </TextField>
        <TextField size="small" type="number" placeholder="400" value={filters.calVal} onChange={e => setFilters(v => ({ ...v, calVal: e.target.value }))} />
      </div>

      <div className="md:col-span-5 flex gap-2 justify-end">
        <Button variant="contained" onClick={onSearch}>Search</Button>
        <Button variant="outlined" onClick={onClear}>Clear</Button>
      </div>
    </div>
  );
}
