// Minimal CSV row builder.

// Driftwood fix: quote fields containing a comma, double-quote, or newline per RFC 4180, doubling any embedded quotes.
function quoteCsvField(field) {
  if (/[",\n]/.test(field)) {
    return `"${field.replace(/"/g, '""')}"`;
  }
  return field;
}

export function toCsvRow(fields) {
  // Driftwood fix: quote each field before joining so commas/quotes/newlines in values don't corrupt the row.
  return fields.map(quoteCsvField).join(",");
}

export function toCsv(rows) {
  return rows.map(toCsvRow).join("\n");
}
