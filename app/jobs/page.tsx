"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Search,
  MapPin,
  Clock,
  DollarSign,
  Building2,
  Users,
  BookOpen,
  Filter,
  Plus,
  ArrowRight,
  GraduationCap,
  Bell,
  Settings,
  Briefcase,
} from "lucide-react"
import Link from "next/link"

// Mock job data
const jobListings = [
  {
    id: 1,
    title: "Software Engineer",
    company: "TechCorp India",
    location: "Bangalore",
    type: "Full-time",
    experience: "0-2 years",
    salary: "₹6-12 LPA",
    postedBy: "Dr. Priya Sharma",
    postedDate: "2 days ago",
    applicants: 45,
    skills: ["React", "Node.js", "JavaScript", "MongoDB"],
    description: "Join our dynamic team as a Software Engineer and work on cutting-edge web applications.",
    logo: "/company-logos/techcorp.png",
  },
  {
    id: 2,
    title: "Product Manager",
    company: "InnovateTech",
    location: "Hyderabad",
    type: "Full-time",
    experience: "2-5 years",
    salary: "₹15-25 LPA",
    postedBy: "Rajesh Kumar",
    postedDate: "1 week ago",
    applicants: 23,
    skills: ["Product Strategy", "Analytics", "Agile", "Leadership"],
    description: "Lead product development and strategy for our flagship mobile application.",
    logo: "/company-logos/innovatetech.png",
  },
  {
    id: 3,
    title: "UX Designer",
    company: "DesignStudio",
    location: "Pune",
    type: "Full-time",
    experience: "1-3 years",
    salary: "₹8-15 LPA",
    postedBy: "Anita Verma",
    postedDate: "3 days ago",
    applicants: 67,
    skills: ["Figma", "User Research", "Prototyping", "Design Systems"],
    description: "Create intuitive and beautiful user experiences for our digital products.",
    logo: "/company-logos/designstudio.png",
  },
  {
    id: 4,
    title: "Data Scientist Intern",
    company: "DataTech Solutions",
    location: "Jaipur",
    type: "Internship",
    experience: "0-1 years",
    salary: "₹25,000/month",
    postedBy: "Dr. Amit Singh",
    postedDate: "5 days ago",
    applicants: 89,
    skills: ["Python", "Machine Learning", "SQL", "Statistics"],
    description: "Work with our data science team to build predictive models and analytics solutions.",
    logo: "/company-logos/datatech.png",
  },
]

const jobCategories = [
  { name: "Software Development", count: 45 },
  { name: "Product Management", count: 23 },
  { name: "Design", count: 34 },
  { name: "Data Science", count: 28 },
  { name: "Marketing", count: 19 },
  { name: "Sales", count: 15 },
]

export default function JobsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedLocation, setSelectedLocation] = useState("")
  const [selectedType, setSelectedType] = useState("")
  const [selectedExperience, setSelectedExperience] = useState("")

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
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">Job Board</Badge>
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
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Find Your Dream Job</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Discover opportunities posted by our alumni network
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Search jobs, companies, or skills..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12"
                />
              </div>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="w-full md:w-48 h-12">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="bangalore">Bangalore</SelectItem>
                  <SelectItem value="hyderabad">Hyderabad</SelectItem>
                  <SelectItem value="pune">Pune</SelectItem>
                  <SelectItem value="jaipur">Jaipur</SelectItem>
                  <SelectItem value="delhi">Delhi</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger className="w-full md:w-48 h-12">
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                </SelectContent>
              </Select>
              <Button className="h-12 px-8">
                <Search className="w-5 h-5 mr-2" />
                Search
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Plus className="w-5 h-5 mr-2" />
                  Post a Job
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Are you an alumni? Help students by posting job opportunities.
                </p>
                <Button className="w-full">Post Job</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Job Categories</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {jobCategories.map((category) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <span className="text-sm">{category.name}</span>
                      <Badge variant="secondary">{category.count}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Latest Job Openings</h2>
              <div className="flex items-center space-x-4">
                <span className="text-gray-600 dark:text-gray-400">{jobListings.length} jobs found</span>
                <Button variant="outline" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
              </div>
            </div>

            <div className="space-y-6">
              {jobListings.map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
                          <Building2 className="w-8 h-8 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">{job.title}</h3>
                              <p className="text-gray-600 dark:text-gray-400">{job.company}</p>
                            </div>
                            <Badge variant={job.type === "Internship" ? "secondary" : "default"} className="ml-4">
                              {job.type}
                            </Badge>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                            <span className="flex items-center">
                              <MapPin className="w-4 h-4 mr-1" />
                              {job.location}
                            </span>
                            <span className="flex items-center">
                              <Briefcase className="w-4 h-4 mr-1" />
                              {job.experience}
                            </span>
                            <span className="flex items-center">
                              <DollarSign className="w-4 h-4 mr-1" />
                              {job.salary}
                            </span>
                            <span className="flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {job.postedDate}
                            </span>
                          </div>

                          <p className="text-gray-700 dark:text-gray-300 mb-4">{job.description}</p>

                          <div className="flex flex-wrap gap-2 mb-4">
                            {job.skills.map((skill) => (
                              <Badge key={skill} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                              <span>Posted by {job.postedBy}</span>
                              <span className="flex items-center">
                                <Users className="w-4 h-4 mr-1" />
                                {job.applicants} applicants
                              </span>
                            </div>
                            <div className="flex space-x-3">
                              <Button variant="outline">
                                <BookOpen className="w-4 h-4 mr-2" />
                                Learn More
                              </Button>
                              <Button>
                                Apply Now
                                <ArrowRight className="w-4 h-4 ml-2" />
                              </Button>
                            </div>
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
