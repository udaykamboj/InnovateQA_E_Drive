"use client"

import * as React from "react"

type TooltipContextType = {
  open: boolean
  setOpen: (v: boolean) => void
}

const TooltipContext = React.createContext<TooltipContextType | null>(null)

export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}

export function Tooltip({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="relative inline-block" data-tooltip-container>
      <TooltipContext.Provider value={{ open, setOpen }}>
        {children}
      </TooltipContext.Provider>
    </div>
  )
}

type TriggerProps = {
  children: React.ReactElement | React.ReactNode
  asChild?: boolean
}

export function TooltipTrigger({ children, asChild }: TriggerProps) {
  const ctx = React.useContext(TooltipContext)
  if (!ctx) return <>{children}</>

  const handlers = {
    onMouseEnter: () => ctx.setOpen(true),
    onMouseLeave: () => ctx.setOpen(false),
    onFocus: () => ctx.setOpen(true),
    onBlur: () => ctx.setOpen(false),
  }

  if (asChild && React.isValidElement(children)) {
    return React.cloneElement(children as React.ReactElement, handlers)
  }

  return (
    <button type="button" {...handlers}>
      {children}
    </button>
  )
}

export function TooltipContent({ children, side = "top", className = "" }: { children: React.ReactNode; side?: "top" | "bottom" | "left" | "right"; className?: string }) {
  const ctx = React.useContext(TooltipContext)
  if (!ctx) return null

  const base = "pointer-events-none absolute z-50 transform opacity-0 scale-95 transition-all"
  const visible = ctx.open ? "opacity-100 scale-100" : "opacity-0 scale-95"

  const positionClass = (() => {
    switch (side) {
      case "bottom":
        return "left-1/2 -translate-x-1/2 top-full mt-2"
      case "left":
        return "right-full mr-2 top-1/2 -translate-y-1/2"
      case "right":
        return "left-full ml-2 top-1/2 -translate-y-1/2"
      case "top":
      default:
        return "left-1/2 -translate-x-1/2 bottom-full mb-2"
    }
  })()

  return (
    <div role="tooltip" className={`${base} ${visible} ${positionClass} ${className}`}>
      <div className="rounded-md bg-foreground text-background px-2 py-1 text-sm">{children}</div>
    </div>
  )
}

export default Tooltip
