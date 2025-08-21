"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { MenuIcon } from "lucide-react"
import Link from "next/link"

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { href: "/birth-chart", label: "Birth Chart", icon: "🌟" },
    { href: "/horoscope", label: "Horoscope", icon: "🌙" },
    { href: "/chat", label: "Live Chat", icon: "💬" },
    { href: "/dashboard", label: "Dashboard", icon: "📊" },
  ]

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="lg:hidden">
          <MenuIcon className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-80 bg-gradient-to-br from-background via-card to-muted">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2 font-serif text-primary">
            <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-sm">✦</span>
            </div>
            Astral Insights
          </SheetTitle>
        </SheetHeader>

        <div className="mt-8 space-y-4">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-primary/5 transition-colors duration-200 group"
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-200">{item.icon}</span>
              <span className="font-medium text-primary group-hover:text-accent transition-colors duration-200">
                {item.label}
              </span>
            </Link>
          ))}

          <div className="pt-4 border-t border-border/50 space-y-3">
            <Button variant="ghost" className="w-full justify-start" onClick={() => setIsOpen(false)}>
              Sign In
            </Button>
            <Button
              className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
              onClick={() => setIsOpen(false)}
            >
              Get Started
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
