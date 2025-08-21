"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { SendIcon, StarIcon, ClockIcon, MessageCircleIcon, UserIcon, SparklesIcon } from "lucide-react"
import { AstrologerCard } from "@/components/astrologer-card"
import { ChatMessage } from "@/components/chat-message"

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

interface Message {
  id: string
  content: string
  sender: "user" | "astrologer"
  timestamp: Date
  astrologerId?: string
}

const astrologers: Astrologer[] = [
  {
    id: "1",
    name: "Luna Starweaver",
    avatar: "/mystical-woman-stars.png",
    specialty: "Love & Relationships",
    rating: 4.9,
    experience: "15 years",
    isOnline: true,
    responseTime: "< 2 min",
    price: "$3.99/min",
    description:
      "Specializing in matters of the heart, Luna helps you navigate love, relationships, and soul connections.",
  },
  {
    id: "2",
    name: "Cosmic Oracle",
    avatar: "/wise-astrologer.png",
    specialty: "Career & Life Path",
    rating: 4.8,
    experience: "12 years",
    isOnline: true,
    responseTime: "< 3 min",
    price: "$4.99/min",
    description: "Expert in career guidance and life purpose, helping you align with your cosmic destiny.",
  },
  {
    id: "3",
    name: "Sage Moonwhisper",
    avatar: "/elderly-wise-astrologer.png",
    specialty: "Spiritual Growth",
    rating: 5.0,
    experience: "25 years",
    isOnline: false,
    responseTime: "< 5 min",
    price: "$5.99/min",
    description: "Master of spiritual astrology, guiding souls through transformation and enlightenment.",
  },
  {
    id: "4",
    name: "Crystal Visionseeker",
    avatar: "/young-astrologer-crystals.png",
    specialty: "General Readings",
    rating: 4.7,
    experience: "8 years",
    isOnline: true,
    responseTime: "< 1 min",
    price: "$2.99/min",
    description: "Comprehensive readings covering all aspects of life with clarity and compassion.",
  },
]

export default function ChatPage() {
  const [selectedAstrologer, setSelectedAstrologer] = useState<Astrologer | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedAstrologer) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: newMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setNewMessage("")
    setIsTyping(true)

    // Simulate astrologer response
    setTimeout(
      () => {
        const responses = [
          "I sense strong cosmic energy around you. Let me consult the stars for deeper insights...",
          "The planets are aligning in a fascinating way for you. Tell me more about what's on your mind.",
          "Your aura speaks of transformation. What area of your life are you seeking guidance on?",
          "I see interesting patterns in your energy field. The universe has messages for you.",
          "The celestial bodies are whispering secrets about your path. Let's explore this together.",
        ]

        const astrologerMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: responses[Math.floor(Math.random() * responses.length)],
          sender: "astrologer",
          timestamp: new Date(),
          astrologerId: selectedAstrologer.id,
        }

        setMessages((prev) => [...prev, astrologerMessage])
        setIsTyping(false)
      },
      2000 + Math.random() * 2000,
    )
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const startChat = (astrologer: Astrologer) => {
    setSelectedAstrologer(astrologer)
    setMessages([
      {
        id: "welcome",
        content: `Welcome! I'm ${astrologer.name}, and I'm here to guide you through the cosmic wisdom. What would you like to explore today?`,
        sender: "astrologer",
        timestamp: new Date(),
        astrologerId: astrologer.id,
      },
    ])
  }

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
        <div className="max-w-7xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-accent/10 text-accent border-accent/20">
              💬 Live Guidance
            </Badge>
            <h1 className="font-serif font-black text-3xl md:text-4xl text-primary mb-4">
              Chat with Professional Astrologers
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Connect with certified astrologers for personalized guidance, insights, and answers to your cosmic
              questions.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Astrologer Selection */}
            <div className="lg:col-span-1 space-y-6">
              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-serif text-xl flex items-center gap-2">
                    <UserIcon className="h-5 w-5 text-primary" />
                    Choose Your Guide
                  </CardTitle>
                  <CardDescription>Select an astrologer who resonates with your needs.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {astrologers.map((astrologer) => (
                    <AstrologerCard
                      key={astrologer.id}
                      astrologer={astrologer}
                      isSelected={selectedAstrologer?.id === astrologer.id}
                      onSelect={() => startChat(astrologer)}
                    />
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Chat Interface */}
            <div className="lg:col-span-2">
              <Card className="border-border/50 h-[600px] flex flex-col">
                {selectedAstrologer ? (
                  <>
                    {/* Chat Header */}
                    <CardHeader className="border-b border-border/50">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage
                            src={selectedAstrologer.avatar || "/placeholder.svg"}
                            alt={selectedAstrologer.name}
                          />
                          <AvatarFallback>{selectedAstrologer.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <h3 className="font-serif font-semibold text-primary">{selectedAstrologer.name}</h3>
                            {selectedAstrologer.isOnline && (
                              <div className="flex items-center gap-1">
                                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                                <span className="text-xs text-green-600">Online</span>
                              </div>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{selectedAstrologer.specialty}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-primary">{selectedAstrologer.price}</p>
                          <p className="text-xs text-muted-foreground">Response: {selectedAstrologer.responseTime}</p>
                        </div>
                      </div>
                    </CardHeader>

                    {/* Messages */}
                    <CardContent className="flex-1 p-0">
                      <ScrollArea className="h-full p-4">
                        <div className="space-y-4">
                          {messages.map((message) => (
                            <ChatMessage
                              key={message.id}
                              message={message}
                              astrologer={selectedAstrologer}
                              isOwn={message.sender === "user"}
                            />
                          ))}
                          {isTyping && (
                            <div className="flex items-center gap-3">
                              <Avatar className="h-8 w-8">
                                <AvatarImage
                                  src={selectedAstrologer.avatar || "/placeholder.svg"}
                                  alt={selectedAstrologer.name}
                                />
                                <AvatarFallback>{selectedAstrologer.name.charAt(0)}</AvatarFallback>
                              </Avatar>
                              <div className="bg-muted rounded-lg px-3 py-2">
                                <div className="flex items-center gap-1">
                                  <div className="h-2 w-2 rounded-full bg-primary animate-bounce"></div>
                                  <div className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:0.1s]"></div>
                                  <div className="h-2 w-2 rounded-full bg-primary animate-bounce [animation-delay:0.2s]"></div>
                                </div>
                              </div>
                            </div>
                          )}
                          <div ref={messagesEndRef} />
                        </div>
                      </ScrollArea>
                    </CardContent>

                    {/* Message Input */}
                    <div className="border-t border-border/50 p-4">
                      <div className="flex items-center gap-2">
                        <Input
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder="Ask about your cosmic journey..."
                          className="flex-1"
                        />
                        <Button
                          onClick={handleSendMessage}
                          disabled={!newMessage.trim()}
                          className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                        >
                          <SendIcon className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <CardContent className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mx-auto mb-4">
                        <MessageCircleIcon className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="font-serif font-semibold text-lg text-primary mb-2">
                        Start Your Cosmic Conversation
                      </h3>
                      <p className="text-muted-foreground max-w-sm">
                        Select an astrologer from the list to begin your personalized reading and guidance session.
                      </p>
                    </div>
                  </CardContent>
                )}
              </Card>
            </div>
          </div>

          {/* Features Section */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card className="border-border/50 text-center">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-4">
                  <ClockIcon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-serif font-semibold text-primary mb-2">24/7 Availability</h3>
                <p className="text-sm text-muted-foreground">
                  Connect with astrologers around the clock for guidance whenever you need it most.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center mx-auto mb-4">
                  <SparklesIcon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif font-semibold text-primary mb-2">Personalized Insights</h3>
                <p className="text-sm text-muted-foreground">
                  Receive tailored guidance based on your unique birth chart and cosmic profile.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/50 text-center">
              <CardContent className="pt-6">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center mx-auto mb-4">
                  <StarIcon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-serif font-semibold text-primary mb-2">Expert Astrologers</h3>
                <p className="text-sm text-muted-foreground">
                  Chat with certified professionals with years of experience in cosmic guidance.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
