"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, StarIcon, TrendingUpIcon, HeartIcon, BriefcaseIcon, DollarSignIcon } from "lucide-react"
import { HoroscopeCard } from "@/components/horoscope-card"
import { PersonalizedHoroscope } from "@/components/personalized-horoscope"

const zodiacSigns = [
  { name: "Aries", symbol: "♈", dates: "Mar 21 - Apr 19", element: "Fire" },
  { name: "Taurus", symbol: "♉", dates: "Apr 20 - May 20", element: "Earth" },
  { name: "Gemini", symbol: "♊", dates: "May 21 - Jun 20", element: "Air" },
  { name: "Cancer", symbol: "♋", dates: "Jun 21 - Jul 22", element: "Water" },
  { name: "Leo", symbol: "♌", dates: "Jul 23 - Aug 22", element: "Fire" },
  { name: "Virgo", symbol: "♍", dates: "Aug 23 - Sep 22", element: "Earth" },
  { name: "Libra", symbol: "♎", dates: "Sep 23 - Oct 22", element: "Air" },
  { name: "Scorpio", symbol: "♏", dates: "Oct 23 - Nov 21", element: "Water" },
  { name: "Sagittarius", symbol: "♐", dates: "Nov 22 - Dec 21", element: "Fire" },
  { name: "Capricorn", symbol: "♑", dates: "Dec 22 - Jan 19", element: "Earth" },
  { name: "Aquarius", symbol: "♒", dates: "Jan 20 - Feb 18", element: "Air" },
  { name: "Pisces", symbol: "♓", dates: "Feb 19 - Mar 20", element: "Water" },
]

export default function HoroscopePage() {
  const [selectedSign, setSelectedSign] = useState<string>("Aries")
  const [activeTab, setActiveTab] = useState("daily")

  const currentSign = zodiacSigns.find((sign) => sign.name === selectedSign)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-muted">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-primary-foreground font-serif font-bold text-lg">✦</span>
            </div>
            <h1 className="font-serif font-black text-xl text-primary">Astral Insights</h1>
          </div>
          <Button variant="ghost" onClick={() => window.history.back()}>
            ← Back to Home
          </Button>
        </div>
      </header>

      <div className="container mx-auto py-8 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-accent/10 text-accent border-accent/20">
              🌙 Cosmic Forecasts
            </Badge>
            <h1 className="font-serif font-black text-3xl md:text-4xl text-primary mb-4">Your Personal Horoscope</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover what the stars have in store for you with personalized daily, weekly, and monthly forecasts.
            </p>
          </div>

          {/* Sign Selection */}
          <div className="mb-8">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-serif text-xl flex items-center gap-2">
                  <StarIcon className="h-5 w-5 text-primary" />
                  Select Your Zodiac Sign
                </CardTitle>
                <CardDescription>Choose your sun sign to receive personalized horoscope readings.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <Select value={selectedSign} onValueChange={setSelectedSign}>
                    <SelectTrigger className="w-full sm:w-64">
                      <SelectValue placeholder="Choose your sign" />
                    </SelectTrigger>
                    <SelectContent>
                      {zodiacSigns.map((sign) => (
                        <SelectItem key={sign.name} value={sign.name}>
                          <div className="flex items-center gap-2">
                            <span className="text-lg">{sign.symbol}</span>
                            <div>
                              <div className="font-medium">{sign.name}</div>
                              <div className="text-xs text-muted-foreground">{sign.dates}</div>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {currentSign && (
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <span className="text-2xl">{currentSign.symbol}</span>
                      </div>
                      <div>
                        <h3 className="font-serif font-semibold text-primary">{currentSign.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {currentSign.dates} • {currentSign.element} Sign
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Horoscope Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3 bg-muted/50">
              <TabsTrigger value="daily" className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                Daily
              </TabsTrigger>
              <TabsTrigger value="weekly" className="flex items-center gap-2">
                <TrendingUpIcon className="h-4 w-4" />
                Weekly
              </TabsTrigger>
              <TabsTrigger value="monthly" className="flex items-center gap-2">
                <StarIcon className="h-4 w-4" />
                Monthly
              </TabsTrigger>
            </TabsList>

            <TabsContent value="daily" className="space-y-6">
              <PersonalizedHoroscope sign={selectedSign} period="daily" />
              <div className="grid md:grid-cols-3 gap-6">
                <HoroscopeCard
                  title="Love & Relationships"
                  icon={<HeartIcon className="h-5 w-5" />}
                  content="Venus brings harmony to your relationships today. Single? Keep your heart open to unexpected connections."
                  rating={4}
                  color="from-pink-500/20 to-red-500/20"
                />
                <HoroscopeCard
                  title="Career & Work"
                  icon={<BriefcaseIcon className="h-5 w-5" />}
                  content="Your leadership qualities shine bright today. A new opportunity may present itself before noon."
                  rating={5}
                  color="from-blue-500/20 to-purple-500/20"
                />
                <HoroscopeCard
                  title="Money & Finance"
                  icon={<DollarSignIcon className="h-5 w-5" />}
                  content="Be cautious with spending today. A financial decision made now could have long-term benefits."
                  rating={3}
                  color="from-green-500/20 to-emerald-500/20"
                />
              </div>
            </TabsContent>

            <TabsContent value="weekly" className="space-y-6">
              <PersonalizedHoroscope sign={selectedSign} period="weekly" />
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="font-serif text-lg">This Week's Highlights</CardTitle>
                    <CardDescription>Key cosmic events affecting your sign</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2"></div>
                      <div>
                        <p className="font-medium text-sm">Monday - Wednesday</p>
                        <p className="text-sm text-muted-foreground">
                          Mercury in your communication sector enhances your ability to express ideas clearly.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-accent mt-2"></div>
                      <div>
                        <p className="font-medium text-sm">Thursday - Friday</p>
                        <p className="text-sm text-muted-foreground">
                          Full moon energy brings emotional clarity and potential breakthroughs.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="h-2 w-2 rounded-full bg-secondary mt-2"></div>
                      <div>
                        <p className="font-medium text-sm">Weekend</p>
                        <p className="text-sm text-muted-foreground">
                          Perfect time for self-care and connecting with loved ones.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="font-serif text-lg">Lucky Elements</CardTitle>
                    <CardDescription>Your cosmic advantages this week</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-2">
                          <span className="text-lg">🍀</span>
                        </div>
                        <p className="text-sm font-medium">Lucky Day</p>
                        <p className="text-xs text-muted-foreground">Thursday</p>
                      </div>
                      <div className="text-center">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center mx-auto mb-2">
                          <span className="text-lg">🎨</span>
                        </div>
                        <p className="text-sm font-medium">Lucky Color</p>
                        <p className="text-xs text-muted-foreground">Deep Blue</p>
                      </div>
                      <div className="text-center">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center mx-auto mb-2">
                          <span className="text-lg">💎</span>
                        </div>
                        <p className="text-sm font-medium">Lucky Number</p>
                        <p className="text-xs text-muted-foreground">7</p>
                      </div>
                      <div className="text-center">
                        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mx-auto mb-2">
                          <span className="text-lg">🌿</span>
                        </div>
                        <p className="text-sm font-medium">Element</p>
                        <p className="text-xs text-muted-foreground">{currentSign?.element}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="monthly" className="space-y-6">
              <PersonalizedHoroscope sign={selectedSign} period="monthly" />
              <div className="grid lg:grid-cols-2 gap-6">
                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="font-serif text-lg">Monthly Overview</CardTitle>
                    <CardDescription>Your cosmic journey this month</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-medium text-primary mb-1">First Week</h4>
                        <p className="text-sm text-muted-foreground">
                          New beginnings and fresh energy. Perfect time to start new projects or relationships.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium text-primary mb-1">Second Week</h4>
                        <p className="text-sm text-muted-foreground">
                          Focus on communication and learning. Your ideas will be well-received by others.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium text-primary mb-1">Third Week</h4>
                        <p className="text-sm text-muted-foreground">
                          Emotional depth and intuition guide your decisions. Trust your inner wisdom.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium text-primary mb-1">Fourth Week</h4>
                        <p className="text-sm text-muted-foreground">
                          Completion and reflection. Time to harvest the seeds you've planted this month.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/50">
                  <CardHeader>
                    <CardTitle className="font-serif text-lg">Planetary Influences</CardTitle>
                    <CardDescription>Major cosmic events affecting you</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 flex items-center justify-center">
                          <span className="text-sm">☉</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">Sun Transit</p>
                          <p className="text-xs text-muted-foreground">Enhances your natural leadership abilities</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                          <span className="text-sm">☽</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">Lunar Phases</p>
                          <p className="text-xs text-muted-foreground">Emotional cycles bring clarity and growth</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-green-500/20 to-teal-500/20 flex items-center justify-center">
                          <span className="text-sm">♀</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">Venus Influence</p>
                          <p className="text-xs text-muted-foreground">Love and creativity are highlighted</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-red-500/20 to-pink-500/20 flex items-center justify-center">
                          <span className="text-sm">♂</span>
                        </div>
                        <div>
                          <p className="font-medium text-sm">Mars Energy</p>
                          <p className="text-xs text-muted-foreground">Drive and ambition reach new heights</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
