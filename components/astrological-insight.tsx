import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { SparklesIcon } from "lucide-react"

export function AstrologicalInsight() {
  return (
    <Card className="border-border/50 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
      <CardHeader>
        <CardTitle className="font-serif text-lg flex items-center gap-2">
          <SparklesIcon className="h-5 w-5 text-primary" />
          Today's Insight
        </CardTitle>
        <CardDescription>Personalized guidance for your cosmic journey</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-muted-foreground mb-3">
            With Venus in your communication sector, today is perfect for expressing your creative ideas and connecting
            with others on a deeper level.
          </p>
        </div>

        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-primary">Love Energy</span>
              <span className="text-xs text-muted-foreground">85%</span>
            </div>
            <Progress value={85} className="h-2" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-primary">Career Focus</span>
              <span className="text-xs text-muted-foreground">70%</span>
            </div>
            <Progress value={70} className="h-2" />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium text-primary">Intuition</span>
              <span className="text-xs text-muted-foreground">95%</span>
            </div>
            <Progress value={95} className="h-2" />
          </div>
        </div>

        <Badge variant="secondary" className="w-full justify-center bg-accent/10 text-accent border-accent/20">
          Lucky Color: Deep Blue
        </Badge>
      </CardContent>
    </Card>
  )
}
