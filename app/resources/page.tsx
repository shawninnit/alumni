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
  BookOpen,
  Video,
  FileText,
  Download,
  Eye,
  Star,
  Clock,
  Users,
  Filter,
  Plus,
  GraduationCap,
  Bell,
  Settings,
  Code,
  Lightbulb,
} from "lucide-react"
import Link from "next/link"

// Mock resources data
const resources = [
  {
    id: 1,
    title: "Complete Guide to System Design Interviews",
    type: "PDF",
    category: "Interview Preparation",
    author: "Dr. Priya Sharma",
    authorRole: "Senior Software Engineer at Google",
    description:
      "Comprehensive guide covering all aspects of system design interviews with real examples and practice problems.",
    downloads: 1234,
    views: 5678,
    rating: 4.8,
    uploadDate: "2024-12-01",
    size: "2.5 MB",
    tags: ["System Design", "Interviews", "Software Engineering"],
    thumbnail: "/resource-thumbnails/system-design.png",
    isPremium: false,
  },
  {
    id: 2,
    title: "React Performance Optimization Masterclass",
    type: "Video",
    category: "Web Development",
    author: "Rajesh Kumar",
    authorRole: "Product Manager at Microsoft",
    description: "Learn advanced React optimization techniques to build lightning-fast web applications.",
    downloads: 892,
    views: 3456,
    rating: 4.9,
    uploadDate: "2024-11-28",
    duration: "2h 45m",
    tags: ["React", "Performance", "JavaScript"],
    thumbnail: "/resource-thumbnails/react-optimization.png",
    isPremium: true,
  },
  {
    id: 3,
    title: "Machine Learning Project Templates",
    type: "Code",
    category: "Data Science",
    author: "Dr. Amit Singh",
    authorRole: "Data Science Lead at Amazon",
    description: "Ready-to-use ML project templates with best practices and industry standards.",
    downloads: 2156,
    views: 8901,
    rating: 4.7,
    uploadDate: "2024-12-05",
    size: "15.2 MB",
    tags: ["Machine Learning", "Python", "Templates"],
    thumbnail: "/resource-thumbnails/ml-templates.png",
    isPremium: false,
  },
  {
    id: 4,
    title: "Startup Funding Pitch Deck Template",
    type: "Template",
    category: "Entrepreneurship",
    author: "Anita Verma",
    authorRole: "Founder & CEO at TechStart",
    description: "Professional pitch deck template that helped raise $2M in seed funding.",
    downloads: 567,
    views: 2345,
    rating: 4.6,
    uploadDate: "2024-11-20",
    size: "8.7 MB",
    tags: ["Startup", "Funding", "Pitch Deck"],
    thumbnail: "/resource-thumbnails/pitch-deck.png",
    isPremium: true,
  },
]

const categories = [
  { name: "All Resources", count: 234, icon: BookOpen },
  { name: "Interview Preparation", count: 45, icon: Users },
  { name: "Web Development", count: 67, icon: Code },
  { name: "Data Science", count: 38, icon: Lightbulb },
  { name: "Entrepreneurship", count: 29, icon: Star },
  { name: "Career Guidance", count: 55, icon: GraduationCap },
]

const topContributors = [
  {
    name: "Dr. Priya Sharma",
    role: "Senior Software Engineer at Google",
    contributions: 23,
    downloads: 15678,
    avatar: "/indian-woman-professional.png",
  },
  {
    name: "Rajesh Kumar",
    role: "Product Manager at Microsoft",
    contributions: 18,
    downloads: 12456,
    avatar: "/indian-professional-man.png",
  },
  {
    name: "Dr. Amit Singh",
    role: "Data Science Lead at Amazon",
    contributions: 15,
    downloads: 9876,
    avatar: "/indian-professional-mentor.png",
  },
]

export default function ResourcesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Resources")
  const [selectedType, setSelectedType] = useState("all")

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "PDF":
        return FileText
      case "Video":
        return Video
      case "Code":
        return Code
      case "Template":
        return FileText
      default:
        return BookOpen
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "PDF":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
      case "Video":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
      case "Code":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
      case "Template":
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
              <Badge className="bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200">
                Resource Library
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Resource Library</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Access curated learning materials, templates, and guides from industry experts
          </p>

          {/* Search and Actions */}
          <div className="max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search resources, topics, or authors..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <Button className="h-12">
                <Plus className="w-5 h-5 mr-2" />
                Upload Resource
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {categories.map((category) => {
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
                <CardTitle>Top Contributors</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topContributors.map((contributor) => (
                    <div key={contributor.name} className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={contributor.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {contributor.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{contributor.name}</p>
                        <p className="text-xs text-gray-500">
                          {contributor.contributions} resources • {contributor.downloads} downloads
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="grid" className="space-y-6">
              <div className="flex items-center justify-between">
                <TabsList>
                  <TabsTrigger value="grid">Grid View</TabsTrigger>
                  <TabsTrigger value="list">List View</TabsTrigger>
                </TabsList>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-600 dark:text-gray-400">{resources.length} resources found</span>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filter
                  </Button>
                </div>
              </div>

              <TabsContent value="grid" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {resources.map((resource) => {
                    const TypeIcon = getTypeIcon(resource.type)
                    return (
                      <Card key={resource.id} className="hover:shadow-lg transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                                <TypeIcon className="w-5 h-5" />
                              </div>
                              <div>
                                <Badge className={getTypeColor(resource.type)}>{resource.type}</Badge>
                                {resource.isPremium && (
                                  <Badge className="ml-2 bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                                    Premium
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span className="text-sm font-medium">{resource.rating}</span>
                            </div>
                          </div>

                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{resource.title}</h3>

                          <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                            {resource.description}
                          </p>

                          <div className="flex items-center space-x-4 text-xs text-gray-500 mb-4">
                            <span className="flex items-center">
                              <Eye className="w-3 h-3 mr-1" />
                              {resource.views}
                            </span>
                            <span className="flex items-center">
                              <Download className="w-3 h-3 mr-1" />
                              {resource.downloads}
                            </span>
                            <span className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {resource.uploadDate}
                            </span>
                          </div>

                          <div className="flex flex-wrap gap-1 mb-4">
                            {resource.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                              <Avatar className="w-6 h-6">
                                <AvatarFallback className="text-xs">
                                  {resource.author
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-xs text-gray-600 dark:text-gray-400">{resource.author}</span>
                            </div>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4 mr-1" />
                                Preview
                              </Button>
                              <Button size="sm">
                                <Download className="w-4 h-4 mr-1" />
                                {resource.isPremium ? "Get Premium" : "Download"}
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </TabsContent>

              <TabsContent value="list" className="space-y-4">
                {resources.map((resource) => {
                  const TypeIcon = getTypeIcon(resource.type)
                  return (
                    <Card key={resource.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-6">
                        <div className="flex items-center space-x-4">
                          <div className={`p-3 rounded-lg ${getTypeColor(resource.type)}`}>
                            <TypeIcon className="w-6 h-6" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                                  {resource.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">{resource.description}</p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Badge className={getTypeColor(resource.type)}>{resource.type}</Badge>
                                {resource.isPremium && (
                                  <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                                    Premium
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-6 text-sm text-gray-500">
                                <span>by {resource.author}</span>
                                <span className="flex items-center">
                                  <Star className="w-4 h-4 mr-1 text-yellow-500 fill-current" />
                                  {resource.rating}
                                </span>
                                <span className="flex items-center">
                                  <Download className="w-4 h-4 mr-1" />
                                  {resource.downloads}
                                </span>
                                <span className="flex items-center">
                                  <Eye className="w-4 h-4 mr-1" />
                                  {resource.views}
                                </span>
                              </div>
                              <div className="flex space-x-2">
                                <Button size="sm" variant="outline">
                                  Preview
                                </Button>
                                <Button size="sm">{resource.isPremium ? "Get Premium" : "Download"}</Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
