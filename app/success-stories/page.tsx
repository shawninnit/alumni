"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import {
  Search,
  Heart,
  Share2,
  BookOpen,
  Award,
  MapPin,
  Building2,
  GraduationCap,
  Bell,
  Settings,
  Plus,
  Filter,
  Star,
} from "lucide-react"
import Link from "next/link"

// Mock success stories data
const successStories = [
  {
    id: 1,
    title: "From Student to Google Software Engineer",
    author: "Rahul Sharma",
    mentorName: "Dr. Priya Sharma",
    college: "IIT Jodhpur",
    graduationYear: 2023,
    currentRole: "Software Engineer at Google",
    location: "Bangalore",
    story:
      "My journey from a confused final year student to landing my dream job at Google was made possible through the mentorship program. Dr. Priya guided me through technical interviews, helped me build projects, and gave me the confidence I needed.",
    image: "/success-story-1.jpg",
    likes: 234,
    shares: 45,
    category: "Career Success",
    tags: ["Google", "Software Engineering", "Mentorship"],
    publishedDate: "2024-12-15",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Building a Successful Startup: My Entrepreneurial Journey",
    author: "Anita Verma",
    mentorName: "Rajesh Kumar",
    college: "RTU Kota",
    graduationYear: 2022,
    currentRole: "Founder & CEO at TechStart",
    location: "Pune",
    story:
      "Starting my own company seemed impossible until I connected with Rajesh through AlumniConnect. His guidance on product strategy, fundraising, and leadership helped me build a team and secure our first round of funding.",
    image: "/success-story-2.jpg",
    likes: 189,
    shares: 67,
    category: "Entrepreneurship",
    tags: ["Startup", "Entrepreneurship", "Leadership"],
    publishedDate: "2024-12-10",
    readTime: "7 min read",
  },
  {
    id: 3,
    title: "Career Pivot: From Engineering to Product Management",
    author: "Arjun Patel",
    mentorName: "Sneha Gupta",
    college: "MNIT Jaipur",
    graduationYear: 2023,
    currentRole: "Product Manager at Microsoft",
    location: "Hyderabad",
    story:
      "I was working as a software engineer but felt drawn to product management. Through the alumni network, I found Sneha who helped me understand the role, build relevant skills, and eventually transition to my current position at Microsoft.",
    image: "/success-story-3.jpg",
    likes: 156,
    shares: 32,
    category: "Career Transition",
    tags: ["Product Management", "Career Change", "Microsoft"],
    publishedDate: "2024-12-05",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Overcoming Challenges: My Journey in Data Science",
    author: "Priya Singh",
    mentorName: "Dr. Amit Singh",
    college: "RTU Kota",
    graduationYear: 2024,
    currentRole: "Data Scientist at Flipkart",
    location: "Bangalore",
    story:
      "Coming from a non-CS background, breaking into data science seemed daunting. Dr. Amit's mentorship helped me build the right skills, work on meaningful projects, and eventually land my dream role at Flipkart.",
    image: "/success-story-4.jpg",
    likes: 201,
    shares: 28,
    category: "Skill Development",
    tags: ["Data Science", "Career Growth", "Flipkart"],
    publishedDate: "2024-11-28",
    readTime: "8 min read",
  },
]

const categories = [
  { name: "All Stories", count: 156 },
  { name: "Career Success", count: 45 },
  { name: "Entrepreneurship", count: 23 },
  { name: "Career Transition", count: 34 },
  { name: "Skill Development", count: 28 },
  { name: "Leadership", count: 26 },
]

const featuredMentors = [
  {
    name: "Dr. Priya Sharma",
    role: "Senior Software Engineer at Google",
    mentees: 24,
    successStories: 8,
    avatar: "/indian-woman-professional.png",
  },
  {
    name: "Rajesh Kumar",
    role: "Product Manager at Microsoft",
    mentees: 18,
    successStories: 6,
    avatar: "/indian-professional-man.png",
  },
  {
    name: "Dr. Amit Singh",
    role: "Data Science Lead at Amazon",
    mentees: 15,
    successStories: 5,
    avatar: "/indian-professional-mentor.png",
  },
]

export default function SuccessStoriesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Stories")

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
              <Badge className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                Success Stories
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Success Stories</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Inspiring journeys of students who achieved their dreams with alumni guidance
          </p>

          {/* Search and Actions */}
          <div className="max-w-2xl mx-auto flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                placeholder="Search success stories..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12"
              />
            </div>
            <Button className="h-12">
              <Plus className="w-5 h-5 mr-2" />
              Share Your Story
            </Button>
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
                  {categories.map((category) => (
                    <button
                      key={category.name}
                      onClick={() => setSelectedCategory(category.name)}
                      className={`w-full text-left p-2 rounded-lg transition-colors ${
                        selectedCategory === category.name
                          ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                          : "hover:bg-gray-100 dark:hover:bg-gray-800"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{category.name}</span>
                        <Badge variant="secondary" className="text-xs">
                          {category.count}
                        </Badge>
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="w-5 h-5 mr-2" />
                  Featured Mentors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {featuredMentors.map((mentor) => (
                    <div key={mentor.name} className="flex items-center space-x-3">
                      <Avatar className="w-10 h-10">
                        <AvatarImage src={mentor.avatar || "/placeholder.svg"} />
                        <AvatarFallback>
                          {mentor.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{mentor.name}</p>
                        <p className="text-xs text-gray-500">{mentor.successStories} success stories</p>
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
                {selectedCategory === "All Stories" ? "All Success Stories" : selectedCategory}
              </h2>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
            </div>

            <div className="space-y-8">
              {successStories.map((story) => (
                <Card key={story.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="md:flex">
                      <div className="md:w-1/3">
                        <div className="h-64 md:h-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-l-lg flex items-center justify-center">
                          <div className="text-center p-6">
                            <Award className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                            <Badge
                              className={`${
                                story.category === "Career Success"
                                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                  : story.category === "Entrepreneurship"
                                    ? "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200"
                                    : story.category === "Career Transition"
                                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                                      : "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200"
                              }`}
                            >
                              {story.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="md:w-2/3 p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{story.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                              <span className="flex items-center">
                                <GraduationCap className="w-4 h-4 mr-1" />
                                {story.author}
                              </span>
                              <span className="flex items-center">
                                <Building2 className="w-4 h-4 mr-1" />
                                {story.currentRole}
                              </span>
                              <span className="flex items-center">
                                <MapPin className="w-4 h-4 mr-1" />
                                {story.location}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-500">{story.readTime}</p>
                            <p className="text-xs text-gray-400">{story.publishedDate}</p>
                          </div>
                        </div>

                        <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">{story.story}</p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {story.tags.map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-500">
                            <span>Mentored by {story.mentorName}</span>
                            <span>
                              {story.college} • Class of {story.graduationYear}
                            </span>
                          </div>
                          <div className="flex items-center space-x-4">
                            <Button variant="ghost" size="sm">
                              <Heart className="w-4 h-4 mr-1" />
                              {story.likes}
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Share2 className="w-4 h-4 mr-1" />
                              {story.shares}
                            </Button>
                            <Button size="sm">
                              <BookOpen className="w-4 h-4 mr-2" />
                              Read Full Story
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
