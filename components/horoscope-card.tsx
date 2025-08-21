import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { StarIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface HoroscopeCardProps {
  title: string
  icon: React.ReactNode
  content: string
  rating: number
  color: string
}

export function HoroscopeCard({ title, icon, content, rating, color }: HoroscopeCardProps) {
  return (
    <Card className="border-border/50 hover:border-primary/30 transition-colors group">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={cn("h-10 w-10 rounded-lg bg-gradient-to-br flex items-center justify-center", color)}>
              {icon}
            </div>
            <CardTitle className="font-serif text-lg">{title}</CardTitle>
          </div>
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon
                key={i}
                className={cn("h-3 w-3", i < rating ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground/30")}
              />
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
        <Badge
          variant="secondary"
          className={cn(
            "mt-3 text-xs",
            rating >= 4
              ? "bg-green-500/10 text-green-700 border-green-500/20"
              : rating >= 3
                ? "bg-yellow-500/10 text-yellow-700 border-yellow-500/20"
                : "bg-orange-500/10 text-orange-700 border-orange-500/20",
          )}
        >
          {rating >= 4 ? "Highly Favorable" : rating >= 3 ? "Moderately Favorable" : "Exercise Caution"}
        </Badge>
      </CardContent>
    </Card>
  )
}
