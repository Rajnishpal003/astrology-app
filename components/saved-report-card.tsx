import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { StarIcon, DownloadIcon, ShareIcon, EyeIcon } from "lucide-react"

interface SavedReport {
  id: string
  title: string
  type: string
  date: string
  astrologer: string
  rating: number
  preview: string
}

interface SavedReportCardProps {
  report: SavedReport
}

export function SavedReportCard({ report }: SavedReportCardProps) {
  return (
    <Card className="border-border/50 hover:border-primary/30 transition-colors group">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="font-serif text-lg line-clamp-2">{report.title}</CardTitle>
            <CardDescription className="mt-1">
              by {report.astrologer} • {new Date(report.date).toLocaleDateString()}
            </CardDescription>
          </div>
          <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20 ml-2">
            {report.type}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">{report.preview}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <StarIcon
                key={i}
                className={`h-3 w-3 ${
                  i < report.rating ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground/30"
                }`}
              />
            ))}
            <span className="text-xs text-muted-foreground ml-1">({report.rating}/5)</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
          >
            <EyeIcon className="h-3 w-3 mr-1" />
            View
          </Button>
          <Button size="sm" variant="outline">
            <DownloadIcon className="h-3 w-3" />
          </Button>
          <Button size="sm" variant="outline">
            <ShareIcon className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
