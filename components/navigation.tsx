"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const links = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Products" },
    { href: "/contact", label: "Contact" },
  ]

  return (
  <nav className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/80 supports-backdrop-filter:backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
          <img src="/logo.png" alt="Gt Construction and Transportation Logo" className="h-13 w-13 object-contain bg-transparent" />
          <p className="flex flex-wrap max-lg:w-1/2 leading-[20px]">Gt Construction and Transportation</p>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-muted-foreground transition hover:text-foreground">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <Link href="/contact">
            <Button size="sm" className="rounded-full bg-primary px-5 text-primary-foreground shadow-lg shadow-primary/30 hover:bg-primary/90">
              Request a quote
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden" aria-label="Toggle navigation">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t border-border/60 bg-background/95 px-4 pb-6 pt-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setIsOpen(false)}>
              <Button className="h-12 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                Request a quote
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
