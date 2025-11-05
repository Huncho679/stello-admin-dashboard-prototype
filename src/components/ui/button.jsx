import * as React from "react"
import { cn } from "@/lib/utils"

const buttonVariants = (variant = "default", size = "md") => {
  const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50"

  const variants = {
    default: "bg-blue-600 text-white hover:bg-blue-700",
    destructive: "bg-red-600 text-white hover:bg-red-700",
    outline: "border border-gray-300 bg-white hover:bg-gray-100",
    secondary: "bg-blue-100 text-blue-900 hover:bg-blue-200",
    ghost: "hover:bg-gray-100",
    link: "text-blue-600 underline-offset-4 hover:underline",
  }

  const sizes = {
    sm: "h-9 px-3 text-xs",
    md: "h-10 px-4 py-2",
    lg: "h-11 px-8",
    icon: "h-10 w-10",
  }

  return cn(baseStyles, variants[variant], sizes[size])
}

const Button = React.forwardRef(({ className, variant = "default", size = "md", ...props }, ref) => (
  <button
    className={cn(buttonVariants(variant, size), className)}
    ref={ref}
    {...props}
  />
))
Button.displayName = "Button"

export { Button, buttonVariants }
