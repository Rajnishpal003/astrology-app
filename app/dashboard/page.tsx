"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CalendarIcon, StarIcon, MessageCircleIcon, FileTextIcon, TrendingUpIcon } from "lucide-react"
import { SavedReportCard } from "@/components/saved-report-card"
import { ChatHistoryCard } from "@/components/chat-history-card"
import { CosmicEventCard } from "@/components/cosmic-event-card"
import { AstrologicalInsight } from "@/components/astrological-insight"

// Mock user data
const userData = {
  name: "Sarah Johnson",
  avatar: "/user-avatar.png",
  sunSign: "Leo",
  moonSign: "Pisces",
  risingSign: "Gemini",
  memberSince: "January 2024",
  totalReadings: 12,
  favoriteAstrologer: "Luna Starweaver",
}

const savedReports = [
  {
    id: "1",
    title: "Complete Birth Chart Analysis",
    type: "Birth Chart",
    date: "2024-01-15",
    astrologer: "Luna Starweaver",
    rating: 5,
    preview: "Your Leo sun combined with Pisces moon creates a fascinating blend of confidence and intuition...",
  },
  {
    id: "2",
    title: "Love Compatibility Reading",
    type: "Relationship",
    date: "2024-01-10",
    astrologer: "Cosmic Oracle",
    rating: 4,
    preview: "The planetary alignments suggest strong romantic potential with earth signs this month...",
  },
  {
    id: "3",
    title: "Career Path Guidance",
    type: "Career",
    date: "2024-01-05",
    astrologer: "Sage Moonwhisper",
    rating: 5,
    preview: "Jupiter's influence in your career sector indicates major opportunities approaching...",
  },
]

const chatHistory = [
  {
    id: "1",
    astrologer: "Luna Starweaver",
    avatar: "/mystical-woman-stars.png",
    lastMessage: "Remember to trust your intuition during this Mercury retrograde period.",
    timestamp: "2 hours ago",
    unread: false,
  },
  {
    id: "2",
    astrologer: "Cosmic Oracle",
    avatar: "/wise-astrologer.png",
    lastMessage: "Your career reading shows promising developments ahead.",
    timestamp: "1 day ago",
    unread: true,
  },
  {
    id: "3",
    astrologer: "Crystal Visionseeker",
    avatar: "/young-astrologer-crystals.png",
    lastMessage: "Thank you for the wonderful session! Feel free to reach out anytime.",
    timestamp: "3 days ago",
    unread: false,
  },
]

const cosmicEvents = [
  {
    id: "1",
    title: "Full Moon in Capricorn",
    date: "2024-01-25",
    impact: "High",
    description: "A powerful time for setting intentions and releasing what no longer serves you.",
    color: "from-blue-500/20 to-purple-500/20",
  },
  {
    id: "2",
    title: "Venus enters Aquarius",
    date: "2024-01-28",
    impact: "Medium",
    description: "Love and relationships take on a more innovative and unconventional flavor.",
    color: "from-pink-500/20 to-red-500/20",
  },
  {
    id: "3",
    title: "Mercury Retrograde Ends",
    date: "2024-02-03",
    impact: "High",
    description: "Communication and technology issues begin to resolve. Time to move forward.",
    color: "from-green-500/20 to-emerald-500/20",
  },
]

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview")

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
          {/* Welcome Section */}
          <div className="mb-8">
            <Card className="border-border/50 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
                    <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                      {userData.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h2 className="font-serif font-bold text-2xl text-primary mb-1">Welcome back, {userData.name}!</h2>
                    <p className="text-muted-foreground mb-2">
                      {userData.sunSign} ☉ • {userData.moonSign} ☽ • {userData.risingSign} ↗
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>Member since {userData.memberSince}</span>
                      <span>•</span>
                      <span>{userData.totalReadings} readings completed</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20 mb-2">
                      Premium Member
                    </Badge>
                    <p className="text-sm text-muted-foreground">Next reading: 20% off</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Dashboard Tabs */}
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4 bg-muted/50">
              <TabsTrigger value="overview" className="flex items-center gap-2">
                <TrendingUpIcon className="h-4 w-4" />
                Overview
              </TabsTrigger>
              <TabsTrigger value="reports" className="flex items-center gap-2">
                <FileTextIcon className="h-4 w-4" />
                Reports
              </TabsTrigger>
              <TabsTrigger value="chats" className="flex items-center gap-2">
                <MessageCircleIcon className="h-4 w-4" />
                Chats
              </TabsTrigger>
              <TabsTrigger value="calendar" className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                Calendar
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Quick Stats */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <Card className="border-border/50">
                      <CardContent className="p-4 text-center">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-2">
                          <FileTextIcon className="h-5 w-5 text-primary" />
                        </div>
                        <p className="text-2xl font-bold text-primary">{userData.totalReadings}</p>
                        <p className="text-sm text-muted-foreground">Total Readings</p>
                      </CardContent>
                    </Card>

                    <Card className="border-border/50">
                      <CardContent className="p-4 text-center">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center mx-auto mb-2">
                          <MessageCircleIcon className="h-5 w-5 text-secondary" />
                        </div>
                        <p className="text-2xl font-bold text-primary">8</p>
                        <p className="text-sm text-muted-foreground">Chat Sessions</p>
                      </CardContent>
                    </Card>

                    <Card className="border-border/50">
                      <CardContent className="p-4 text-center">
                        <div className="h-10 w-10 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center mx-auto mb-2">
                          <StarIcon className="h-5 w-5 text-accent" />
                        </div>
                        <p className="text-2xl font-bold text-primary">4.9</p>
                        <p className="text-sm text-muted-foreground">Avg Rating</p>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recent Activity */}
                  <Card className="border-border/50">
                    <CardHeader>
                      <CardTitle className="font-serif text-lg">Recent Activity</CardTitle>
                      <CardDescription>Your latest astrological interactions</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                          <FileTextIcon className="h-4 w-4 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">Birth Chart Analysis completed</p>
                          <p className="text-xs text-muted-foreground">with Luna Starweaver • 2 days ago</p>
                        </div>
                        <Badge variant="outline" className="text-xs">
                          New
                        </Badge>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-secondary/20 to-accent/20 flex items-center justify-center">
                          <MessageCircleIcon className="h-4 w-4 text-secondary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">Chat session with Cosmic Oracle</p>
                          <p className="text-xs text-muted-foreground">Career guidance • 3 days ago</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                          <CalendarIcon className="h-4 w-4 text-accent" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-sm">Monthly horoscope viewed</p>
                          <p className="text-xs text-muted-foreground">Leo forecast • 1 week ago</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <AstrologicalInsight />

                  <Card className="border-border/50">
                    <CardHeader>
                      <CardTitle className="font-serif text-lg">Favorite Astrologer</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage src="/mystical-woman-stars.png" alt={userData.favoriteAstrologer} />
                          <AvatarFallback>{userData.favoriteAstrologer.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <p className="font-medium text-primary">{userData.favoriteAstrologer}</p>
                          <p className="text-sm text-muted-foreground">Love & Relationships</p>
                        </div>
                        <Button size="sm" variant="outline">
                          Chat
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="reports" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif font-bold text-2xl text-primary">Saved Reports</h2>
                  <p className="text-muted-foreground">Your collection of personalized astrological readings</p>
                </div>
                <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
                  New Reading
                </Button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedReports.map((report) => (
                  <SavedReportCard key={report.id} report={report} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="chats" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-serif font-bold text-2xl text-primary">Chat History</h2>
                  <p className="text-muted-foreground">Your conversations with astrologers</p>
                </div>
                <Button className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90">
                  Start New Chat
                </Button>
              </div>

              <div className="space-y-4">
                {chatHistory.map((chat) => (
                  <ChatHistoryCard key={chat.id} chat={chat} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="calendar" className="space-y-6">
              <div>
                <h2 className="font-serif font-bold text-2xl text-primary mb-2">Cosmic Calendar</h2>
                <p className="text-muted-foreground">Upcoming astrological events that may affect you</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cosmicEvents.map((event) => (
                  <CosmicEventCard key={event.id} event={event} />
                ))}
              </div>

              <Card className="border-border/50">
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Personal Astrological Calendar</CardTitle>
                  <CardDescription>Key dates based on your birth chart</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-primary">Solar Return</p>
                        <p className="text-sm text-muted-foreground">Your personal new year</p>
                      </div>
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        Aug 15, 2024
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-primary">Jupiter Return</p>
                        <p className="text-sm text-muted-foreground">Major growth cycle</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        2031
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-primary">Saturn Return</p>
                        <p className="text-sm text-muted-foreground">Life restructuring period</p>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        2028
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
