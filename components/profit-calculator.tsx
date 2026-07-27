"use client"

import { useMemo, useState } from "react"
import {
  ShoppingCart,
  Tag,
  Truck,
  Megaphone,
  Package,
  RotateCcw,
  Info,
} from "lucide-react"
import { CalculatorInput } from "@/components/calculator-input"
import { SummaryCards, type Results } from "@/components/summary-cards"
import { CURRENCIES, formatCurrency } from "@/lib/format"

const DEFAULTS = {
  buyingCost: "8",
  sellingPrice: "25",
  deliveryCost: "3",
  adSpend: "400",
  orders: "120",
}

function toNumber(value: string) {
  const n = Number.parseFloat(value)
  return Number.isFinite(n) && n >= 0 ? n : 0
}

export function ProfitCalculator() {
  const [buyingCost, setBuyingCost] = useState(DEFAULTS.buyingCost)
  const [sellingPrice, setSellingPrice] = useState(DEFAULTS.sellingPrice)
  const [deliveryCost, setDeliveryCost] = useState(DEFAULTS.deliveryCost)
  const [adSpend, setAdSpend] = useState(DEFAULTS.adSpend)
  const [orders, setOrders] = useState(DEFAULTS.orders)
  const [currency, setCurrency] = useState("USD")

  const results: Results = useMemo(() => {
    const buy = toNumber(buyingCost)
    const sell = toNumber(sellingPrice)
    const delivery = toNumber(deliveryCost)
    const ads = toNumber(adSpend)
    const orderCount = Math.floor(toNumber(orders))

    const revenue = sell * orderCount
    const productCostTotal = buy * orderCount
    const deliveryCostTotal = delivery * orderCount
    const expenses = productCostTotal + deliveryCostTotal + ads
    const netProfit = revenue - expenses

    const profitMargin = revenue > 0 ? (netProfit / revenue) * 100 : 0
    const roi = ads > 0 ? (netProfit / ads) * 100 : Number.NaN
    const breakEvenAdSpend = sell - buy - delivery
    const profitPerOrder = orderCount > 0 ? netProfit / orderCount : Number.NaN

    return {
      revenue,
      expenses,
      productCostTotal,
      deliveryCostTotal,
      adSpend: ads,
      netProfit,
      profitMargin,
      roi,
      breakEvenAdSpend,
      profitPerOrder,
      orders: orderCount,
      isProfit: netProfit >= 0,
      hasData: revenue > 0 || expenses > 0,
    }
  }, [buyingCost, sellingPrice, deliveryCost, adSpend, orders])

  const reset = () => {
    setBuyingCost("")
    setSellingPrice("")
    setDeliveryCost("")
    setAdSpend("")
    setOrders("")
  }

  const loadExample = () => {
    setBuyingCost(DEFAULTS.buyingCost)
    setSellingPrice(DEFAULTS.sellingPrice)
    setDeliveryCost(DEFAULTS.deliveryCost)
    setAdSpend(DEFAULTS.adSpend)
    setOrders(DEFAULTS.orders)
  }

  // expense breakdown segments for the bar
  const totalExpenses = results.expenses
  const segments = [
    { label: "Product", value: results.productCostTotal, className: "bg-chart-1" },
    { label: "Delivery", value: results.deliveryCostTotal, className: "bg-chart-3" },
    { label: "Ads", value: results.adSpend, className: "bg-chart-4" },
  ]

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
      {/* Inputs */}
      <section
        aria-label="Business inputs"
        className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6"
      >
        <div className="mb-5 flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-semibold text-foreground">Your Numbers</h2>
            <p className="text-sm text-muted-foreground">Enter your store metrics</p>
          </div>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <RotateCcw className="size-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>

        <div className="flex flex-col gap-4">
          <CalculatorInput
            label="Product Buying Cost"
            value={buyingCost}
            onChange={setBuyingCost}
            icon={ShoppingCart}
            prefix="$"
            hint="Cost to source one unit"
          />
          <CalculatorInput
            label="Selling Price"
            value={sellingPrice}
            onChange={setSellingPrice}
            icon={Tag}
            prefix="$"
            hint="Price charged per unit"
          />
          <CalculatorInput
            label="Delivery & Packaging Cost"
            value={deliveryCost}
            onChange={setDeliveryCost}
            icon={Truck}
            prefix="$"
            hint="Fulfilment cost per order"
          />
          <CalculatorInput
            label="Total Facebook Ad Spend"
            value={adSpend}
            onChange={setAdSpend}
            icon={Megaphone}
            prefix="$"
            hint="Total spent across all ads"
          />
          <CalculatorInput
            label="Number of Orders / Sales"
            value={orders}
            onChange={setOrders}
            icon={Package}
            step={1}
            hint="Total confirmed orders"
          />
        </div>

        <button
          type="button"
          onClick={loadExample}
          className="mt-5 w-full rounded-lg border border-dashed border-border py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-ring hover:text-foreground"
        >
          Load example data
        </button>
      </section>

      {/* Results */}
      <section aria-label="Calculated results" className="flex flex-col gap-6">
        <SummaryCards results={results} currency={currency} />

        {/* Expense breakdown + per-order profit */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-foreground">Expense Breakdown</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Where every dollar of cost goes
            </p>
            <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-secondary">
              {totalExpenses > 0 ? (
                segments.map((s) => (
                  <div
                    key={s.label}
                    className={`${s.className} h-full transition-all duration-500`}
                    style={{ width: `${(s.value / totalExpenses) * 100}%` }}
                    aria-hidden="true"
                  />
                ))
              ) : (
                <div className="h-full w-full bg-muted" aria-hidden="true" />
              )}
            </div>
            <ul className="mt-4 flex flex-col gap-2.5">
              {segments.map((s) => (
                <li key={s.label} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span className={`size-2.5 rounded-full ${s.className}`} aria-hidden="true" />
                    {s.label}
                  </span>
                  <span className="font-mono font-medium tabular-nums text-foreground">
                    {formatCurrency(s.value, currency)}
                    <span className="ml-1.5 text-xs text-muted-foreground">
                      {totalExpenses > 0 ? `${Math.round((s.value / totalExpenses) * 100)}%` : "0%"}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Per-Order Snapshot</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">Profit performance for each sale</p>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span
                className={`font-mono text-4xl font-semibold tracking-tight tabular-nums ${
                  results.isProfit ? "text-primary" : "text-destructive"
                }`}
              >
                {Number.isFinite(results.profitPerOrder)
                  ? formatCurrency(results.profitPerOrder, currency)
                  : "—"}
              </span>
              <span className="text-sm text-muted-foreground">/ order</span>
            </div>
            <div className="mt-4 rounded-lg bg-accent/60 p-3">
              <p className="flex items-start gap-2 text-xs leading-relaxed text-accent-foreground">
                <Info className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                <span>
                  You can spend up to{" "}
                  <strong className="font-semibold">
                    {formatCurrency(Math.max(results.breakEvenAdSpend, 0), currency)}
                  </strong>{" "}
                  on ads per order before this product starts losing money.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Currency selector */}
        <div className="flex flex-wrap items-center justify-end gap-2">
          <label htmlFor="currency" className="text-xs font-medium text-muted-foreground">
            Currency
          </label>
          <select
            id="currency"
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="rounded-lg border border-input bg-card px-3 py-1.5 text-sm font-medium text-foreground outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/25"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </section>
    </div>
  )
}
