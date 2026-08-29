// Minimal CSV row builder.

function escapeField(field) {
  if (/[",\n]/.test(field)) {
    return `"${field.replace(/"/g, '""')}"`;
  }
  return field;
}

export function toCsvRow(fields) {
  return fields.map(escapeField).join(",");
}

export function toCsv(rows) {
  return rows.map(toCsvRow).join("\n");
}
