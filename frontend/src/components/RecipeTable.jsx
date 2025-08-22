import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Pagination } from '@mui/material';
import Rating from 'react-rating-stars-component';

export default function RecipeTable({ rows, page, setPage, pageCount, mode, onRowClick }) {
  return (
    <>
      <TableContainer component={Paper} className="rounded-2xl shadow">
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Title</TableCell>
              <TableCell>Cuisine</TableCell>
              <TableCell>Rating</TableCell>
              <TableCell>Total Time</TableCell>
              <TableCell>Serves</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map(r => (
              <TableRow key={r.id} hover className="cursor-pointer" onClick={() => onRowClick(r)}>
                <TableCell>
                  <div className="truncate-2 max-w-xs" title={r.title}>{r.title}</div>
                </TableCell>
                <TableCell>{r.cuisine || '-'}</TableCell>
                <TableCell>
                  <Rating
                    value={Number(r.rating) || 0}
                    isHalf={true}
                    edit={false}
                    size={20}
                  />
                </TableCell>
                <TableCell>{r.total_time ?? '-'}</TableCell>
                <TableCell>{r.serves || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {mode === 'list' && (
        <div className="flex justify-center mt-4">
          <Pagination page={page} count={pageCount} color="primary" onChange={(_, p) => setPage(p)} />
        </div>
      )}
    </>
  );
}
