import * as React from "react"
import { cn } from "@/lib/utils"

const badgeVariants = (variant = "default") => {
  const variants = {
    default: "border transparent bg-blue-600 text-white",
    secondary: "border transparent bg-blue-100 text-blue-900",
    destructive: "border transparent bg-red-600 text-white",
    outline: "border border-gray-300 text-gray-900",
    success: "border transparent bg-green-100 text-green-800",
    warning: "border transparent bg-yellow-100 text-yellow-800",
  }

  return cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors", variants[variant])
}

function Badge({ className, variant = "default", ...props }) {
  return <div className={cn(badgeVariants(variant), className)} {...props} />
}

export { Badge, badgeVariants }
