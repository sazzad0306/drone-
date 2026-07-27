import { Calculator, ChartLine } from "lucide-react"
import { ProfitCalculator } from "@/components/profit-calculator"

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/60 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
              <Calculator className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight text-foreground">Profit &amp; ROI</p>
              <p className="text-xs text-muted-foreground">E-commerce toolkit</p>
            </div>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary sm:inline-flex">
            <ChartLine className="size-3.5" aria-hidden="true" />
            Real-time calculation
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Hero */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-12">
          <h1 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            E-Com Profit &amp; ROI Calculator
          </h1>
          <p className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
            Know your exact net profit, margin, and advertising ROI in seconds. Enter your store
            numbers and watch the results update instantly.
          </p>
        </div>

        <ProfitCalculator />

        <footer className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          <p>
            Results are estimates based on your inputs. Always verify against your actual accounting
            records.
          </p>
        </footer>
      </main>
    </div>
  )
}
