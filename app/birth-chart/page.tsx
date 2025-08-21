"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { CalendarIcon, MapPinIcon, ClockIcon, UserIcon } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { BirthChart } from "@/components/birth-chart"
import { Badge } from "@/components/ui/badge"

const birthChartSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  birthDate: z.date({
    required_error: "Birth date is required",
  }),
  birthTime: z.string().min(1, "Birth time is required"),
  birthLocation: z.string().min(2, "Birth location is required"),
  timezone: z.string().min(1, "Timezone is required"),
})

type BirthChartForm = z.infer<typeof birthChartSchema>

export default function BirthChartPage() {
  const [showChart, setShowChart] = useState(false)
  const [chartData, setChartData] = useState<BirthChartForm | null>(null)

  const form = useForm<BirthChartForm>({
    resolver: zodResolver(birthChartSchema),
    defaultValues: {
      name: "",
      birthTime: "",
      birthLocation: "",
      timezone: "",
    },
  })

  const onSubmit = (data: BirthChartForm) => {
    setChartData(data)
    setShowChart(true)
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
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center mb-8">
            <Badge variant="secondary" className="mb-4 bg-accent/10 text-accent border-accent/20">
              ✨ Birth Chart Generator
            </Badge>
            <h1 className="font-serif font-black text-3xl md:text-4xl text-primary mb-4">
              Discover Your Cosmic Blueprint
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Enter your birth details to generate a personalized natal chart and unlock the secrets of your
              astrological profile.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Birth Details Form */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle className="font-serif text-xl flex items-center gap-2">
                  <UserIcon className="h-5 w-5 text-primary" />
                  Birth Information
                </CardTitle>
                <CardDescription>
                  Provide accurate birth details for the most precise astrological reading.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter your full name" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="birthDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Birth Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full pl-3 text-left font-normal",
                                    !field.value && "text-muted-foreground",
                                  )}
                                >
                                  {field.value ? format(field.value, "PPP") : <span>Pick your birth date</span>}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="birthTime"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <ClockIcon className="h-4 w-4" />
                            Birth Time
                          </FormLabel>
                          <FormControl>
                            <Input type="time" placeholder="HH:MM" {...field} />
                          </FormControl>
                          <FormDescription>Exact birth time is crucial for accurate chart calculation.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="birthLocation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center gap-2">
                            <MapPinIcon className="h-4 w-4" />
                            Birth Location
                          </FormLabel>
                          <FormControl>
                            <Input placeholder="City, State/Province, Country" {...field} />
                          </FormControl>
                          <FormDescription>Include city and country for precise coordinates.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="timezone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Timezone</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select timezone" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="UTC-12">UTC-12 (Baker Island)</SelectItem>
                              <SelectItem value="UTC-11">UTC-11 (American Samoa)</SelectItem>
                              <SelectItem value="UTC-10">UTC-10 (Hawaii)</SelectItem>
                              <SelectItem value="UTC-9">UTC-9 (Alaska)</SelectItem>
                              <SelectItem value="UTC-8">UTC-8 (Pacific Time)</SelectItem>
                              <SelectItem value="UTC-7">UTC-7 (Mountain Time)</SelectItem>
                              <SelectItem value="UTC-6">UTC-6 (Central Time)</SelectItem>
                              <SelectItem value="UTC-5">UTC-5 (Eastern Time)</SelectItem>
                              <SelectItem value="UTC-4">UTC-4 (Atlantic Time)</SelectItem>
                              <SelectItem value="UTC-3">UTC-3 (Argentina)</SelectItem>
                              <SelectItem value="UTC-2">UTC-2 (South Georgia)</SelectItem>
                              <SelectItem value="UTC-1">UTC-1 (Azores)</SelectItem>
                              <SelectItem value="UTC+0">UTC+0 (London)</SelectItem>
                              <SelectItem value="UTC+1">UTC+1 (Central Europe)</SelectItem>
                              <SelectItem value="UTC+2">UTC+2 (Eastern Europe)</SelectItem>
                              <SelectItem value="UTC+3">UTC+3 (Moscow)</SelectItem>
                              <SelectItem value="UTC+4">UTC+4 (Dubai)</SelectItem>
                              <SelectItem value="UTC+5">UTC+5 (Pakistan)</SelectItem>
                              <SelectItem value="UTC+6">UTC+6 (Bangladesh)</SelectItem>
                              <SelectItem value="UTC+7">UTC+7 (Thailand)</SelectItem>
                              <SelectItem value="UTC+8">UTC+8 (China)</SelectItem>
                              <SelectItem value="UTC+9">UTC+9 (Japan)</SelectItem>
                              <SelectItem value="UTC+10">UTC+10 (Australia East)</SelectItem>
                              <SelectItem value="UTC+11">UTC+11 (Solomon Islands)</SelectItem>
                              <SelectItem value="UTC+12">UTC+12 (New Zealand)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
                      size="lg"
                    >
                      Generate Birth Chart
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>

            {/* Birth Chart Display */}
            <div className="space-y-6">
              {showChart && chartData ? (
                <BirthChart data={chartData} />
              ) : (
                <Card className="border-border/50 border-dashed">
                  <CardContent className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="h-16 w-16 rounded-full bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-4">
                      <span className="text-3xl">🌟</span>
                    </div>
                    <h3 className="font-serif font-semibold text-lg text-primary mb-2">Your Birth Chart Awaits</h3>
                    <p className="text-muted-foreground max-w-sm">
                      Fill in your birth details to generate your personalized natal chart and discover your cosmic
                      blueprint.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
