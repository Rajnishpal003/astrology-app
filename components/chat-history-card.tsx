import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { MessageCircleIcon, ClockIcon } from "lucide-react"

interface ChatHistory {
  id: string
  astrologer: string
  avatar: string
  lastMessage: string
  timestamp: string
  unread: boolean
}

interface ChatHistoryCardProps {
  chat: ChatHistory
}

export function ChatHistoryCard({ chat }: ChatHistoryCardProps) {
  return (
    <Card className="border-border/50 hover:border-primary/30 transition-colors cursor-pointer">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <Avatar className="h-12 w-12">
            <AvatarImage src={chat.avatar || "/placeholder.svg"} alt={chat.astrologer} />
            <AvatarFallback>{chat.astrologer.charAt(0)}</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-serif font-semibold text-primary truncate">{chat.astrologer}</h3>
              {chat.unread && <div className="h-2 w-2 rounded-full bg-accent"></div>}
            </div>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">{chat.lastMessage}</p>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <ClockIcon className="h-3 w-3" />
              {chat.timestamp}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Button size="sm" variant="outline">
              <MessageCircleIcon className="h-3 w-3 mr-1" />
              Continue
            </Button>
            {chat.unread && (
              <Badge variant="secondary" className="text-xs bg-accent/10 text-accent border-accent/20">
                New
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
