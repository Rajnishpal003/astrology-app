"use client"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { MobileNav } from "@/components/mobile-nav"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState,useEffect } from "react"
import {  onAuthStateChanged, signOut, User } from "firebase/auth"

import Auth from "@/components/Auth"

import { auth } from "@/lib/firebase";
export default function HomePage() {
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [currentUser, setCurrentUser] = useState<User | null>(null)

   useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    })
    return () => unsubscribe()
  }, [])

  const handleSignOut = async () => {
    try {
      await signOut(auth)
      setCurrentUser(null)
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }


  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-muted">
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-lg">✦</span>
            </div>
            <h1 className="font-serif font-black text-xl text-primary">Astral Insights</h1>
          </Link>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link href="/birth-chart" className="nav-link">Birth Chart</Link>
            <Link href="/horoscope" className="nav-link">Horoscope</Link>
            <Link href="/chat" className="nav-link">Live Chat</Link>
            <Link href="/dashboard" className="nav-link">Dashboard</Link>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-2">
            {currentUser ? (
              <Button
                size="sm"
                className="bg-red-500 text-white hover:bg-red-600"
                onClick={handleSignOut}
              >
                Sign Out
              </Button>
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="hidden sm:inline-flex"
                  onClick={() => setIsOpen(true)}
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                  onClick={() => setIsOpen(true)}
                >
                  Get Started
                </Button>
              </>
            )}
            <MobileNav />
          </div>
        </div>
      </header>

      {/* Auth Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Sign in to Astral Insights</DialogTitle>
          </DialogHeader>
           <Auth /> 
        </DialogContent>
      </Dialog>
   
    

      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <Badge
              variant="secondary"
              className="mb-4 bg-accent/10 text-accent border-accent/20 animate-pulse hover:animate-none transition-all duration-300"
            >
              ✨ Discover Your Cosmic Destiny
            </Badge>

            <h1 className="font-serif font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-primary mb-4 sm:mb-6 leading-tight animate-in fade-in-0 slide-in-from-bottom-4 duration-700">
              Your Personal
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-gradient">
                {" "}
                Astrology{" "}
              </span>
              Guide
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-200">
              Unlock the mysteries of the cosmos with personalized birth charts, daily horoscopes, and live
              consultations with professional astrologers.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center animate-in fade-in-0 slide-in-from-bottom-4 duration-700 delay-400">
              <Link href="/birth-chart">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-base sm:text-lg px-6 sm:px-8 transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                  Create Birth Chart
                </Button>
              </Link>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto text-base sm:text-lg px-6 sm:px-8 border-primary/20 hover:bg-primary/5 bg-transparent transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                View Sample Reading
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-16 sm:top-20 left-4 sm:left-10 text-accent/30 text-xl sm:text-2xl animate-pulse">
            ✦
          </div>
          <div className="absolute top-24 sm:top-32 right-8 sm:right-20 text-primary/20 text-base sm:text-lg animate-pulse delay-1000">
            ✧
          </div>
          <div className="absolute bottom-32 sm:bottom-40 left-8 sm:left-20 text-secondary/30 text-lg sm:text-xl animate-pulse delay-500">
            ✦
          </div>
          <div className="absolute bottom-16 sm:bottom-20 right-4 sm:right-10 text-accent/20 text-xl sm:text-2xl animate-pulse delay-1500">
            ✧
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-primary mb-4">
              Explore Your Cosmic Journey
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive astrology tools and insights to guide your path through life's mysteries.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <Card className="border-border/50 hover:border-primary/30 transition-all duration-300 group hover:scale-105 hover:shadow-xl">
              <CardHeader className="pb-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:from-primary/20 group-hover:to-accent/20 transition-all duration-300 group-hover:scale-110">
                  <span className="text-2xl">🌟</span>
                </div>
                <CardTitle className="font-serif text-lg sm:text-xl">Birth Chart Analysis</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Generate detailed natal charts with precise planetary positions and personalized interpretations.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-primary/30 transition-all duration-300 group hover:scale-105 hover:shadow-xl">
              <CardHeader className="pb-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-secondary/10 to-accent/10 flex items-center justify-center mb-4 group-hover:from-secondary/20 group-hover:to-accent/20 transition-all duration-300 group-hover:scale-110">
                  <span className="text-2xl">🌙</span>
                </div>
                <CardTitle className="font-serif text-lg sm:text-xl">Daily Horoscopes</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Receive personalized daily, weekly, and monthly forecasts based on your unique astrological profile.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-border/50 hover:border-primary/30 transition-all duration-300 group hover:scale-105 hover:shadow-xl sm:col-span-2 lg:col-span-1">
              <CardHeader className="pb-4">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-accent/10 to-primary/10 flex items-center justify-center mb-4 group-hover:from-accent/20 group-hover:to-primary/20 transition-all duration-300 group-hover:scale-110">
                  <span className="text-2xl">💬</span>
                </div>
                <CardTitle className="font-serif text-lg sm:text-xl">Live Astrologer Chat</CardTitle>
                <CardDescription className="text-sm sm:text-base">
                  Connect with certified astrologers for real-time guidance and personalized consultations.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 bg-gradient-to-r from-primary/5 via-accent/5 to-secondary/5">
        <div className="container mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-serif font-bold text-2xl sm:text-3xl md:text-4xl text-primary mb-4">
              Begin Your Cosmic Journey Today
            </h2>
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8">
              Join thousands of seekers who have discovered their true path through the wisdom of the stars.
            </p>
            <Link href="/birth-chart">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-base sm:text-lg px-6 sm:px-8 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                Start Free Reading
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 sm:py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-6 w-6 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-sm">✦</span>
              </div>
              <span className="font-serif font-bold text-primary">Astral Insights</span>
            </Link>
            <p className="text-sm text-muted-foreground text-center sm:text-right">
              © 2024 Astral Insights. Guiding souls through cosmic wisdom.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
