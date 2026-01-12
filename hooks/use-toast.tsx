"use client"

import * as React from "react"

type ToastOptions = {
  title: string
  description?: string
  duration?: number
}

type InternalToast = ToastOptions & { id: string }

const emitter = typeof window !== "undefined" ? new EventTarget() : null

export function toast(opts: ToastOptions) {
  if (!emitter) return
  emitter.dispatchEvent(new CustomEvent("toast", { detail: opts }))
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = React.useState<InternalToast[]>([])

  React.useEffect(() => {
    if (!emitter) return
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail as ToastOptions
      const id = String(Date.now()) + Math.random().toString(36).slice(2, 8)
      const item: InternalToast = { id, ...detail }
      setToasts((s) => [...s, item])
      const duration = detail.duration ?? 4000
      setTimeout(() => {
        setToasts((s) => s.filter((t) => t.id !== id))
      }, duration)
    }
    emitter.addEventListener("toast", handler)
    return () => emitter.removeEventListener("toast", handler)
  }, [])

  return (
    <>
      {children}
      <div className="fixed right-4 bottom-6 z-50 flex flex-col gap-3">
        {toasts.map((t) => (
          <div key={t.id} className="rounded-md bg-card px-4 py-3 shadow-md border" role="status">
            <div className="font-medium">{t.title}</div>
            {t.description ? <div className="text-sm text-muted-foreground">{t.description}</div> : null}
          </div>
        ))}
      </div>
    </>
  )
}

export function useToast() {
  return React.useMemo(() => ({ toast }), [])
}

export default useToast
