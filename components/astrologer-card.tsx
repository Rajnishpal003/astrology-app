"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { StarIcon, ClockIcon, DollarSignIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface Astrologer {
  id: string
  name: string
  avatar: string
  specialty: string
  rating: number
  experience: string
  isOnline: boolean
  responseTime: string
  price: string
  description: string
}

interface AstrologerCardProps {
  astrologer: Astrologer
  isSelected: boolean
  onSelect: () => void
}

export function AstrologerCard({ astrologer, isSelected, onSelect }: AstrologerCardProps) {
  return (
    <Card
      className={cn(
        "border-border/50 hover:border-primary/30 transition-colors cursor-pointer",
        isSelected && "border-primary/50 bg-primary/5",
      )}
      onClick={onSelect}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="relative">
            <Avatar className="h-12 w-12">
              <AvatarImage src={astrologer.avatar || "/placeholder.svg"} alt={astrologer.name} />
              <AvatarFallback>{astrologer.name.charAt(0)}</AvatarFallback>
            </Avatar>
            {astrologer.isOnline && (
              <div className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-background"></div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-serif font-semibold text-primary truncate">{astrologer.name}</h3>
              <div className="flex items-center gap-1">
                <StarIcon className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                <span className="text-xs text-muted-foreground">{astrologer.rating}</span>
              </div>
            </div>

            <Badge variant="secondary" className="text-xs mb-2 bg-accent/10 text-accent border-accent/20">
              {astrologer.specialty}
            </Badge>

            <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{astrologer.description}</p>

            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <ClockIcon className="h-3 w-3" />
                {astrologer.responseTime}
              </div>
              <div className="flex items-center gap-1">
                <DollarSignIcon className="h-3 w-3" />
                {astrologer.price}
              </div>
            </div>

            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-muted-foreground">{astrologer.experience} experience</span>
              <Button
                size="sm"
                variant={isSelected ? "default" : "outline"}
                className={cn(
                  "text-xs h-7",
                  isSelected && "bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90",
                )}
              >
                {isSelected ? "Selected" : astrologer.isOnline ? "Chat Now" : "Offline"}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
