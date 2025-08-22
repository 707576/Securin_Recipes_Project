import React, { Fragment } from 'react';
import { Drawer, Box, Typography, Divider, Chip } from '@mui/material';

const NUTRIENTS_KEYS = [
  'calories',
  'carbohydrateContent',
  'cholesterolContent',
  'fiberContent',
  'proteinContent',
  'saturatedFatContent',
  'sodiumContent',
  'sugarContent',
  'fatContent'
];

export default function RecipeDrawer({ recipe, onClose }) {
  return (
    <Drawer anchor="right" open={!!recipe} onClose={onClose}>
      <Box sx={{ width: 420 }} className="p-5">
        {recipe ? (
          <Fragment>
            <div className="flex items-center gap-2 mb-2">
              <Typography variant="h6" className="truncate" title={recipe.title}>{recipe.title}</Typography>
              {recipe.cuisine && <Chip label={recipe.cuisine} size="small" />}
            </div>

            <Divider className="my-3" />

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div className="font-semibold">Total Time</div>
              <div>{recipe.total_time ?? '-'}</div>

              <div className="font-semibold">Prep/Cook</div>
              <div>{[recipe.prep_time ?? '-', recipe.cook_time ?? '-'].join(' / ')}</div>

              <div className="font-semibold">Serves</div>
              <div>{recipe.serves || '-'}</div>
            </div>

            <Divider className="my-3" />

            <Typography variant="subtitle1" className="mb-1">Description</Typography>
            <Typography variant="body2" className="text-gray-700 whitespace-pre-wrap">{recipe.description || '—'}</Typography>

            <Divider className="my-3" />

            <Typography variant="subtitle1" className="mb-2">Nutrients</Typography>
            <table className="w-full text-sm">
              <tbody>
                {NUTRIENTS_KEYS.map(key => (
                  <tr key={key} className="border-b last:border-0">
                    <td className="py-1 pr-3 font-medium">{key}</td>
                    <td className="py-1">{recipe.nutrients?.[key] ?? '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Fragment>
        ) : null}
      </Box>
    </Drawer>
  );
}
