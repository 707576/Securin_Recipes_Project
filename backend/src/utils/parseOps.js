// parse filter strings like ">=4.5", "<=120", "=300"
export function parseOp(input) {
  if (!input || typeof input !== 'string') return null;
  const m = input.match(/^(<=|>=|=|<|>)(.*)$/);
  if (!m) return null;
  const op = m[1];
  const raw = m[2].trim();
  const val = raw === '' ? null : Number(raw);
  if (val === null || Number.isNaN(val)) return null;
  return { op, val };
}
