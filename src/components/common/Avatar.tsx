import * as React from "react"
import { cn } from "@/lib/utils"

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
  alt?: string
  fallback: string
  size?: "sm" | "default" | "lg"
}

export function Avatar({ className, src, alt, fallback, size = "default", ...props }: AvatarProps) {
  const [error, setError] = React.useState(false)

  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    default: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-base",
  }

  return (
    <div
      className={cn(
        "relative flex shrink-0 overflow-hidden rounded-full bg-slate-100 items-center justify-center border border-slate-200",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {src && !error ? (
        <img
          src={src}
          alt={alt || "Avatar"}
          onError={() => setError(true)}
          className="aspect-square h-full w-full object-cover"
        />
      ) : (
        <span className="font-bold text-slate-600 tracking-wider">
          {fallback.substring(0, 2).toUpperCase()}
        </span>
      )}
    </div>
  )
}
