import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  content: string
  sender: "user" | "astrologer"
  timestamp: Date
  astrologerId?: string
}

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

interface ChatMessageProps {
  message: Message
  astrologer: Astrologer
  isOwn: boolean
}

export function ChatMessage({ message, astrologer, isOwn }: ChatMessageProps) {
  return (
    <div className={cn("flex items-start gap-3", isOwn && "flex-row-reverse")}>
      <Avatar className="h-8 w-8">
        {isOwn ? (
          <AvatarFallback className="bg-primary text-primary-foreground">You</AvatarFallback>
        ) : (
          <>
            <AvatarImage src={astrologer.avatar || "/placeholder.svg"} alt={astrologer.name} />
            <AvatarFallback>{astrologer.name.charAt(0)}</AvatarFallback>
          </>
        )}
      </Avatar>

      <div className={cn("flex flex-col gap-1 max-w-[80%]", isOwn && "items-end")}>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{isOwn ? "You" : astrologer.name}</span>
          <span className="text-xs text-muted-foreground">
            {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        <div
          className={cn(
            "rounded-lg px-3 py-2 text-sm",
            isOwn
              ? "bg-gradient-to-r from-primary to-accent text-primary-foreground"
              : "bg-muted text-muted-foreground",
          )}
        >
          {message.content}
        </div>

        {!isOwn && message.id === "welcome" && (
          <Badge variant="secondary" className="text-xs bg-accent/10 text-accent border-accent/20 mt-1">
            Welcome Message
          </Badge>
        )}
      </div>
    </div>
  )
}
