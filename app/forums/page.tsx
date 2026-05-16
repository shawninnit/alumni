"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  MessageCircle,
  Users,
  Clock,
  ThumbsUp,
  Pin,
  Plus,
  Filter,
  GraduationCap,
  Bell,
  Settings,
  ArrowRight,
  Eye,
  TrendingUp,
} from "lucide-react"
import Link from "next/link"

// Mock forum data
const forumCategories = [
  {
    id: 1,
    name: "Career Guidance",
    description: "Get advice on career paths, job search, and professional development",
    topics: 156,
    posts: 1240,
    lastActivity: "2 hours ago",
    color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    icon: "💼",
  },
  {
    id: 2,
    name: "Technical Discussions",
    description: "Share knowledge about programming, technologies, and technical challenges",
    topics: 234,
    posts: 2100,
    lastActivity: "30 minutes ago",
    color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    icon: "💻",
  },
  {
    id: 3,
    name: "Industry Insights",
    description: "Discuss trends, news, and developments in various industries",
    topics: 89,
    posts: 567,
    lastActivity: "1 hour ago",
    color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    icon: "📈",
  },
  {
    id: 4,
    name: "Student Life",
    description: "Share experiences, tips, and support for current students",
    topics: 178,
    posts: 890,
    lastActivity: "45 minutes ago",
    color: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
    icon: "🎓",
  },
]

const recentTopics = [
  {
    id: 1,
    title: "How to transition from engineering to product management?",
    author: "Arjun Patel",
    authorType: "Student",
    category: "Career Guidance",
    replies: 23,
    views: 456,
    lastReply: "2 hours ago",
    isPinned: false,
    isHot: true,
    avatar: "/indian-male-student.png",
  },
  {
    id: 2,
    title: "Best practices for React performance optimization",
    author: "Dr. Priya Sharma",
    authorType: "Alumni",
    category: "Technical Discussions",
    replies: 45,
    views: 1200,
    lastReply: "30 minutes ago",
    isPinned: true,
    isHot: false,
    avatar: "/indian-woman-professional.png",
  },
  {
    id: 3,
    title: "AI/ML job market trends in 2025",
    author: "Rajesh Kumar",
    authorType: "Alumni",
    category: "Industry Insights",
    replies: 67,
    views: 2300,
    lastReply: "1 hour ago",
    isPinned: false,
    isHot: true,
    avatar: "/indian-professional-man.png",
  },
  {
    id: 4,
    title: "Tips for managing final year project stress",
    author: "Sneha Gupta",
    authorType: "Student",
    category: "Student Life",
    replies: 34,
    views: 789,
    lastReply: "45 minutes ago",
    isPinned: false,
    isHot: false,
    avatar: "/indian-female-student.png",
  },
]

const trendingTopics = [
  { name: "Machine Learning", posts: 145 },
  { name: "Career Switch", posts: 89 },
  { name: "Remote Work", posts: 67 },
  { name: "Startup Culture", posts: 56 },
  { name: "Interview Prep", posts: 78 },
]

export default function ForumsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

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
              <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                Discussion Forums
              </Badge>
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Community Forums</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Connect, discuss, and learn from our vibrant alumni-student community
          </p>

          {/* Search and Actions */}
          <div className="max-w-2xl mx-auto flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search topics, posts, or users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
            <Button className="h-12">
              <Plus className="w-5 h-5 mr-2" />
              New Topic
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Trending Topics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {trendingTopics.map((topic) => (
                    <div key={topic.name} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{topic.name}</span>
                      <Badge variant="secondary" className="text-xs">
                        {topic.posts}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Forum Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Topics</span>
                    <span className="font-semibold">657</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Total Posts</span>
                    <span className="font-semibold">4,797</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Active Users</span>
                    <span className="font-semibold">1,234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Online Now</span>
                    <span className="font-semibold text-green-600">89</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="categories" className="space-y-6">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="categories">Categories</TabsTrigger>
                <TabsTrigger value="recent">Recent Topics</TabsTrigger>
              </TabsList>

              <TabsContent value="categories" className="space-y-6">
                <div className="grid gap-6">
                  {forumCategories.map((category) => (
                    <Card key={category.id} className="hover:shadow-lg transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4 flex-1">
                            <div className="text-3xl">{category.icon}</div>
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h3 className="text-xl font-semibold">{category.name}</h3>
                                <Badge className={category.color}>Active</Badge>
                              </div>
                              <p className="text-gray-600 dark:text-gray-400 mb-4">{category.description}</p>
                              <div className="flex items-center space-x-6 text-sm text-gray-500">
                                <span className="flex items-center">
                                  <MessageCircle className="w-4 h-4 mr-1" />
                                  {category.topics} topics
                                </span>
                                <span className="flex items-center">
                                  <Users className="w-4 h-4 mr-1" />
                                  {category.posts} posts
                                </span>
                                <span className="flex items-center">
                                  <Clock className="w-4 h-4 mr-1" />
                                  {category.lastActivity}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Button>
                            Browse
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="recent" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold">Recent Discussions</h2>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>

                <div className="space-y-4">
                  {recentTopics.map((topic) => (
                    <Card key={topic.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={topic.avatar || "/placeholder.svg"} />
                            <AvatarFallback>
                              {topic.author
                                .split(" ")
                                .map((n) => n[0])
                                .join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                {topic.isPinned && <Pin className="w-4 h-4 text-blue-600" />}
                                {topic.isHot && (
                                  <Badge className="bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-xs">
                                    Hot
                                  </Badge>
                                )}
                                <h3 className="text-lg font-semibold hover:text-blue-600 cursor-pointer">
                                  {topic.title}
                                </h3>
                              </div>
                            </div>
                            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                              <span>by {topic.author}</span>
                              <Badge variant="outline" className="text-xs">
                                {topic.authorType}
                              </Badge>
                              <span>in {topic.category}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-6 text-sm text-gray-500">
                                <span className="flex items-center">
                                  <MessageCircle className="w-4 h-4 mr-1" />
                                  {topic.replies} replies
                                </span>
                                <span className="flex items-center">
                                  <Eye className="w-4 h-4 mr-1" />
                                  {topic.views} views
                                </span>
                                <span className="flex items-center">
                                  <Clock className="w-4 h-4 mr-1" />
                                  {topic.lastReply}
                                </span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Button variant="ghost" size="sm">
                                  <ThumbsUp className="w-4 h-4 mr-1" />
                                  Like
                                </Button>
                                <Button variant="outline" size="sm">
                                  Reply
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
