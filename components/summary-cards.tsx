"use client"

import {
  TrendingUp,
  TrendingDown,
  Wallet,
  Receipt,
  Percent,
  Target,
  BadgePercent,
} from "lucide-react"
import { formatCurrency, formatPercent } from "@/lib/format"

export interface Results {
  revenue: number
  expenses: number
  productCostTotal: number
  deliveryCostTotal: number
  adSpend: number
  netProfit: number
  profitMargin: number
  roi: number
  breakEvenAdSpend: number
  profitPerOrder: number
  orders: number
  isProfit: boolean
  hasData: boolean
}

function StatCard({
  title,
  value,
  icon: Icon,
  sub,
  tone = "neutral",
  emphasis = false,
}: {
  title: string
  value: string
  icon: typeof Wallet
  sub?: string
  tone?: "neutral" | "profit" | "loss"
  emphasis?: boolean
}) {
  const toneRing =
    tone === "profit"
      ? "border-primary/30"
      : tone === "loss"
        ? "border-destructive/30"
        : "border-border"

  const iconWrap =
    tone === "profit"
      ? "bg-primary/15 text-primary"
      : tone === "loss"
        ? "bg-destructive/15 text-destructive"
        : "bg-accent text-accent-foreground"

  const valueColor =
    tone === "profit" ? "text-primary" : tone === "loss" ? "text-destructive" : "text-foreground"

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border ${toneRing} bg-card p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
        emphasis ? "sm:col-span-2 lg:col-span-1" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <span className={`flex size-9 items-center justify-center rounded-lg ${iconWrap}`}>
          <Icon className="size-4.5" aria-hidden="true" />
        </span>
      </div>
      <p className={`mt-3 font-mono text-2xl font-semibold tracking-tight tabular-nums ${valueColor}`}>
        {value}
      </p>
      {sub ? <p className="mt-1 text-xs text-muted-foreground">{sub}</p> : null}
    </div>
  )
}

export function SummaryCards({ results, currency }: { results: Results; currency: string }) {
  const {
    revenue,
    expenses,
    productCostTotal,
    deliveryCostTotal,
    adSpend,
    netProfit,
    profitMargin,
    roi,
    breakEvenAdSpend,
    orders,
    isProfit,
  } = results

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <StatCard
        title="Total Revenue"
        value={formatCurrency(revenue, currency)}
        icon={Wallet}
        sub={`${orders || 0} order${orders === 1 ? "" : "s"} × selling price`}
      />
      <StatCard
        title="Total Expenses"
        value={formatCurrency(expenses, currency)}
        icon={Receipt}
        sub={`Product ${formatCurrency(productCostTotal, currency)} · Delivery ${formatCurrency(
          deliveryCostTotal,
          currency,
        )} · Ads ${formatCurrency(adSpend, currency)}`}
      />
      <StatCard
        title={isProfit ? "Net Profit" : "Net Loss"}
        value={formatCurrency(netProfit, currency)}
        icon={isProfit ? TrendingUp : TrendingDown}
        tone={isProfit ? "profit" : "loss"}
        sub={isProfit ? "Revenue minus all expenses" : "Expenses exceed revenue"}
        emphasis
      />
      <StatCard
        title="Profit Margin"
        value={formatPercent(profitMargin)}
        icon={Percent}
        tone={profitMargin >= 0 ? "profit" : "loss"}
        sub="Net profit as % of revenue"
      />
      <StatCard
        title="Advertising ROI"
        value={formatPercent(roi)}
        icon={BadgePercent}
        tone={roi >= 0 ? "profit" : "loss"}
        sub="Return on total ad spend"
      />
      <StatCard
        title="Break-even Ad / Order"
        value={formatCurrency(breakEvenAdSpend, currency)}
        icon={Target}
        sub="Max ad cost per order before loss"
      />
    </div>
  )
}
