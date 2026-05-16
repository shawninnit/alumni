"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  MessageCircle,
  Calendar,
  BookOpen,
  TrendingUp,
  Award,
  GraduationCap,
  Bell,
  Settings,
  Plus,
  Eye,
  Heart,
  Clock,
  Star,
  Download,
  Upload,
  Video,
  MapPin,
  Briefcase,
  Target,
  BarChart3,
  PieChart,
  LineChart,
  Camera,
  Edit,
  Share2,
  ThumbsUp,
  MessageSquare,
  Globe,
  Linkedin,
  Twitter,
  Github,
  ExternalLink,
  Filter,
  Search,
  ChevronRight,
  Zap,
  Trophy,
  Users2,
  BookMarked,
  Lightbulb,
  Rocket,
  Shield,
  CheckCircle,
  Info,
  Sparkles,
} from "lucide-react"
import Link from "next/link"

// Enhanced Mock Data
const alumniProfile = {
  name: "Dr. Rajesh Kumar",
  title: "Senior Software Engineer",
  company: "Google India",
  location: "Bangalore, India",
  experience: "8+ years",
  expertise: ["Machine Learning", "Cloud Computing", "System Design", "Leadership"],
  education: "B.Tech CSE, RTU Kota (2015)",
  achievements: [
    "Led team of 15 engineers",
    "Published 12 research papers",
    "Speaker at 25+ conferences",
    "Mentored 50+ students",
  ],
  socialLinks: {
    linkedin: "https://linkedin.com/in/rajeshkumar",
    twitter: "https://twitter.com/rajeshkumar",
    github: "https://github.com/rajeshkumar",
  },
  rating: 4.9,
  totalReviews: 47,
  joinedDate: "2020-03-15",
  lastActive: "2 hours ago",
}

const menteeRequests = [
  {
    id: 1,
    name: "Arjun Patel",
    college: "RTU Kota",
    year: "3rd Year",
    course: "Computer Science",
    interests: ["Web Development", "Machine Learning", "Data Science"],
    message:
      "Hi! I'm interested in learning about software engineering career paths and would love your guidance. I've been working on some ML projects and would appreciate industry insights.",
    image: "/indian-male-student.png",
    matchScore: 92,
    cgpa: 8.7,
    projects: 5,
    skills: ["Python", "React", "TensorFlow"],
    requestDate: "2025-01-10",
    urgency: "high",
  },
  {
    id: 2,
    name: "Sneha Gupta",
    college: "MNIT Jaipur",
    year: "2nd Year",
    course: "Information Technology",
    interests: ["UI/UX Design", "Frontend Development", "Mobile Apps"],
    message:
      "I'm passionate about design and development. Could you help me understand the industry better? I'm particularly interested in user experience design.",
    image: "/indian-female-student.png",
    matchScore: 88,
    cgpa: 9.1,
    projects: 3,
    skills: ["Figma", "React", "Flutter"],
    requestDate: "2025-01-09",
    urgency: "medium",
  },
  {
    id: 3,
    name: "Vikram Singh",
    college: "IIT Jodhpur",
    year: "4th Year",
    course: "Computer Science",
    interests: ["System Design", "Cloud Computing", "DevOps"],
    message:
      "As a final year student, I'm looking for guidance on system design and cloud technologies. Your experience at Google would be invaluable.",
    image: "/indian-male-student.png",
    matchScore: 95,
    cgpa: 8.9,
    projects: 8,
    skills: ["AWS", "Docker", "Kubernetes"],
    requestDate: "2025-01-08",
    urgency: "high",
  },
]

const currentMentees = [
  {
    id: 1,
    name: "Rahul Sharma",
    college: "IIT Jodhpur",
    progress: 75,
    nextSession: "2025-01-12",
    totalSessions: 8,
    image: "/indian-male-student.png",
    goals: ["System Design", "Interview Prep"],
    currentFocus: "Preparing for Google interviews",
    satisfaction: 4.8,
    joinedDate: "2024-09-15",
    achievements: ["Completed 3 projects", "Got internship at Microsoft"],
    weeklyHours: 2,
    preferredTime: "Evening",
    communicationStyle: "Video calls",
  },
  {
    id: 2,
    name: "Priya Singh",
    college: "RTU Kota",
    progress: 60,
    nextSession: "2025-01-14",
    totalSessions: 6,
    image: "/indian-female-student.png",
    goals: ["Web Development", "Career Guidance"],
    currentFocus: "Building full-stack applications",
    satisfaction: 4.9,
    joinedDate: "2024-10-20",
    achievements: ["Built 2 web apps", "Improved coding skills"],
    weeklyHours: 1.5,
    preferredTime: "Morning",
    communicationStyle: "Chat + Video",
  },
  {
    id: 3,
    name: "Amit Verma",
    college: "MNIT Jaipur",
    progress: 40,
    nextSession: "2025-01-15",
    totalSessions: 4,
    image: "/indian-male-student.png",
    goals: ["Machine Learning", "Research"],
    currentFocus: "Understanding ML algorithms",
    satisfaction: 4.7,
    joinedDate: "2024-11-10",
    achievements: ["Completed ML course", "Started research project"],
    weeklyHours: 2.5,
    preferredTime: "Afternoon",
    communicationStyle: "Video calls",
  },
]

const impactStats = [
  { label: "Students Mentored", value: 24, change: "+3 this month", icon: Users, color: "blue" },
  { label: "Sessions Conducted", value: 156, change: "+12 this month", icon: Video, color: "green" },
  { label: "Success Stories", value: 18, change: "+2 this month", icon: Trophy, color: "yellow" },
  { label: "Network Connections", value: 89, change: "+7 this month", icon: Users2, color: "purple" },
  { label: "Resources Shared", value: 45, change: "+5 this month", icon: BookOpen, color: "indigo" },
  { label: "Events Hosted", value: 12, change: "+1 this month", icon: Calendar, color: "pink" },
  { label: "Average Rating", value: 4.9, change: "+0.1 this month", icon: Star, color: "orange" },
  { label: "Response Rate", value: "98%", change: "Maintained", icon: CheckCircle, color: "emerald" },
]

const upcomingEvents = [
  {
    id: 1,
    title: "Industry Insights: AI in Healthcare",
    date: "2025-01-16",
    time: "7:00 PM",
    duration: "2 hours",
    attendees: 45,
    maxAttendees: 50,
    type: "Host",
    category: "Webinar",
    description: "Exploring the applications of AI in healthcare industry",
    registrationDeadline: "2025-01-15",
    platform: "Google Meet",
    status: "confirmed",
  },
  {
    id: 2,
    title: "Career Fair - Tech Companies",
    date: "2025-01-20",
    time: "10:00 AM",
    duration: "6 hours",
    attendees: 200,
    maxAttendees: 300,
    type: "Participate",
    category: "Career Fair",
    description: "Connect with top tech companies for internships and jobs",
    registrationDeadline: "2025-01-18",
    platform: "Physical + Virtual",
    status: "confirmed",
  },
  {
    id: 3,
    title: "System Design Workshop",
    date: "2025-01-25",
    time: "2:00 PM",
    duration: "3 hours",
    attendees: 25,
    maxAttendees: 30,
    type: "Host",
    category: "Workshop",
    description: "Hands-on workshop on designing scalable systems",
    registrationDeadline: "2025-01-23",
    platform: "Zoom",
    status: "draft",
  },
]

const recentActivities = [
  {
    id: 1,
    type: "session",
    title: "Completed mentoring session with Rahul Sharma",
    description: "Discussed system design patterns and interview preparation",
    time: "2 hours ago",
    icon: Video,
    color: "green",
  },
  {
    id: 2,
    type: "request",
    title: "New mentee request from Arjun Patel",
    description: "High match score (92%) - interested in ML and web development",
    time: "1 day ago",
    icon: Users,
    color: "blue",
  },
  {
    id: 3,
    type: "resource",
    title: "Shared resource: 'Machine Learning Fundamentals'",
    description: "Added comprehensive ML guide with 15 downloads so far",
    time: "2 days ago",
    icon: BookOpen,
    color: "purple",
  },
  {
    id: 4,
    type: "achievement",
    title: "Rahul Sharma got internship at Microsoft",
    description: "Your mentee successfully secured a summer internship",
    time: "3 days ago",
    icon: Trophy,
    color: "yellow",
  },
  {
    id: 5,
    type: "event",
    title: "AI Healthcare webinar confirmed",
    description: "45 students registered for your upcoming webinar",
    time: "1 week ago",
    icon: Calendar,
    color: "indigo",
  },
]

const sharedResources = [
  {
    id: 1,
    title: "Machine Learning Interview Guide",
    type: "PDF",
    size: "2.5 MB",
    downloads: 156,
    rating: 4.8,
    uploadDate: "2024-12-15",
    category: "Interview Prep",
    description: "Comprehensive guide covering ML concepts for technical interviews",
  },
  {
    id: 2,
    title: "System Design Patterns",
    type: "Video",
    size: "45 MB",
    downloads: 89,
    rating: 4.9,
    uploadDate: "2024-12-10",
    category: "System Design",
    description: "Video series explaining common system design patterns",
  },
  {
    id: 3,
    title: "React Best Practices",
    type: "Document",
    size: "1.2 MB",
    downloads: 234,
    rating: 4.7,
    uploadDate: "2024-12-05",
    category: "Web Development",
    description: "Best practices and patterns for React development",
  },
]

const certifications = [
  {
    id: 1,
    title: "Certified Mentor - Level 3",
    issuer: "AlumniConnect",
    earnedDate: "2024-11-15",
    validUntil: "2025-11-15",
    credentialId: "AC-M3-2024-1156",
    skills: ["Mentoring", "Leadership", "Communication"],
  },
  {
    id: 2,
    title: "Excellence in Student Guidance",
    issuer: "Technical Education Dept, Rajasthan",
    earnedDate: "2024-10-20",
    validUntil: "Lifetime",
    credentialId: "TED-RAJ-2024-0892",
    skills: ["Career Guidance", "Industry Insights"],
  },
]

export default function AlumniDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedMentee, setSelectedMentee] = useState(null)
  const [showProfileEdit, setShowProfileEdit] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
      {/* Enhanced Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 group">
                <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-700 transition-colors">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AlumniConnect
                </span>
              </Link>
              <Badge
                variant="secondary"
                className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-800 dark:from-purple-900 dark:to-blue-900 dark:text-purple-200 border-0"
              >
                <Sparkles className="w-3 h-3 mr-1" />
                Alumni Portal
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                    3
                  </span>
                </Button>
              </div>
              <Button variant="ghost" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
              <div className="flex items-center space-x-3 pl-3 border-l">
                <div className="text-right">
                  <p className="text-sm font-medium">{alumniProfile.name}</p>
                  <p className="text-xs text-gray-500">{alumniProfile.title}</p>
                </div>
                <Avatar className="ring-2 ring-blue-200 dark:ring-blue-800">
                  <AvatarImage src="/professional-alumni.jpg" />
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                    {alumniProfile.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Enhanced Welcome Section */}
        <div className="mb-8 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-2xl"></div>
          <div className="relative p-8 rounded-2xl">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                  Welcome back, {alumniProfile.name.split(" ")[0]}! 👋
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">
                  Continue making a difference in students' lives through mentorship and guidance.
                </p>
                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <span className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    {alumniProfile.location}
                  </span>
                  <span className="flex items-center">
                    <Briefcase className="w-4 h-4 mr-1" />
                    {alumniProfile.company}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Last active: {alumniProfile.lastActive}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-1 mb-2">
                  <Star className="w-5 h-5 text-yellow-500 fill-current" />
                  <span className="text-2xl font-bold">{alumniProfile.rating}</span>
                  <span className="text-gray-500">({alumniProfile.totalReviews} reviews)</span>
                </div>
                <Button onClick={() => setShowProfileEdit(true)} variant="outline" size="sm">
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {impactStats.map((stat, index) => {
            const IconComponent = stat.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`p-3 rounded-lg bg-${stat.color}-100 dark:bg-${stat.color}-900/30 group-hover:scale-110 transition-transform`}
                    >
                      <IconComponent className={`w-6 h-6 text-${stat.color}-600 dark:text-${stat.color}-400`} />
                    </div>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</p>
                  <p className="text-xs text-green-600 flex items-center">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {stat.change}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Main Content with Enhanced Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-1 rounded-xl">
            <TabsTrigger value="overview" className="rounded-lg">
              Overview
            </TabsTrigger>
            <TabsTrigger value="mentees" className="rounded-lg">
              My Mentees
            </TabsTrigger>
            <TabsTrigger value="requests" className="rounded-lg">
              Requests
            </TabsTrigger>
            <TabsTrigger value="resources" className="rounded-lg">
              Resources
            </TabsTrigger>
            <TabsTrigger value="analytics" className="rounded-lg">
              Analytics
            </TabsTrigger>
            <TabsTrigger value="profile" className="rounded-lg">
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab - Enhanced */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Current Mentees - Enhanced */}
              <Card className="lg:col-span-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span className="flex items-center">
                      <Users className="w-5 h-5 mr-2 text-blue-600" />
                      Active Mentees
                    </span>
                    <Badge
                      variant="secondary"
                      className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                    >
                      {currentMentees.length} active
                    </Badge>
                  </CardTitle>
                  <CardDescription>Track progress and manage your mentoring relationships</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {currentMentees.map((mentee) => (
                      <div
                        key={mentee.id}
                        className="group p-4 border rounded-xl hover:shadow-md transition-all duration-300 hover:bg-gray-50 dark:hover:bg-gray-700/50"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="relative">
                            <Avatar className="w-12 h-12 ring-2 ring-blue-200 dark:ring-blue-800">
                              <AvatarImage src={mentee.image || "/placeholder.svg"} />
                              <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                                {mentee.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </AvatarFallback>
                            </Avatar>
                            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold text-gray-900 dark:text-white">{mentee.name}</h4>
                              <div className="flex items-center space-x-1">
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                <span className="text-sm text-gray-600">{mentee.satisfaction}</span>
                              </div>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{mentee.college}</p>
                            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                              <span className="flex items-center">
                                <Target className="w-3 h-3 mr-1" />
                                {mentee.currentFocus}
                              </span>
                              <span className="flex items-center">
                                <Clock className="w-3 h-3 mr-1" />
                                {mentee.weeklyHours}h/week
                              </span>
                            </div>
                            <div className="mt-3">
                              <div className="flex justify-between text-xs mb-1">
                                <span>Progress</span>
                                <span>{mentee.progress}%</span>
                              </div>
                              <Progress value={mentee.progress} className="h-2" />
                            </div>
                          </div>
                          <div className="flex flex-col space-y-2">
                            <Button
                              size="sm"
                              variant="outline"
                              className="opacity-0 group-hover:opacity-100 transition-opacity bg-transparent"
                            >
                              <MessageCircle className="w-4 h-4 mr-1" />
                              Chat
                            </Button>
                            <Button size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                              <Video className="w-4 h-4 mr-1" />
                              Meet
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button className="w-full mt-4 bg-transparent" variant="outline">
                    <Users className="w-4 h-4 mr-2" />
                    View All Mentees
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions & Upcoming Events */}
              <div className="space-y-6">
                {/* Quick Actions */}
                <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Zap className="w-5 h-5 mr-2 text-blue-600" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start" variant="ghost">
                      <Plus className="w-4 h-4 mr-2" />
                      Schedule Session
                    </Button>
                    <Button className="w-full justify-start" variant="ghost">
                      <Upload className="w-4 h-4 mr-2" />
                      Share Resource
                    </Button>
                    <Button className="w-full justify-start" variant="ghost">
                      <Calendar className="w-4 h-4 mr-2" />
                      Create Event
                    </Button>
                    <Button className="w-full justify-start" variant="ghost">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Send Update
                    </Button>
                  </CardContent>
                </Card>

                {/* Upcoming Events */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Calendar className="w-5 h-5 mr-2 text-green-600" />
                      Upcoming Events
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {upcomingEvents.slice(0, 2).map((event) => (
                        <div key={event.id} className="p-3 border rounded-lg hover:shadow-sm transition-shadow">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm">{event.title}</h4>
                              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                {event.date} at {event.time}
                              </p>
                              <div className="flex items-center space-x-3 mt-2">
                                <Badge variant={event.type === "Host" ? "default" : "secondary"} className="text-xs">
                                  {event.type}
                                </Badge>
                                <span className="text-xs text-gray-500 flex items-center">
                                  <Users className="w-3 h-3 mr-1" />
                                  {event.attendees}/{event.maxAttendees}
                                </span>
                              </div>
                            </div>
                            <Button size="sm" variant="ghost">
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Button className="w-full mt-4 bg-transparent" variant="outline">
                      <Calendar className="w-4 h-4 mr-2" />
                      View All Events
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Recent Activity - Enhanced */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-purple-600" />
                  Recent Activity
                </CardTitle>
                <CardDescription>Your latest interactions and achievements</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.map((activity) => {
                    const IconComponent = activity.icon
                    return (
                      <div
                        key={activity.id}
                        className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                      >
                        <div className={`p-2 rounded-lg bg-${activity.color}-100 dark:bg-${activity.color}-900/30`}>
                          <IconComponent
                            className={`w-4 h-4 text-${activity.color}-600 dark:text-${activity.color}-400`}
                          />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.title}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">{activity.description}</p>
                          <p className="text-xs text-gray-500 mt-2">{activity.time}</p>
                        </div>
                        <Button size="sm" variant="ghost">
                          <ChevronRight className="w-4 h-4" />
                        </Button>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Mentees Tab */}
          <TabsContent value="mentees" className="space-y-6">
            {/* Search and Filter */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      placeholder="Search mentees..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button variant="outline">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Mentee
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Mentee Cards */}
            <div className="grid gap-6">
              {currentMentees.map((mentee) => (
                <Card
                  key={mentee.id}
                  className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 hover:shadow-lg transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <Avatar className="w-20 h-20 ring-4 ring-blue-200 dark:ring-blue-800">
                            <AvatarImage src={mentee.image || "/placeholder.svg"} />
                            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg">
                              {mentee.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="absolute -bottom-2 -right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                            Active
                          </div>
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">{mentee.name}</h3>
                          <p className="text-gray-600 dark:text-gray-400">{mentee.college}</p>
                          <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                            <span className="flex items-center">
                              <Calendar className="w-4 h-4 mr-1" />
                              Joined: {mentee.joinedDate}
                            </span>
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {mentee.totalSessions} sessions
                            </span>
                            <span className="flex items-center">
                              <Star className="w-4 h-4 mr-1 text-yellow-500" />
                              {mentee.satisfaction}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Message
                        </Button>
                        <Button size="sm" variant="outline">
                          <Video className="w-4 h-4 mr-2" />
                          Video Call
                        </Button>
                        <Button size="sm">
                          <Calendar className="w-4 h-4 mr-2" />
                          Schedule
                        </Button>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                      {/* Progress & Goals */}
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center">
                            <Target className="w-4 h-4 mr-2 text-blue-600" />
                            Current Focus
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{mentee.currentFocus}</p>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-2">Goals</h4>
                          <div className="flex flex-wrap gap-2">
                            {mentee.goals.map((goal) => (
                              <Badge key={goal} variant="outline" className="text-xs">
                                {goal}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-semibold">Overall Progress</span>
                            <span className="text-blue-600 font-medium">{mentee.progress}%</span>
                          </div>
                          <Progress value={mentee.progress} className="h-3" />
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Weekly Hours</p>
                            <p className="font-semibold">{mentee.weeklyHours}h</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Preferred Time</p>
                            <p className="font-semibold">{mentee.preferredTime}</p>
                          </div>
                        </div>
                      </div>

                      {/* Achievements */}
                      <div>
                        <h4 className="font-semibold mb-2 flex items-center">
                          <Trophy className="w-4 h-4 mr-2 text-yellow-600" />
                          Recent Achievements
                        </h4>
                        <div className="space-y-2">
                          {mentee.achievements.map((achievement, index) => (
                            <div key={index} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-gray-600 dark:text-gray-400">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t">
                      <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                          Next session:{" "}
                          <span className="font-medium text-gray-900 dark:text-white">{mentee.nextSession}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="w-4 h-4 mr-2" />
                            Edit Plan
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Enhanced Requests Tab */}
          <TabsContent value="requests" className="space-y-6">
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span className="flex items-center">
                    <Users className="w-5 h-5 mr-2 text-blue-600" />
                    Mentorship Requests
                  </span>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    {menteeRequests.length} pending
                  </Badge>
                </CardTitle>
                <CardDescription>Review and respond to mentorship requests from students</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {menteeRequests.map((request) => (
                    <div
                      key={request.id}
                      className="p-6 border rounded-xl hover:shadow-md transition-all duration-300 bg-gradient-to-r from-white to-blue-50/50 dark:from-gray-800 dark:to-blue-900/10"
                    >
                      <div className="flex items-start space-x-6">
                        <div className="relative">
                          <Avatar className="w-20 h-20 ring-4 ring-blue-200 dark:ring-blue-800">
                            <AvatarImage src={request.image || "/placeholder.svg"} />
                            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg">
                              {request.name
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div
                            className={`absolute -top-2 -right-2 px-2 py-1 rounded-full text-xs font-medium ${
                              request.urgency === "high"
                                ? "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                                : request.urgency === "medium"
                                  ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                                  : "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            }`}
                          >
                            {request.urgency}
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h3 className="text-xl font-bold text-gray-900 dark:text-white">{request.name}</h3>
                              <p className="text-gray-600 dark:text-gray-400">
                                {request.year} • {request.course} • {request.college}
                              </p>
                              <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                                <span className="flex items-center">
                                  <Award className="w-4 h-4 mr-1" />
                                  CGPA: {request.cgpa}
                                </span>
                                <span className="flex items-center">
                                  <Briefcase className="w-4 h-4 mr-1" />
                                  {request.projects} projects
                                </span>
                                <span className="flex items-center">
                                  <Calendar className="w-4 h-4 mr-1" />
                                  {request.requestDate}
                                </span>
                              </div>
                            </div>
                            <Badge className="bg-gradient-to-r from-green-100 to-blue-100 text-green-800 dark:from-green-900 dark:to-blue-900 dark:text-green-200 text-lg px-3 py-1">
                              <Sparkles className="w-4 h-4 mr-1" />
                              {request.matchScore}% Match
                            </Badge>
                          </div>

                          <div className="grid md:grid-cols-2 gap-6 mb-6">
                            <div>
                              <h4 className="font-semibold mb-2 flex items-center">
                                <Lightbulb className="w-4 h-4 mr-2 text-yellow-600" />
                                Interests
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {request.interests.map((interest) => (
                                  <Badge key={interest} variant="outline" className="text-xs">
                                    {interest}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="font-semibold mb-2 flex items-center">
                                <Rocket className="w-4 h-4 mr-2 text-blue-600" />
                                Skills
                              </h4>
                              <div className="flex flex-wrap gap-2">
                                {request.skills.map((skill) => (
                                  <Badge key={skill} variant="secondary" className="text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20 p-4 rounded-lg mb-6">
                            <h4 className="font-semibold mb-2 flex items-center">
                              <MessageSquare className="w-4 h-4 mr-2 text-purple-600" />
                              Message
                            </h4>
                            <p className="text-sm italic text-gray-700 dark:text-gray-300">"{request.message}"</p>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex space-x-3">
                              <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                                <Heart className="w-4 h-4 mr-2" />
                                Accept Request
                              </Button>
                              <Button variant="outline">
                                <Eye className="w-4 h-4 mr-2" />
                                View Full Profile
                              </Button>
                              <Button variant="outline">
                                <MessageCircle className="w-4 h-4 mr-2" />
                                Send Message
                              </Button>
                            </div>
                            <div className="text-sm text-gray-500">Requested {request.requestDate}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* New Resources Tab */}
          <TabsContent value="resources" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Upload New Resource */}
                <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Upload className="w-5 h-5 mr-2 text-blue-600" />
                      Share New Resource
                    </CardTitle>
                    <CardDescription>Help students with your knowledge and experience</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Input placeholder="Resource title" />
                    <Textarea placeholder="Description and learning objectives" />
                    <div className="flex space-x-4">
                      <Button className="flex-1">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload File
                      </Button>
                      <Button variant="outline" className="flex-1 bg-transparent">
                        <Globe className="w-4 h-4 mr-2" />
                        Add Link
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* My Resources */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <BookMarked className="w-5 h-5 mr-2 text-purple-600" />
                        My Shared Resources
                      </span>
                      <Badge variant="secondary">{sharedResources.length} resources</Badge>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {sharedResources.map((resource) => (
                        <div key={resource.id} className="p-4 border rounded-lg hover:shadow-sm transition-shadow">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900 dark:text-white">{resource.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{resource.description}</p>
                              <div className="flex items-center space-x-4 mt-3 text-xs text-gray-500">
                                <Badge variant="outline">{resource.category}</Badge>
                                <span className="flex items-center">
                                  <Download className="w-3 h-3 mr-1" />
                                  {resource.downloads} downloads
                                </span>
                                <span className="flex items-center">
                                  <Star className="w-3 h-3 mr-1 text-yellow-500" />
                                  {resource.rating}
                                </span>
                                <span>{resource.uploadDate}</span>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Button size="sm" variant="ghost">
                                <Edit className="w-4 h-4" />
                              </Button>
                              <Button size="sm" variant="ghost">
                                <Share2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Resource Stats */}
              <div className="space-y-6">
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart3 className="w-5 h-5 mr-2 text-green-600" />
                      Resource Impact
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-blue-600">479</p>
                      <p className="text-sm text-gray-600">Total Downloads</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-green-600">4.8</p>
                      <p className="text-sm text-gray-600">Average Rating</p>
                    </div>
                    <div className="text-center">
                      <p className="text-3xl font-bold text-purple-600">156</p>
                      <p className="text-sm text-gray-600">Students Helped</p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Trophy className="w-5 h-5 mr-2 text-yellow-600" />
                      Achievements
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 rounded-full flex items-center justify-center">
                        <Star className="w-4 h-4 text-yellow-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Top Contributor</p>
                        <p className="text-xs text-gray-500">Most downloaded resources</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                        <ThumbsUp className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Highly Rated</p>
                        <p className="text-xs text-gray-500">4.8+ average rating</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* New Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Mentoring Analytics */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <LineChart className="w-5 h-5 mr-2 text-blue-600" />
                    Mentoring Analytics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                        <p className="text-2xl font-bold text-blue-600">24</p>
                        <p className="text-sm text-gray-600">Total Mentees</p>
                      </div>
                      <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                        <p className="text-2xl font-bold text-green-600">156</p>
                        <p className="text-sm text-gray-600">Sessions Completed</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Success Rate by Category</h4>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Interview Preparation</span>
                            <span>92%</span>
                          </div>
                          <Progress value={92} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Career Guidance</span>
                            <span>88%</span>
                          </div>
                          <Progress value={88} className="h-2" />
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Technical Skills</span>
                            <span>85%</span>
                          </div>
                          <Progress value={85} className="h-2" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Impact Metrics */}
              <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChart className="w-5 h-5 mr-2 text-purple-600" />
                    Impact Metrics
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                        <p className="text-2xl font-bold text-purple-600">18</p>
                        <p className="text-sm text-gray-600">Success Stories</p>
                      </div>
                      <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                        <p className="text-2xl font-bold text-yellow-600">4.9</p>
                        <p className="text-sm text-gray-600">Avg Rating</p>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-3">Mentee Outcomes</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Got Job/Internship</span>
                          <span className="font-medium">67%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Skill Improvement</span>
                          <span className="font-medium">89%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Career Clarity</span>
                          <span className="font-medium">92%</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Confidence Boost</span>
                          <span className="font-medium">95%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Monthly Trends */}
            <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                  Monthly Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <p className="text-lg font-bold text-blue-600">+3</p>
                    <p className="text-sm text-gray-600">New Mentees</p>
                    <p className="text-xs text-green-600">↑ 15% from last month</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-green-600">+12</p>
                    <p className="text-sm text-gray-600">Sessions</p>
                    <p className="text-xs text-green-600">↑ 8% from last month</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-purple-600">+2</p>
                    <p className="text-sm text-gray-600">Success Stories</p>
                    <p className="text-xs text-green-600">↑ 25% from last month</p>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-yellow-600">4.9</p>
                    <p className="text-sm text-gray-600">Rating</p>
                    <p className="text-xs text-green-600">↑ 0.1 from last month</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Enhanced Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Profile Information */}
              <div className="lg:col-span-2 space-y-6">
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center">
                        <Users className="w-5 h-5 mr-2 text-blue-600" />
                        Profile Information
                      </span>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start space-x-6">
                      <div className="relative">
                        <Avatar className="w-24 h-24 ring-4 ring-blue-200 dark:ring-blue-800">
                          <AvatarImage src="/professional-alumni.jpg" />
                          <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-2xl">
                            {alumniProfile.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                        <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0">
                          <Camera className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{alumniProfile.name}</h3>
                        <p className="text-lg text-gray-600 dark:text-gray-400">{alumniProfile.title}</p>
                        <p className="text-gray-600 dark:text-gray-400">{alumniProfile.company}</p>
                        <div className="flex items-center space-x-4 mt-3 text-sm text-gray-500">
                          <span className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {alumniProfile.location}
                          </span>
                          <span className="flex items-center">
                            <Briefcase className="w-4 h-4 mr-1" />
                            {alumniProfile.experience}
                          </span>
                          <span className="flex items-center">
                            <GraduationCap className="w-4 h-4 mr-1" />
                            {alumniProfile.education}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Rocket className="w-4 h-4 mr-2 text-blue-600" />
                          Expertise Areas
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {alumniProfile.expertise.map((skill) => (
                            <Badge
                              key={skill}
                              variant="secondary"
                              className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-3 flex items-center">
                          <Trophy className="w-4 h-4 mr-2 text-yellow-600" />
                          Key Achievements
                        </h4>
                        <div className="space-y-2">
                          {alumniProfile.achievements.map((achievement, index) => (
                            <div key={index} className="flex items-center space-x-2 text-sm">
                              <CheckCircle className="w-4 h-4 text-green-600" />
                              <span className="text-gray-600 dark:text-gray-400">{achievement}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-3 flex items-center">
                        <Globe className="w-4 h-4 mr-2 text-purple-600" />
                        Social Links
                      </h4>
                      <div className="flex space-x-4">
                        <Button variant="outline" size="sm">
                          <Linkedin className="w-4 h-4 mr-2" />
                          LinkedIn
                        </Button>
                        <Button variant="outline" size="sm">
                          <Twitter className="w-4 h-4 mr-2" />
                          Twitter
                        </Button>
                        <Button variant="outline" size="sm">
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Certifications */}
                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="w-5 h-5 mr-2 text-green-600" />
                      Certifications & Recognition
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {certifications.map((cert) => (
                        <div key={cert.id} className="p-4 border rounded-lg">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h4 className="font-semibold text-gray-900 dark:text-white">{cert.title}</h4>
                              <p className="text-sm text-gray-600 dark:text-gray-400">{cert.issuer}</p>
                              <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                                <span>Earned: {cert.earnedDate}</span>
                                <span>Valid until: {cert.validUntil}</span>
                                <span>ID: {cert.credentialId}</span>
                              </div>
                              <div className="flex flex-wrap gap-1 mt-2">
                                {cert.skills.map((skill) => (
                                  <Badge key={skill} variant="outline" className="text-xs">
                                    {skill}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                            <Button size="sm" variant="ghost">
                              <ExternalLink className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Profile Stats & Settings */}
              <div className="space-y-6">
                <Card className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Star className="w-5 h-5 mr-2 text-yellow-600" />
                      Profile Stats
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="flex items-center justify-center space-x-1 mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="w-5 h-5 text-yellow-500 fill-current" />
                        ))}
                      </div>
                      <p className="text-2xl font-bold text-yellow-600">{alumniProfile.rating}</p>
                      <p className="text-sm text-gray-600">({alumniProfile.totalReviews} reviews)</p>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span>Profile Views</span>
                        <span className="font-medium">1,234</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Connection Requests</span>
                        <span className="font-medium">89</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Profile Completeness</span>
                        <span className="font-medium text-green-600">95%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Settings className="w-5 h-5 mr-2 text-gray-600" />
                      Account Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button variant="ghost" className="w-full justify-start">
                      <Bell className="w-4 h-4 mr-2" />
                      Notification Settings
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <Shield className="w-4 h-4 mr-2" />
                      Privacy Settings
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <Users className="w-4 h-4 mr-2" />
                      Mentoring Preferences
                    </Button>
                    <Button variant="ghost" className="w-full justify-start">
                      <Calendar className="w-4 h-4 mr-2" />
                      Availability Settings
                    </Button>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Info className="w-5 h-5 mr-2 text-blue-600" />
                      Quick Info
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Member since</span>
                      <span className="font-medium">{alumniProfile.joinedDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total contributions</span>
                      <span className="font-medium">247</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Community rank</span>
                      <span className="font-medium text-blue-600">Top 5%</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
