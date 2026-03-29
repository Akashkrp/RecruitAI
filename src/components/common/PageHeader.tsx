import * as React from 'react'
import { Badge } from './Badge'
import { cn } from "@/lib/utils"

export function PageHeader({ 
  title, 
  subtitle, 
  label, 
  action,
  className
}: { 
  title: string
  subtitle?: string
  label?: string
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("flex flex-col md:flex-row md:items-start justify-between gap-4 mb-8", className)}>
      <div>
        {label && <Badge variant="slate" className="mb-3">{label}</Badge>}
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
        {subtitle && <p className="text-slate-500 mt-2 text-sm max-w-xl leading-relaxed">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}
