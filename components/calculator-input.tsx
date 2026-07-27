"use client"

import type { LucideIcon } from "lucide-react"
import { useId } from "react"

interface CalculatorInputProps {
  label: string
  value: string
  onChange: (value: string) => void
  icon: LucideIcon
  prefix?: string
  suffix?: string
  placeholder?: string
  hint?: string
  min?: number
  step?: number
}

export function CalculatorInput({
  label,
  value,
  onChange,
  icon: Icon,
  prefix,
  suffix,
  placeholder = "0",
  hint,
  min = 0,
  step = 0.01,
}: CalculatorInputProps) {
  const id = useId()

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="flex items-center gap-2 text-sm font-medium text-foreground">
        <span className="flex size-6 items-center justify-center rounded-md bg-accent text-accent-foreground">
          <Icon className="size-3.5" aria-hidden="true" />
        </span>
        {label}
      </label>
      <div className="group relative flex items-center rounded-lg border border-input bg-card transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/25">
        {prefix ? (
          <span className="pl-3 pr-1 text-sm font-medium text-muted-foreground select-none">{prefix}</span>
        ) : null}
        <input
          id={id}
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full bg-transparent py-2.5 text-base font-medium text-foreground outline-none placeholder:text-muted-foreground/60 [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
            prefix ? "pl-0" : "pl-3"
          } ${suffix ? "pr-1" : "pr-3"}`}
        />
        {suffix ? (
          <span className="pr-3 pl-1 text-sm font-medium text-muted-foreground select-none">{suffix}</span>
        ) : null}
      </div>
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  )
}
