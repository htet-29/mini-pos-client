export function formatNumber(n) {
  return Number(n)
    .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2})
}
