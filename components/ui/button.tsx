import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-blue-400/50 focus-visible:ring-offset-2 active:scale-[0.98] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-gray-700/80 text-white hover:bg-gray-600/90 shadow-md hover:shadow-lg hover:scale-105",
        destructive:
          "bg-red-600/80 text-white hover:bg-red-600/90 shadow-md hover:shadow-lg focus-visible:ring-red-400/50 dark:focus-visible:ring-red-400/40 dark:bg-red-600/60 hover:scale-105",
        outline:
          "border border-gray-600/50 bg-gray-800/40 text-gray-200 shadow-sm hover:bg-gray-700/60 hover:text-white hover:border-gray-500/60 hover:shadow-md hover:scale-105 dark:bg-gray-800/30 dark:border-gray-600/50 dark:hover:bg-gray-700/50",
        secondary:
          "bg-gray-800/60 text-gray-200 hover:bg-gray-700/80 shadow-sm hover:shadow-md hover:scale-105",
        ghost:
          "text-gray-300 hover:bg-gray-700/50 hover:text-white hover:scale-105",
        link: "text-blue-400 underline-offset-4 hover:underline hover:text-blue-300",
      },
      size: {
        default: "h-10 px-5 py-2.5 has-[>svg]:px-4",
        sm: "h-8 rounded-lg gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-11 rounded-lg px-7 has-[>svg]:px-5",
        icon: "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
