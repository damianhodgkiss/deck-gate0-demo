// Minimal CSV row builder.
//
// KNOWN BUG: a field that contains a comma, a double-quote, or a newline must
// be quoted per RFC 4180 (wrap in double-quotes, double any embedded quote).
// This implementation just joins on commas, so those fields corrupt the row.

export function toCsvRow(fields) {
  return fields.join(",");
}

export function toCsv(rows) {
  if (rows.length === 0) return "";
  const keys = Object.keys(rows[0]);
  const header = toCsvRow(keys);
  const body = rows.map((row) => toCsvRow(keys.map((key) => row[key])));
  return [header, ...body].join("\n");
}
