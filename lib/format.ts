export function formatCurrency(value: number, currency = "USD", locale = "en-US") {
  if (!Number.isFinite(value)) return "—"
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(value)
}

export function formatNumber(value: number, locale = "en-US") {
  if (!Number.isFinite(value)) return "—"
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 2,
  }).format(value)
}

export function formatPercent(value: number, locale = "en-US") {
  if (!Number.isFinite(value)) return "—"
  return `${new Intl.NumberFormat(locale, {
    maximumFractionDigits: 1,
    minimumFractionDigits: 1,
  }).format(value)}%`
}

export const CURRENCIES: { code: string; symbol: string; label: string }[] = [
  { code: "USD", symbol: "$", label: "USD — US Dollar" },
  { code: "EUR", symbol: "€", label: "EUR — Euro" },
  { code: "GBP", symbol: "£", label: "GBP — British Pound" },
  { code: "BDT", symbol: "৳", label: "BDT — Bangladeshi Taka" },
  { code: "INR", symbol: "₹", label: "INR — Indian Rupee" },
  { code: "AUD", symbol: "$", label: "AUD — Australian Dollar" },
  { code: "CAD", symbol: "$", label: "CAD — Canadian Dollar" },
]
