import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-sm supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/wakeupwars-icon.png" alt="WakeUpWars Icon" width={32} height={32} className="rounded-lg" />
          <span className="text-xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
            WakeUpWars
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-primary">
            Home
          </Link>
          <Link href="/about" className="transition-colors hover:text-primary">
            About
          </Link>
          <Link href="/team" className="transition-colors hover:text-primary">
            Team
          </Link>
          <Link href="/tutorial" className="transition-colors hover:text-primary">
            Tutorial
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/download">
            <Button size="sm" className="font-semibold">
              Download Now
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
