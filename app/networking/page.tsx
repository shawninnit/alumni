"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import {
  Search,
  MapPin,
  Calendar,
  Users,
  Clock,
  Plus,
  Filter,
  GraduationCap,
  Bell,
  Settings,
  ArrowRight,
  Building2,
  Coffee,
  Briefcase,
  Video,
  Globe,
} from "lucide-react"
import Link from "next/link"

// Mock networking events data
const networkingEvents = [
  {
    id: 1,
    title: "Tech Professionals Meetup - Bangalore",
    type: "In-Person",
    date: "2025-01-20",
    time: "6:00 PM - 9:00 PM",
    location: "UB City Mall, Bangalore",
    organizer: "Dr. Priya Sharma",
    organizerRole: "Senior Software Engineer at Google",
    attendees: 45,
    maxAttendees: 60,
    description:
      "Join fellow tech professionals for networking, knowledge sharing, and career discussions over dinner.",
    tags: ["Technology", "Networking", "Career"],
    image: "/networking-events/tech-meetup.jpg",
    price: "Free",
    category: "Professional",
  },
  {
    id: 2,
    title: "Startup Founders Virtual Coffee Chat",
    type: "Virtual",
    date: "2025-01-18",
    time: "4:00 PM - 5:30 PM",
    location: "Zoom Meeting",
    organizer: "Anita Verma",
    organizerRole: "Founder & CEO at TechStart",
    attendees: 23,
    maxAttendees: 30,
    description:
      "Casual virtual meetup for startup founders and aspiring entrepreneurs to share experiences and insights.",
    tags: ["Startup", "Entrepreneurship", "Virtual"],
    image: "/networking-events/startup-coffee.jpg",
    price: "Free",
    category: "Entrepreneurship",
  },
  {
    id: 3,
    title: "Data Science Workshop & Networking - Hyderabad",
    type: "In-Person",
    date: "2025-01-25",
    time: "2:00 PM - 6:00 PM",
    location: "T-Hub, Hyderabad",
    organizer: "Dr. Amit Singh",
    organizerRole: "Data Science Lead at Amazon",
    attendees: 67,
    maxAttendees: 80,
    description: "Hands-on data science workshop followed by networking session with industry professionals.",
    tags: ["Data Science", "Workshop", "Machine Learning"],
    image: "/networking-events/data-science.jpg",
    price: "₹500",
    category: "Technical",
  },
  {
    id: 4,
    title: "Women in Tech Leadership Panel",
    type: "Hybrid",
    date: "2025-01-22",
    time: "5:00 PM - 7:00 PM",
    location: "Pune Tech Park + Online",
    organizer: "Sneha Gupta",
    organizerRole: "Product Manager at Microsoft",
    attendees: 89,
    maxAttendees: 100,
    description: "Panel discussion with women leaders in tech, followed by networking and mentorship opportunities.",
    tags: ["Women in Tech", "Leadership", "Panel"],
    image: "/networking-events/women-tech.jpg",
    price: "Free",
    category: "Diversity",
  },
]

const upcomingMeetups = [
  {
    id: 1,
    title: "Alumni Reunion - RTU Kota",
    date: "2025-02-15",
    location: "RTU Campus, Kota",
    attendees: 156,
    type: "Alumni Reunion",
  },
  {
    id: 2,
    title: "Industry Connect - Jaipur",
    date: "2025-02-08",
    location: "Hotel Clarks Amer, Jaipur",
    attendees: 78,
    type: "Industry Event",
  },
  {
    id: 3,
    title: "Career Fair 2025",
    date: "2025-02-28",
    location: "Multiple Cities",
    attendees: 234,
    type: "Career Fair",
  },
]

const eventCategories = [
  { name: "All Events", count: 45, icon: Globe },
  { name: "Professional", count: 18, icon: Briefcase },
  { name: "Technical", count: 12, icon: GraduationCap },
  { name: "Entrepreneurship", count: 8, icon: Building2 },
  { name: "Diversity", count: 7, icon: Users },
]

export default function NetworkingPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Events")
  const [selectedLocation, setSelectedLocation] = useState("")

  const getEventTypeIcon = (type: string) => {
    switch (type) {
      case "Virtual":
        return Video
      case "In-Person":
        return MapPin
      case "Hybrid":
        return Globe
      default:
        return Calendar
    }
  }

  const getEventTypeColor = (type: string) => {
    switch (type) {
      case "Virtual":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "In-Person":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "Hybrid":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <GraduationCap className="w-8 h-8 text-blue-600" />
                <span className="text-xl font-bold">AlumniConnect</span>
              </Link>
              <Badge className="bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200">Networking Events</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
              <Avatar>
                <AvatarImage src="/diverse-student-profiles.png" />
                <AvatarFallback>ST</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Networking Events</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Connect with alumni and students through meetups, workshops, and professional events
          </p>

          {/* Search and Actions */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search events, topics, or locations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <Input
                placeholder="Location"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full md:w-48 h-12"
              />
              <Button className="h-12 px-8">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
              <Button variant="outline" className="h-12 bg-transparent">
                <Plus className="w-5 h-5 mr-2" />
                Create Event
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Event Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {eventCategories.map((category) => {
                    const IconComponent = category.icon
                    return (
                      <button
                        key={category.name}
                        onClick={() => setSelectedCategory(category.name)}
                        className={`w-full text-left p-3 rounded-lg transition-colors ${
                          selectedCategory === category.name
                            ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <IconComponent className="w-4 h-4" />
                            <span className="text-sm font-medium">{category.name}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs">
                            {category.count}
                          </Badge>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upcoming Meetups</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingMeetups.map((meetup) => (
                    <div key={meetup.id} className="p-3 border rounded-lg">
                      <h4 className="font-medium text-sm mb-1">{meetup.title}</h4>
                      <div className="flex items-center space-x-2 text-xs text-gray-500 mb-2">
                        <Calendar className="w-3 h-3" />
                        <span>{meetup.date}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-xs text-gray-500 mb-2">
                        <MapPin className="w-3 h-3" />
                        <span>{meetup.location}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <Badge variant="outline" className="text-xs">
                          {meetup.type}
                        </Badge>
                        <span className="text-xs text-gray-500">{meetup.attendees} attending</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                {selectedCategory === "All Events" ? "All Networking Events" : selectedCategory}
              </h2>
              <div className="flex items-center space-x-4">
                <span className="text-gray-600 dark:text-gray-400">{networkingEvents.length} events found</span>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              {networkingEvents.map((event) => {
                const TypeIcon = getEventTypeIcon(event.type)
                return (
                  <Card key={event.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-6">
                        <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg flex items-center justify-center">
                          <Calendar className="w-8 h-8 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                {event.title}
                              </h3>
                              <div className="flex items-center space-x-4 text-sm text-gray-500 mb-2">
                                <span className="flex items-center">
                                  <Calendar className="w-4 h-4 mr-1" />
                                  {event.date}
                                </span>
                                <span className="flex items-center">
                                  <Clock className="w-4 h-4 mr-1" />
                                  {event.time}
                                </span>
                                <span className="flex items-center">
                                  <TypeIcon className="w-4 h-4 mr-1" />
                                  {event.location}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Badge className={getEventTypeColor(event.type)}>{event.type}</Badge>
                              <Badge variant="outline">{event.price}</Badge>
                            </div>
                          </div>

                          <p className="text-gray-700 dark:text-gray-300 mb-4">{event.description}</p>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {event.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>Organized by {event.organizer}</span>
                              <span className="flex items-center">
                                <Users className="w-4 h-4 mr-1" />
                                {event.attendees}/{event.maxAttendees} attending
                              </span>
                            </div>
                            <div className="flex space-x-3">
                              <Button variant="outline">
                                <Coffee className="w-4 h-4 mr-2" />
                                Learn More
                              </Button>
                              <Button>
                                Join Event
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
