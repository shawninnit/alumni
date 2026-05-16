"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useToast } from "@/hooks/use-toast"
import {
  Search,
  MessageCircle,
  Calendar,
  BookOpen,
  Users,
  Star,
  MapPin,
  Briefcase,
  GraduationCap,
  Bell,
  Settings,
  ArrowRight,
  Filter,
  Trophy,
  Target,
  Clock,
  FileText,
  Video,
  Brain,
  Award,
  TrendingUp,
  Download,
  Upload,
  Play,
  CheckCircle,
  PlusCircle,
  Edit,
  Share,
  Eye,
  Zap,
  Globe,
  Linkedin as LinkedIn,
  Github,
  Lightbulb,
  Rocket,
  Shield,
  UserCheck,
  UserPlus,
  Activity,
  CalendarIcon,
  Code,
  Save,
  Loader2,
} from "lucide-react"
import Link from "next/link"

const recommendedMentors = [
  {
    id: 1,
    name: "Dr. Priya Sharma",
    title: "Senior Software Engineer",
    company: "Google",
    location: "Bangalore",
    expertise: ["Machine Learning", "Python", "Data Science", "AI/ML", "Deep Learning"],
    graduationYear: 2015,
    college: "IIT Jodhpur",
    rating: 4.9,
    image: "/indian-woman-professional.png",
    matchScore: 95,
    availability: "Available",
    responseTime: "< 2 hours",
    menteeCount: 12,
    successRate: 94,
    languages: ["English", "Hindi"],
    timezone: "IST",
    specializations: ["Career Transition", "Technical Skills", "Interview Prep"],
    achievements: ["Google Developer Expert", "Published 15+ Research Papers", "TEDx Speaker"],
    bio: "Passionate about helping students transition into tech careers. Specialized in ML/AI with 8+ years of industry experience.",
  },
  {
    id: 2,
    name: "Rajesh Kumar",
    title: "Product Manager",
    company: "Microsoft",
    location: "Hyderabad",
    expertise: ["Product Strategy", "Agile", "Leadership", "Data Analytics", "User Research"],
    graduationYear: 2012,
    college: "MNIT Jaipur",
    rating: 4.8,
    image: "/indian-professional-man.png",
    matchScore: 88,
    availability: "Available",
    responseTime: "< 4 hours",
    menteeCount: 18,
    successRate: 91,
    languages: ["English", "Hindi", "Telugu"],
    timezone: "IST",
    specializations: ["Product Management", "Leadership", "Career Growth"],
    achievements: ["Microsoft MVP", "Led 5+ Product Launches", "Startup Advisor"],
    bio: "Product leader with expertise in building scalable products. Helping students understand product management and leadership.",
  },
  {
    id: 3,
    name: "Anita Verma",
    title: "UX Design Lead",
    company: "Adobe",
    location: "Pune",
    expertise: ["UI/UX Design", "Design Systems", "User Research", "Prototyping", "Design Thinking"],
    graduationYear: 2014,
    college: "RTU Kota",
    rating: 4.7,
    image: "/indian-woman-designer.jpg",
    matchScore: 82,
    availability: "Busy",
    responseTime: "< 1 day",
    menteeCount: 15,
    successRate: 89,
    languages: ["English", "Hindi", "Marathi"],
    timezone: "IST",
    specializations: ["Design Career", "Portfolio Review", "Design Thinking"],
    achievements: ["Adobe Design Circle", "Design Awards Winner", "Design Conference Speaker"],
    bio: "Creative design leader passionate about user-centered design. Helping students build strong design portfolios and careers.",
  },
]

const upcomingEvents = [
  {
    id: 1,
    title: "Tech Career Guidance Session",
    date: "2025-01-15",
    time: "6:00 PM",
    duration: "2 hours",
    type: "Virtual",
    attendees: 45,
    maxAttendees: 100,
    mentor: "Dr. Priya Sharma",
    description: "Comprehensive session on breaking into tech careers, skill development, and industry insights.",
    topics: ["Career Planning", "Skill Development", "Industry Trends", "Q&A"],
    level: "Beginner to Intermediate",
    category: "Career Development",
    isRegistered: true,
    recordingAvailable: true,
  },
  {
    id: 2,
    title: "Resume Building Workshop",
    date: "2025-01-18",
    time: "4:00 PM",
    duration: "1.5 hours",
    type: "In-person",
    attendees: 30,
    maxAttendees: 50,
    mentor: "Rajesh Kumar",
    description: "Hands-on workshop to create compelling resumes that stand out to recruiters.",
    topics: ["Resume Structure", "ATS Optimization", "Portfolio Integration", "Cover Letters"],
    level: "All Levels",
    category: "Professional Development",
    isRegistered: false,
    recordingAvailable: false,
    location: "RTU Campus, Kota",
  },
  {
    id: 3,
    title: "Design Thinking Masterclass",
    date: "2025-01-22",
    time: "5:30 PM",
    duration: "3 hours",
    type: "Virtual",
    attendees: 60,
    maxAttendees: 80,
    mentor: "Anita Verma",
    description: "Deep dive into design thinking methodology with practical exercises and case studies.",
    topics: ["Design Process", "User Research", "Prototyping", "Testing"],
    level: "Intermediate",
    category: "Design",
    isRegistered: true,
    recordingAvailable: true,
  },
]

const recentActivities = [
  {
    id: 1,
    type: "message",
    content: "New message from Dr. Priya Sharma about your ML project",
    time: "2 hours ago",
    priority: "high",
    actionRequired: true,
    relatedTo: "mentorship",
  },
  {
    id: 2,
    type: "achievement",
    content: "Completed 'Python Fundamentals' certification",
    time: "5 hours ago",
    priority: "medium",
    actionRequired: false,
    relatedTo: "learning",
    points: 100,
  },
  {
    id: 3,
    type: "event",
    content: "Registered for Tech Career Guidance Session",
    time: "1 day ago",
    priority: "medium",
    actionRequired: false,
    relatedTo: "events",
  },
  {
    id: 4,
    type: "connection",
    content: "Connected with Rajesh Kumar",
    time: "2 days ago",
    priority: "low",
    actionRequired: false,
    relatedTo: "networking",
  },
  {
    id: 5,
    type: "job",
    content: "New job opportunity matches your profile",
    time: "3 days ago",
    priority: "high",
    actionRequired: true,
    relatedTo: "career",
  },
]

const learningPaths = [
  {
    id: 1,
    title: "Full Stack Web Development",
    description: "Complete path from frontend to backend development",
    progress: 65,
    totalModules: 12,
    completedModules: 8,
    estimatedTime: "6 months",
    difficulty: "Intermediate",
    skills: ["HTML/CSS", "JavaScript", "React", "Node.js", "MongoDB"],
    nextModule: "Advanced React Patterns",
    mentor: "Dr. Priya Sharma",
  },
  {
    id: 2,
    title: "Data Science & Analytics",
    description: "Master data analysis, visualization, and machine learning",
    progress: 40,
    totalModules: 15,
    completedModules: 6,
    estimatedTime: "8 months",
    difficulty: "Advanced",
    skills: ["Python", "Pandas", "NumPy", "Scikit-learn", "TensorFlow"],
    nextModule: "Statistical Analysis",
    mentor: "Dr. Priya Sharma",
  },
  {
    id: 3,
    title: "UI/UX Design Mastery",
    description: "Learn user-centered design principles and tools",
    progress: 25,
    totalModules: 10,
    completedModules: 2,
    estimatedTime: "4 months",
    difficulty: "Beginner",
    skills: ["Figma", "Adobe XD", "User Research", "Prototyping", "Design Systems"],
    nextModule: "User Research Methods",
    mentor: "Anita Verma",
  },
]

const activeProjects = [
  {
    id: 1,
    title: "E-commerce Mobile App",
    description: "Building a React Native app for local businesses",
    status: "In Progress",
    progress: 75,
    collaborators: ["Mentor: Rajesh Kumar", "Peer: Amit Singh"],
    technologies: ["React Native", "Firebase", "Node.js"],
    deadline: "2025-02-15",
    lastUpdate: "2 days ago",
    nextMilestone: "Payment Integration",
  },
  {
    id: 2,
    title: "ML-based Crop Prediction System",
    description: "Using machine learning to predict crop yields",
    status: "Planning",
    progress: 20,
    collaborators: ["Mentor: Dr. Priya Sharma", "Peer: Sneha Patel"],
    technologies: ["Python", "TensorFlow", "Flask", "PostgreSQL"],
    deadline: "2025-03-30",
    lastUpdate: "1 week ago",
    nextMilestone: "Data Collection",
  },
]

const achievements = [
  {
    id: 1,
    title: "Python Programming Certification",
    issuer: "AlumniConnect Academy",
    date: "2025-01-10",
    type: "certification",
    points: 100,
    badge: "🐍",
    skills: ["Python", "OOP", "Data Structures"],
  },
  {
    id: 2,
    title: "First Mentorship Connection",
    issuer: "Platform Achievement",
    date: "2025-01-05",
    type: "milestone",
    points: 50,
    badge: "🤝",
    skills: ["Networking"],
  },
  {
    id: 3,
    title: "Project Completion - Todo App",
    issuer: "Learning Path",
    date: "2024-12-28",
    type: "project",
    points: 75,
    badge: "🚀",
    skills: ["React", "JavaScript", "CSS"],
  },
]

export default function StudentDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLearningPath, setSelectedLearningPath] = useState(null)
  const [showProfile, setShowProfile] = useState(false)

  const [profileData, setProfileData] = useState({
    firstName: "Arjun",
    lastName: "Sharma",
    email: "arjun.sharma@student.edu",
    phone: "+91 9876543210",
    bio: "Computer Science student passionate about web development and machine learning. Looking to build innovative solutions and learn from industry experts.",
    college: "Rajasthan Technical University",
    degree: "B.Tech Computer Science",
    year: "3rd Year",
    gpa: "8.5",
    specialization: "Software Engineering",
    linkedinUrl: "",
    githubUrl: "",
    websiteUrl: "",
    profileVisibility: true,
    contactVisibility: true,
    activityStatus: false,
  })

  const [skills, setSkills] = useState(["JavaScript", "React", "Node.js", "Python", "Java", "SQL", "Git", "HTML/CSS"])
  const [interests, setInterests] = useState(["Web Development", "Machine Learning", "Mobile Apps", "Data Science"])
  const [isSaving, setIsSaving] = useState(false)
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const { toast } = useToast()

  const handleProfileChange = (field: string, value: string | boolean) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }))
    setHasUnsavedChanges(true)
  }

  const handleSaveProfile = async () => {
    setIsSaving(true)

    try {
      // Simulate API call to save profile data
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // In a real app, you would make an API call here
      console.log("[v0] Saving profile data:", profileData)
      console.log("[v0] Saving skills:", skills)
      console.log("[v0] Saving interests:", interests)

      setHasUnsavedChanges(false)
      toast({
        title: "Profile Updated Successfully",
        description: "Your personal information has been saved.",
      })
    } catch (error) {
      toast({
        title: "Error Saving Profile",
        description: "There was an error saving your changes. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSaving(false)
    }
  }

  const addSkill = (newSkill: string) => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills((prev) => [...prev, newSkill.trim()])
      setHasUnsavedChanges(true)
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setSkills((prev) => prev.filter((skill) => skill !== skillToRemove))
    setHasUnsavedChanges(true)
  }

  const addInterest = (newInterest: string) => {
    if (newInterest.trim() && !interests.includes(newInterest.trim())) {
      setInterests((prev) => [...prev, newInterest.trim()])
      setHasUnsavedChanges(true)
    }
  }

  const removeInterest = (interestToRemove: string) => {
    setInterests((prev) => prev.filter((interest) => interest !== interestToRemove))
    setHasUnsavedChanges(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border-b sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2">
                <GraduationCap className="w-8 h-8 text-blue-600" />
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  AlumniConnect
                </span>
              </Link>
              <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200">
                Student Portal
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                  3
                </span>
              </Button>
              <Button variant="ghost" size="icon" onClick={() => setShowProfile(!showProfile)}>
                <Settings className="w-5 h-5" />
              </Button>
              <Avatar className="cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all">
                <AvatarImage src="/diverse-student-profiles.png" />
                <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">ST</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section with Enhanced Stats */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 dark:from-white dark:to-blue-400 bg-clip-text text-transparent mb-2">
                Welcome back, Arjun! 👋
              </h1>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Continue your learning journey with personalized mentorship and guidance.
              </p>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-500 mb-1">Learning Streak</div>
              <div className="text-2xl font-bold text-orange-600 flex items-center">🔥 15 days</div>
            </div>
          </div>

          {/* Enhanced Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Active Mentors</p>
                    <p className="text-3xl font-bold text-blue-600">3</p>
                    <p className="text-xs text-green-600 flex items-center mt-1">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      +1 this month
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-green-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Learning Progress</p>
                    <p className="text-3xl font-bold text-green-600">68%</p>
                    <p className="text-xs text-green-600 flex items-center mt-1">
                      <Target className="w-3 h-3 mr-1" />
                      On track
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                    <Trophy className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-purple-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Skill Points</p>
                    <p className="text-3xl font-bold text-purple-600">1,250</p>
                    <p className="text-xs text-purple-600 flex items-center mt-1">
                      <Zap className="w-3 h-3 mr-1" />
                      +75 this week
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-orange-500">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Network Size</p>
                    <p className="text-3xl font-bold text-orange-600">127</p>
                    <p className="text-xs text-orange-600 flex items-center mt-1">
                      <UserPlus className="w-3 h-3 mr-1" />
                      +8 connections
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                    <Globe className="w-6 h-6 text-orange-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Main Content with Enhanced Tabs */}
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className="grid w-full grid-cols-7 bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
            <TabsTrigger value="overview" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Overview
            </TabsTrigger>
            <TabsTrigger value="mentors" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Mentors
            </TabsTrigger>
            <TabsTrigger value="learning" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Learning
            </TabsTrigger>
            <TabsTrigger value="projects" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Projects
            </TabsTrigger>
            <TabsTrigger value="career" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Career
            </TabsTrigger>
            <TabsTrigger value="events" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Events
            </TabsTrigger>
            <TabsTrigger value="profile" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">
              Profile
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Current Learning Path */}
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Rocket className="w-6 h-6 mr-2" />
                      Current Learning Path
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-semibold">Full Stack Web Development</h3>
                        <p className="text-blue-100">Module 8 of 12 • Advanced React Patterns</p>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>65%</span>
                        </div>
                        <Progress value={65} className="bg-blue-400" />
                      </div>
                      <div className="flex space-x-4">
                        <Button variant="secondary" size="sm">
                          <Play className="w-4 h-4 mr-2" />
                          Continue Learning
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent"
                        >
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message Mentor
                    </Button>
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Session
                    </Button>
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Browse Resources
                    </Button>
                    <Button className="w-full justify-start bg-transparent" variant="outline">
                      <Briefcase className="w-4 h-4 mr-2" />
                      Find Jobs
                    </Button>
                  </CardContent>
                </Card>

                {/* Today's Schedule */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Clock className="w-5 h-5 mr-2" />
                      Today's Schedule
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Mentor Session</p>
                        <p className="text-xs text-gray-500">4:00 PM - 5:00 PM</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3 p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">Study Group</p>
                        <p className="text-xs text-gray-500">6:30 PM - 8:00 PM</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4">
                  {achievements.slice(0, 3).map((achievement) => (
                    <div
                      key={achievement.id}
                      className="flex items-center space-x-3 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg"
                    >
                      <div className="text-2xl">{achievement.badge}</div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-sm">{achievement.title}</h4>
                        <p className="text-xs text-gray-500">{achievement.date}</p>
                        <div className="flex items-center mt-1">
                          <Zap className="w-3 h-3 text-yellow-500 mr-1" />
                          <span className="text-xs text-yellow-600">+{achievement.points} points</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Activity Feed */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Activity className="w-5 h-5 mr-2" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivities.slice(0, 5).map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start space-x-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                    >
                      <div
                        className={`w-2 h-2 rounded-full mt-2 ${
                          activity.priority === "high"
                            ? "bg-red-500"
                            : activity.priority === "medium"
                              ? "bg-yellow-500"
                              : "bg-green-500"
                        }`}
                      ></div>
                      <div className="flex-1">
                        <p className="text-sm">{activity.content}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                        {activity.actionRequired && (
                          <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                            Take Action
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mentors" className="space-y-6">
            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search mentors by expertise, company, or location..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
              <Button>
                <UserPlus className="w-4 h-4 mr-2" />
                Find New Mentors
              </Button>
            </div>

            {/* AI Recommendations */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Brain className="w-5 h-5 text-purple-500 mr-2" />
                  AI-Recommended Mentors
                </CardTitle>
                <CardDescription>Based on your profile, interests, and career goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  {recommendedMentors.map((mentor) => (
                    <div
                      key={mentor.id}
                      className="flex items-start space-x-4 p-6 border rounded-xl hover:shadow-lg transition-all duration-300 bg-gradient-to-r from-white to-blue-50 dark:from-gray-800 dark:to-blue-900/20"
                    >
                      <Avatar className="w-20 h-20 ring-2 ring-blue-200">
                        <AvatarImage src={mentor.image || "/placeholder.svg"} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg">
                          {mentor.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <h3 className="font-bold text-xl">{mentor.name}</h3>
                              <Badge
                                className={`${mentor.availability === "Available" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
                              >
                                {mentor.availability}
                              </Badge>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 font-medium">
                              {mentor.title} at {mentor.company}
                            </p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                              <span className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {mentor.location}
                              </span>
                              <span className="flex items-center">
                                <GraduationCap className="w-4 h-4 mr-1" />
                                {mentor.college} ({mentor.graduationYear})
                              </span>
                              <span className="flex items-center">
                                <Star className="w-4 h-4 mr-1 text-yellow-500" />
                                {mentor.rating}
                              </span>
                              <span className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                {mentor.responseTime}
                              </span>
                            </div>

                            <p className="text-sm text-gray-600 dark:text-gray-400 mt-3 leading-relaxed">
                              {mentor.bio}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-3">
                              {mentor.expertise.map((skill) => (
                                <Badge
                                  key={skill}
                                  variant="secondary"
                                  className="text-xs bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200"
                                >
                                  {skill}
                                </Badge>
                              ))}
                            </div>

                            <div className="grid grid-cols-3 gap-4 mt-4 text-center">
                              <div className="bg-white dark:bg-gray-700 p-2 rounded-lg">
                                <div className="text-lg font-bold text-blue-600">{mentor.menteeCount}</div>
                                <div className="text-xs text-gray-500">Mentees</div>
                              </div>
                              <div className="bg-white dark:bg-gray-700 p-2 rounded-lg">
                                <div className="text-lg font-bold text-green-600">{mentor.successRate}%</div>
                                <div className="text-xs text-gray-500">Success Rate</div>
                              </div>
                              <div className="bg-white dark:bg-gray-700 p-2 rounded-lg">
                                <div className="text-lg font-bold text-purple-600">{mentor.matchScore}%</div>
                                <div className="text-xs text-gray-500">Match</div>
                              </div>
                            </div>
                          </div>

                          <div className="text-right ml-6">
                            <div className="space-y-3">
                              <Button
                                size="sm"
                                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
                              >
                                <MessageCircle className="w-4 h-4 mr-2" />
                                Connect
                              </Button>
                              <Button size="sm" variant="outline" className="w-full bg-transparent">
                                <Eye className="w-4 h-4 mr-2" />
                                View Profile
                              </Button>
                              <Button size="sm" variant="outline" className="w-full bg-transparent">
                                <Calendar className="w-4 h-4 mr-2" />
                                Schedule
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="learning" className="space-y-6">
            {/* Learning Paths */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="w-5 h-5 mr-2 text-blue-500" />
                  Your Learning Paths
                </CardTitle>
                <CardDescription>Structured learning journeys tailored to your goals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-6">
                  {learningPaths.map((path) => (
                    <div
                      key={path.id}
                      className="p-6 border rounded-xl hover:shadow-lg transition-all duration-300 bg-gradient-to-r from-white to-purple-50 dark:from-gray-800 dark:to-purple-900/20"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h3 className="font-bold text-lg">{path.title}</h3>
                            <Badge
                              variant="outline"
                              className={`${
                                path.difficulty === "Beginner"
                                  ? "border-green-500 text-green-700"
                                  : path.difficulty === "Intermediate"
                                    ? "border-yellow-500 text-yellow-700"
                                    : "border-red-500 text-red-700"
                              }`}
                            >
                              {path.difficulty}
                            </Badge>
                          </div>
                          <p className="text-gray-600 dark:text-gray-400 mb-3">{path.description}</p>
                          <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {path.estimatedTime}
                            </span>
                            <span className="flex items-center">
                              <BookOpen className="w-4 h-4 mr-1" />
                              {path.completedModules}/{path.totalModules} modules
                            </span>
                            <span className="flex items-center">
                              <Users className="w-4 h-4 mr-1" />
                              Mentor: {path.mentor}
                            </span>
                          </div>
                          <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-sm">
                              <span>Progress</span>
                              <span>{path.progress}%</span>
                            </div>
                            <Progress value={path.progress} className="h-2" />
                          </div>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {path.skills.map((skill) => (
                              <Badge key={skill} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                          <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                            <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                              Next: {path.nextModule}
                            </p>
                          </div>
                        </div>
                        <div className="ml-6 space-y-2">
                          <Button size="sm" className="w-full">
                            <Play className="w-4 h-4 mr-2" />
                            Continue
                          </Button>
                          <Button size="sm" variant="outline" className="w-full bg-transparent">
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Skill Assessment */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Brain className="w-5 h-5 mr-2 text-purple-500" />
                    Skill Assessment
                  </CardTitle>
                  <CardDescription>Test your knowledge and track improvement</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <p className="font-medium">JavaScript Fundamentals</p>
                        <p className="text-sm text-gray-500">Last score: 85%</p>
                      </div>
                      <Button size="sm">Retake</Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <p className="font-medium">React Basics</p>
                        <p className="text-sm text-gray-500">Not attempted</p>
                      </div>
                      <Button size="sm" variant="outline">
                        Start
                      </Button>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <p className="font-medium">Node.js Concepts</p>
                        <p className="text-sm text-gray-500">Available soon</p>
                      </div>
                      <Button size="sm" disabled>
                        Coming Soon
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Award className="w-5 h-5 mr-2 text-yellow-500" />
                    Certifications
                  </CardTitle>
                  <CardDescription>Earn certificates to showcase your skills</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {achievements
                      .filter((a) => a.type === "certification")
                      .map((cert) => (
                        <div
                          key={cert.id}
                          className="flex items-center space-x-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-lg"
                        >
                          <div className="text-2xl">{cert.badge}</div>
                          <div className="flex-1">
                            <p className="font-medium">{cert.title}</p>
                            <p className="text-sm text-gray-500">{cert.date}</p>
                          </div>
                          <Button size="sm" variant="outline">
                            <Download className="w-4 h-4 mr-2" />
                            Download
                          </Button>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Your Projects</h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Collaborate with mentors and peers on real-world projects
                </p>
              </div>
              <Button>
                <PlusCircle className="w-4 h-4 mr-2" />
                New Project
              </Button>
            </div>

            <div className="grid gap-6">
              {activeProjects.map((project) => (
                <Card key={project.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          <Code className="w-5 h-5 mr-2 text-blue-500" />
                          {project.title}
                        </CardTitle>
                        <CardDescription className="mt-2">{project.description}</CardDescription>
                      </div>
                      <Badge
                        className={`${
                          project.status === "In Progress"
                            ? "bg-blue-100 text-blue-800"
                            : project.status === "Planning"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-green-100 text-green-800"
                        }`}
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} />
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Collaborators</p>
                          <div className="space-y-1">
                            {project.collaborators.map((collaborator, index) => (
                              <p key={index} className="text-sm text-gray-600 dark:text-gray-400">
                                {collaborator}
                              </p>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Technologies</p>
                          <div className="flex flex-wrap gap-1">
                            {project.technologies.map((tech) => (
                              <Badge key={tech} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <span>Deadline: {project.deadline}</span>
                        <span>Updated: {project.lastUpdate}</span>
                      </div>

                      <div className="bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg">
                        <p className="text-sm font-medium text-blue-800 dark:text-blue-200">
                          Next Milestone: {project.nextMilestone}
                        </p>
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Continue Work
                        </Button>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Team Chat
                        </Button>
                        <Button size="sm" variant="outline">
                          <Share className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="career" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Career Development Tools */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Briefcase className="w-5 h-5 mr-2 text-green-500" />
                      Career Development Tools
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="p-4 border rounded-lg hover:shadow-md transition-all cursor-pointer">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                            <FileText className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Resume Builder</h3>
                            <p className="text-sm text-gray-500">Create ATS-friendly resumes</p>
                          </div>
                        </div>
                        <Button size="sm" className="w-full">
                          Build Resume
                        </Button>
                      </div>

                      <div className="p-4 border rounded-lg hover:shadow-md transition-all cursor-pointer">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                            <Video className="w-5 h-5 text-purple-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Interview Prep</h3>
                            <p className="text-sm text-gray-500">Practice with AI mock interviews</p>
                          </div>
                        </div>
                        <Button size="sm" className="w-full">
                          Start Practice
                        </Button>
                      </div>

                      <div className="p-4 border rounded-lg hover:shadow-md transition-all cursor-pointer">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                            <Target className="w-5 h-5 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Career Assessment</h3>
                            <p className="text-sm text-gray-500">Discover your ideal career path</p>
                          </div>
                        </div>
                        <Button size="sm" className="w-full">
                          Take Assessment
                        </Button>
                      </div>

                      <div className="p-4 border rounded-lg hover:shadow-md transition-all cursor-pointer">
                        <div className="flex items-center space-x-3 mb-3">
                          <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center">
                            <Users className="w-5 h-5 text-orange-600" />
                          </div>
                          <div>
                            <h3 className="font-semibold">Networking Guide</h3>
                            <p className="text-sm text-gray-500">Build professional connections</p>
                          </div>
                        </div>
                        <Button size="sm" className="w-full">
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Job Opportunities */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Briefcase className="w-5 h-5 mr-2 text-blue-500" />
                      Recommended Job Opportunities
                    </CardTitle>
                    <CardDescription>Based on your skills and learning progress</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 border rounded-lg hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">Frontend Developer Intern</h3>
                            <p className="text-sm text-gray-600">TechCorp Solutions • Remote</p>
                            <p className="text-sm text-green-600 font-medium">₹25,000 - ₹35,000/month</p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">95% Match</Badge>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="outline" className="text-xs">
                            React
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            JavaScript
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            CSS
                          </Badge>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm">Apply Now</Button>
                          <Button size="sm" variant="outline">
                            Save
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 border rounded-lg hover:shadow-md transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-semibold">Junior Full Stack Developer</h3>
                            <p className="text-sm text-gray-600">StartupXYZ • Bangalore</p>
                            <p className="text-sm text-green-600 font-medium">₹40,000 - ₹60,000/month</p>
                          </div>
                          <Badge className="bg-blue-100 text-blue-800">88% Match</Badge>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge variant="outline" className="text-xs">
                            Node.js
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            React
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            MongoDB
                          </Badge>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm">Apply Now</Button>
                          <Button size="sm" variant="outline">
                            Save
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                {/* Career Progress */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Career Progress</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-600 mb-2">Level 3</div>
                      <p className="text-sm text-gray-500">Intermediate Developer</p>
                      <Progress value={68} className="mt-3" />
                      <p className="text-xs text-gray-500 mt-1">68% to Level 4</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Technical Skills</span>
                        <span className="text-green-600">Strong</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Communication</span>
                        <span className="text-yellow-600">Good</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Leadership</span>
                        <span className="text-orange-600">Developing</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Application Status */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Application Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <div>
                        <p className="text-sm font-medium">TechCorp Intern</p>
                        <p className="text-xs text-gray-500">Applied 2 days ago</p>
                      </div>
                      <Badge className="bg-blue-100 text-blue-800">Under Review</Badge>
                    </div>
                    <div className="flex items-center justify-between p-2 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <div>
                        <p className="text-sm font-medium">WebDev Solutions</p>
                        <p className="text-xs text-gray-500">Applied 1 week ago</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Interview Scheduled</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Enhanced Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Events & Workshops</h2>
                <p className="text-gray-600 dark:text-gray-400">Join workshops, seminars, and networking events</p>
              </div>
              <Button>
                <Calendar className="w-4 h-4 mr-2" />
                Create Event
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {upcomingEvents.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-start space-x-4 p-6 border rounded-xl hover:shadow-lg transition-all duration-300 bg-gradient-to-r from-white to-blue-50 dark:from-gray-800 dark:to-blue-900/20"
                    >
                      <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white">
                        <Calendar className="w-8 h-8" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="font-bold text-lg">{event.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{event.description}</p>
                          </div>
                          <Badge
                            className={`${event.isRegistered ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}`}
                          >
                            {event.isRegistered ? "Registered" : "Available"}
                          </Badge>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-4">
                          <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                              <CalendarIcon className="w-4 h-4 mr-2" />
                              {event.date} at {event.time}
                            </div>
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                              <Clock className="w-4 h-4 mr-2" />
                              Duration: {event.duration}
                            </div>
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                              <MapPin className="w-4 h-4 mr-2" />
                              {event.type} {event.location && `• ${event.location}`}
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                              <Users className="w-4 h-4 mr-2" />
                              {event.attendees}/{event.maxAttendees} attendees
                            </div>
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                              <GraduationCap className="w-4 h-4 mr-2" />
                              Hosted by {event.mentor}
                            </div>
                            <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                              <Target className="w-4 h-4 mr-2" />
                              Level: {event.level}
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {event.topics.map((topic) => (
                            <Badge key={topic} variant="outline" className="text-xs">
                              {topic}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex space-x-2">
                          {event.isRegistered ? (
                            <>
                              <Button size="sm" className="bg-green-600 hover:bg-green-700">
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Registered
                              </Button>
                              <Button size="sm" variant="outline">
                                <Calendar className="w-4 h-4 mr-2" />
                                Add to Calendar
                              </Button>
                            </>
                          ) : (
                            <Button size="sm">
                              Register
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          )}
                          {event.recordingAvailable && (
                            <Button size="sm" variant="outline">
                              <Video className="w-4 h-4 mr-2" />
                              View Recording
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            {hasUnsavedChanges && (
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
                  <p className="text-sm text-yellow-800 dark:text-yellow-200">
                    You have unsaved changes. Don't forget to save your profile updates.
                  </p>
                </div>
              </div>
            )}

            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                {/* Personal Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <UserCheck className="w-5 h-5 mr-2" />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={profileData.firstName}
                          onChange={(e) => handleProfileChange("firstName", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={profileData.lastName}
                          onChange={(e) => handleProfileChange("lastName", e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => handleProfileChange("email", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => handleProfileChange("phone", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        placeholder="Tell us about yourself, your interests, and career goals..."
                        value={profileData.bio}
                        onChange={(e) => handleProfileChange("bio", e.target.value)}
                        rows={4}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Academic Information */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <GraduationCap className="w-5 h-5 mr-2" />
                      Academic Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="college">College/University</Label>
                        <Input
                          id="college"
                          value={profileData.college}
                          onChange={(e) => handleProfileChange("college", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="degree">Degree</Label>
                        <Input
                          id="degree"
                          value={profileData.degree}
                          onChange={(e) => handleProfileChange("degree", e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="year">Current Year</Label>
                        <Input
                          id="year"
                          value={profileData.year}
                          onChange={(e) => handleProfileChange("year", e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor="gpa">CGPA</Label>
                        <Input
                          id="gpa"
                          value={profileData.gpa}
                          onChange={(e) => handleProfileChange("gpa", e.target.value)}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="specialization">Specialization</Label>
                      <Input
                        id="specialization"
                        value={profileData.specialization}
                        onChange={(e) => handleProfileChange("specialization", e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Skills & Interests */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Lightbulb className="w-5 h-5 mr-2" />
                      Skills & Interests
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label>Technical Skills</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="cursor-pointer hover:bg-red-100 hover:text-red-800 transition-colors"
                            onClick={() => removeSkill(skill)}
                          >
                            {skill} ✕
                          </Badge>
                        ))}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            const newSkill = prompt("Enter a new skill:")
                            if (newSkill) addSkill(newSkill)
                          }}
                        >
                          <PlusCircle className="w-4 h-4 mr-2" />
                          Add Skill
                        </Button>
                      </div>
                    </div>
                    <div>
                      <Label>Career Interests</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {interests.map((interest) => (
                          <Badge
                            key={interest}
                            variant="outline"
                            className="cursor-pointer hover:bg-red-100 hover:text-red-800 transition-colors"
                            onClick={() => removeInterest(interest)}
                          >
                            {interest} ✕
                          </Badge>
                        ))}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            const newInterest = prompt("Enter a new interest:")
                            if (newInterest) addInterest(newInterest)
                          }}
                        >
                          <PlusCircle className="w-4 h-4 mr-2" />
                          Add Interest
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                {/* Profile Picture */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Profile Picture</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center space-y-4">
                    <Avatar className="w-24 h-24 mx-auto">
                      <AvatarImage src="/diverse-student-profiles.png" />
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-2xl">
                        {profileData.firstName[0]}
                        {profileData.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-2">
                      <Button size="sm" className="w-full">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload New
                      </Button>
                      <Button size="sm" variant="outline" className="w-full bg-transparent">
                        Remove
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Links */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Social Links</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <LinkedIn className="w-4 h-4 text-blue-600" />
                      <Input
                        placeholder="LinkedIn profile URL"
                        value={profileData.linkedinUrl}
                        onChange={(e) => handleProfileChange("linkedinUrl", e.target.value)}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Github className="w-4 h-4 text-gray-800 dark:text-gray-200" />
                      <Input
                        placeholder="GitHub profile URL"
                        value={profileData.githubUrl}
                        onChange={(e) => handleProfileChange("githubUrl", e.target.value)}
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <Globe className="w-4 h-4 text-green-600" />
                      <Input
                        placeholder="Personal website URL"
                        value={profileData.websiteUrl}
                        onChange={(e) => handleProfileChange("websiteUrl", e.target.value)}
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Privacy Settings */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center">
                      <Shield className="w-5 h-5 mr-2" />
                      Privacy Settings
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Profile Visibility</p>
                        <p className="text-sm text-gray-500">Make profile visible to mentors</p>
                      </div>
                      <Switch
                        checked={profileData.profileVisibility}
                        onCheckedChange={(checked) => handleProfileChange("profileVisibility", checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Contact Information</p>
                        <p className="text-sm text-gray-500">Show email and phone to connections</p>
                      </div>
                      <Switch
                        checked={profileData.contactVisibility}
                        onCheckedChange={(checked) => handleProfileChange("contactVisibility", checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Activity Status</p>
                        <p className="text-sm text-gray-500">Show when you're online</p>
                      </div>
                      <Switch
                        checked={profileData.activityStatus}
                        onCheckedChange={(checked) => handleProfileChange("activityStatus", checked)}
                      />
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-2">
                  <Button className="w-full" onClick={handleSaveProfile} disabled={isSaving || !hasUnsavedChanges}>
                    {isSaving ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Saving Changes...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 mr-2" />
                        Save Changes
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => {
                      // Reset to original values
                      setProfileData({
                        firstName: "Arjun",
                        lastName: "Sharma",
                        email: "arjun.sharma@student.edu",
                        phone: "+91 9876543210",
                        bio: "Computer Science student passionate about web development and machine learning. Looking to build innovative solutions and learn from industry experts.",
                        college: "Rajasthan Technical University",
                        degree: "B.Tech Computer Science",
                        year: "3rd Year",
                        gpa: "8.5",
                        specialization: "Software Engineering",
                        linkedinUrl: "",
                        githubUrl: "",
                        websiteUrl: "",
                        profileVisibility: true,
                        contactVisibility: true,
                        activityStatus: false,
                      })
                      setSkills(["JavaScript", "React", "Node.js", "Python", "Java", "SQL", "Git", "HTML/CSS"])
                      setInterests(["Web Development", "Machine Learning", "Mobile Apps", "Data Science"])
                      setHasUnsavedChanges(false)
                      toast({
                        title: "Changes Discarded",
                        description: "All unsaved changes have been reset.",
                      })
                    }}
                    disabled={isSaving}
                  >
                    Reset Changes
                  </Button>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
