import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CalendarIcon, BellIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface CosmicEvent {
  id: string
  title: string
  date: string
  impact: string
  description: string
  color: string
}

interface CosmicEventCardProps {
  event: CosmicEvent
}

export function CosmicEventCard({ event }: CosmicEventCardProps) {
  const getImpactColor = (impact: string) => {
    switch (impact.toLowerCase()) {
      case "high":
        return "bg-red-500/10 text-red-700 border-red-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20"
      case "low":
        return "bg-green-500/10 text-green-700 border-green-500/20"
      default:
        return "bg-muted"
    }
  }

  return (
    <Card className="border-border/50 hover:border-primary/30 transition-colors group">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="font-serif text-lg">{event.title}</CardTitle>
            <CardDescription className="flex items-center gap-1 mt-1">
              <CalendarIcon className="h-3 w-3" />
              {new Date(event.date).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </CardDescription>
          </div>
          <Badge variant="secondary" className={cn("text-xs", getImpactColor(event.impact))}>
            {event.impact} Impact
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <div
          className={cn("h-12 w-12 rounded-lg bg-gradient-to-br flex items-center justify-center mb-4", event.color)}
        >
          <span className="text-2xl">🌙</span>
        </div>

        <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{event.description}</p>

        <Button size="sm" variant="outline" className="w-full bg-transparent">
          <BellIcon className="h-3 w-3 mr-1" />
          Set Reminder
        </Button>
      </CardContent>
    </Card>
  )
}
