"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { format } from "date-fns"

interface BirthChartData {
  name: string
  birthDate: Date
  birthTime: string
  birthLocation: string
  timezone: string
}

interface BirthChartProps {
  data: BirthChartData
}

// Mock astrological data - in a real app, this would come from an astrology API
const generateMockChartData = (data: BirthChartData) => {
  const signs = [
    "Aries",
    "Taurus",
    "Gemini",
    "Cancer",
    "Leo",
    "Virgo",
    "Libra",
    "Scorpio",
    "Sagittarius",
    "Capricorn",
    "Aquarius",
    "Pisces",
  ]
  const planets = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"]
  const houses = Array.from({ length: 12 }, (_, i) => i + 1)

  return {
    sunSign: signs[Math.floor(Math.random() * signs.length)],
    moonSign: signs[Math.floor(Math.random() * signs.length)],
    ascendant: signs[Math.floor(Math.random() * signs.length)],
    planets: planets.map((planet) => ({
      name: planet,
      sign: signs[Math.floor(Math.random() * signs.length)],
      house: houses[Math.floor(Math.random() * houses.length)],
      degree: Math.floor(Math.random() * 30) + 1,
    })),
  }
}

export function BirthChart({ data }: BirthChartProps) {
  const chartData = generateMockChartData(data)

  return (
    <div className="space-y-6">
      {/* Chart Header */}
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="font-serif text-xl text-primary">{data.name}'s Birth Chart</CardTitle>
              <CardDescription>
                {format(data.birthDate, "MMMM d, yyyy")} at {data.birthTime} • {data.birthLocation}
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              Save Chart
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Big Three */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="font-serif text-lg">The Big Three</CardTitle>
          <CardDescription>Your core astrological identity - the foundation of your personality.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">☉</span>
              </div>
              <h3 className="font-serif font-semibold text-primary mb-1">Sun Sign</h3>
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                {chartData.sunSign}
              </Badge>
              <p className="text-sm text-muted-foreground mt-2">Your core identity</p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">☽</span>
              </div>
              <h3 className="font-serif font-semibold text-primary mb-1">Moon Sign</h3>
              <Badge variant="secondary" className="bg-secondary/10 text-secondary border-secondary/20">
                {chartData.moonSign}
              </Badge>
              <p className="text-sm text-muted-foreground mt-2">Your emotional nature</p>
            </div>

            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center mx-auto mb-3">
                <span className="text-2xl">↗</span>
              </div>
              <h3 className="font-serif font-semibold text-primary mb-1">Rising Sign</h3>
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                {chartData.ascendant}
              </Badge>
              <p className="text-sm text-muted-foreground mt-2">Your outer personality</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Planetary Positions */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="font-serif text-lg">Planetary Positions</CardTitle>
          <CardDescription>The positions of celestial bodies at the time of your birth.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {chartData.planets.map((planet, index) => (
              <div key={planet.name}>
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                      <span className="text-sm font-semibold text-primary">{planet.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-primary">{planet.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {planet.degree}° {planet.sign}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-xs">
                      House {planet.house}
                    </Badge>
                  </div>
                </div>
                {index < chartData.planets.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Chart Visualization Placeholder */}
      <Card className="border-border/50">
        <CardHeader>
          <CardTitle className="font-serif text-lg">Birth Chart Wheel</CardTitle>
          <CardDescription>Visual representation of your natal chart.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="aspect-square max-w-md mx-auto bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5 rounded-full border-2 border-dashed border-border/50 flex items-center justify-center">
            <div className="text-center">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-4">
                <span className="text-primary-foreground font-serif font-bold text-2xl">✦</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">
                Interactive birth chart wheel will be displayed here with planetary positions and aspects.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <Button
          className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
          size="lg"
        >
          Get Detailed Reading
        </Button>
        <Button variant="outline" size="lg" className="flex-1 bg-transparent">
          Share Chart
        </Button>
        <Button variant="outline" size="lg" className="flex-1 bg-transparent">
          Download PDF
        </Button>
      </div>
    </div>
  )
}
