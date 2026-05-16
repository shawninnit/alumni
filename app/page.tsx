"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  BookOpen,
  MessageCircle,
  Award,
  ArrowRight,
  GraduationCap,
  Building2,
  Target,
  Lightbulb,
  TrendingUp,
  Star,
  Quote,
  CheckCircle,
  Zap,
  Heart,
  Shield,
  Rocket,
  Brain,
  Network,
} from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  const [userType, setUserType] = useState<"student" | "alumni" | null>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const features = [
    {
      icon: Users,
      title: "Alumni Network",
      description: "Connect with thousands of alumni across various industries and domains",
      details:
        "Access a comprehensive database of 10,000+ verified alumni from top companies like TCS, Infosys, Google, Microsoft, and leading startups.",
    },
    {
      icon: MessageCircle,
      title: "Mentorship Program",
      description: "Get personalized guidance from experienced professionals in your field",
      details:
        "AI-powered matching system connects you with mentors based on career goals, interests, and industry preferences for meaningful relationships.",
    },
    {
      icon: BookOpen,
      title: "Knowledge Sharing",
      description: "Access resources, workshops, and learning materials from industry experts",
      details:
        "Comprehensive library with 500+ resources including technical tutorials, career guides, interview preparation, and industry insights.",
    },
    {
      icon: Award,
      title: "Career Opportunities",
      description: "Discover job openings, internships, and career advancement opportunities",
      details:
        "Exclusive job board with 200+ active positions from partner companies, internship programs, and freelance opportunities.",
    },
  ]

  const stats = [
    { number: "10,000+", label: "Alumni Members", description: "Verified professionals across industries" },
    { number: "2,500+", label: "Active Students", description: "Currently enrolled and engaged" },
    { number: "500+", label: "Mentorship Pairs", description: "Successful mentor-mentee relationships" },
    { number: "50+", label: "Partner Companies", description: "Leading organizations hiring our talent" },
  ]

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Software Engineer at Google",
      batch: "2019 Graduate",
      content:
        "The mentorship I received through AlumniConnect was instrumental in landing my dream job. The platform connected me with senior engineers who guided me through technical interviews and career decisions.",
      rating: 5,
    },
    {
      name: "Rahul Gupta",
      role: "Data Scientist at Microsoft",
      batch: "2020 Graduate",
      content:
        "As an alumni, I love giving back to the community. The platform makes it easy to connect with students and share my experiences. I've mentored 15+ students so far!",
      rating: 5,
    },
    {
      name: "Anjali Patel",
      role: "Product Manager at Flipkart",
      batch: "2018 Graduate",
      content:
        "The networking events and discussion forums helped me transition from engineering to product management. The alumni community is incredibly supportive and knowledgeable.",
      rating: 5,
    },
  ]

  const howItWorks = [
    {
      step: 1,
      title: "Create Your Profile",
      description: "Sign up and build a comprehensive profile highlighting your skills, interests, and career goals.",
      icon: Target,
    },
    {
      step: 2,
      title: "Get Matched",
      description:
        "Our AI-powered system matches you with relevant mentors, peers, or mentees based on your preferences.",
      icon: Brain,
    },
    {
      step: 3,
      title: "Connect & Grow",
      description:
        "Start meaningful conversations, attend events, and access resources to accelerate your career growth.",
      icon: Rocket,
    },
  ]

  const benefits = [
    {
      icon: Network,
      title: "Expand Your Network",
      description:
        "Connect with professionals across 50+ industries and build lasting relationships that advance your career.",
    },
    {
      icon: Lightbulb,
      title: "Gain Industry Insights",
      description: "Access exclusive content, market trends, and insider knowledge from experienced professionals.",
    },
    {
      icon: TrendingUp,
      title: "Accelerate Career Growth",
      description:
        "Get personalized guidance, skill development resources, and job opportunities tailored to your goals.",
    },
    {
      icon: Shield,
      title: "Verified Community",
      description: "Join a trusted platform with verified alumni and students from recognized technical institutions.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-blue-900">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm dark:bg-gray-900/80 sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-blue-600 rounded-lg transform hover:scale-110 transition-transform duration-300">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">AlumniConnect</h1>
                <p className="text-sm text-gray-600 dark:text-gray-300">Technical Education Department, Rajasthan</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/login">
                <Button variant="outline" className="hover:scale-105 transition-transform duration-200 bg-transparent">
                  Sign In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="hover:scale-105 transition-transform duration-200 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 relative overflow-hidden">
        <div
          className={`container mx-auto px-4 text-center transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <Badge className="mb-6 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200 hover:scale-105 transition-transform duration-300">
            <Building2 className="w-4 h-4 mr-2" />
            Government of Rajasthan Initiative
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 text-balance">
            Bridging the Gap Between
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
              {" "}
              Alumni & Students
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 max-w-4xl mx-auto text-pretty leading-relaxed">
            Empowering the next generation through meaningful connections. Our comprehensive platform fosters
            collaboration, mentorship, and knowledge sharing between accomplished alumni and ambitious students in
            technical education, creating a thriving ecosystem of growth and opportunity.
          </p>

          {/* User Type Selection */}
          <div className="flex flex-col lg:flex-row gap-8 justify-center items-center mb-16">
            <Card
              className={`cursor-pointer transition-all duration-500 hover:shadow-2xl hover:scale-105 transform ${
                userType === "student"
                  ? "ring-2 ring-blue-500 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20 scale-105"
                  : "hover:bg-gradient-to-br hover:from-blue-50 hover:to-green-50 dark:hover:from-blue-900/10 dark:hover:to-green-900/10"
              }`}
              onClick={() => setUserType("student")}
            >
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 dark:from-green-900/30 dark:to-green-800/30 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:rotate-12 transition-transform duration-300">
                  <BookOpen className="w-10 h-10 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-2xl mb-2">I'm a Student</CardTitle>
                <CardDescription className="text-base">
                  Looking for guidance, mentorship, and career opportunities to kickstart your professional journey
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Connect with 10,000+ alumni mentors
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Access exclusive job opportunities
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    Join skill development workshops
                  </div>
                </div>
                <Link href="/student/dashboard">
                  <Button className="w-full group" variant={userType === "student" ? "default" : "outline"}>
                    Student Portal
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all duration-500 hover:shadow-2xl hover:scale-105 transform ${
                userType === "alumni"
                  ? "ring-2 ring-blue-500 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 scale-105"
                  : "hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/10 dark:hover:to-purple-900/10"
              }`}
              onClick={() => setUserType("alumni")}
            >
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900/30 dark:to-purple-800/30 rounded-full flex items-center justify-center mx-auto mb-4 transform hover:rotate-12 transition-transform duration-300">
                  <Users className="w-10 h-10 text-purple-600 dark:text-purple-400" />
                </div>
                <CardTitle className="text-2xl mb-2">I'm an Alumni</CardTitle>
                <CardDescription className="text-base">
                  Ready to mentor, share knowledge, and give back to the community while expanding your network
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 mb-6">
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-purple-500 mr-2" />
                    Mentor ambitious students
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-purple-500 mr-2" />
                    Share job opportunities
                  </div>
                  <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-purple-500 mr-2" />
                    Build professional network
                  </div>
                </div>
                <Link href="/alumni/dashboard">
                  <Button className="w-full group" variant={userType === "alumni" ? "default" : "outline"}>
                    Alumni Portal
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Platform Impact</h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">Real numbers that showcase our growing community</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group hover:scale-110 transition-transform duration-300">
                <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 mb-2 group-hover:from-purple-600 group-hover:to-blue-600 transition-all duration-300">
                  {stat.number}
                </div>
                <div className="text-lg font-semibold text-gray-900 dark:text-white mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600 dark:text-gray-300">{stat.description}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">How It Works</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Getting started is simple. Follow these three steps to begin your journey of growth and connection.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    <step.icon className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm font-bold text-gray-900">
                    {step.step}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Comprehensive Platform Features</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Everything you need to build meaningful connections and accelerate your career growth in one integrated
              platform.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 hover:scale-105 border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
              >
                <CardHeader>
                  <div className="flex items-start space-x-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                      <feature.icon className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2 group-hover:text-blue-600 transition-colors duration-300">
                        {feature.title}
                      </CardTitle>
                      <CardDescription className="text-base mb-3">{feature.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{feature.details}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Why Choose AlumniConnect?</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Join a platform designed specifically for technical education professionals and students.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center group hover:scale-105 transition-transform duration-300">
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:rotate-12 transition-transform duration-300">
                  <benefit.icon className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Success Stories</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Hear from our community members about their transformative experiences on AlumniConnect.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="group hover:shadow-2xl transition-all duration-500 hover:scale-105 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm"
              >
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-blue-400 mb-4" />
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>
                  <div className="border-t pt-4">
                    <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">{testimonial.role}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.batch}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-800 dark:to-purple-800 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Transform Your Career?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of alumni and students already benefiting from meaningful connections, mentorship
            opportunities, and career growth through our comprehensive platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/register">
              <Button
                size="lg"
                variant="secondary"
                className="text-blue-600 hover:scale-105 transition-transform duration-300 group"
              >
                <Zap className="w-5 h-5 mr-2" />
                Create Account
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
            </Link>
            <Link href="/about">
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white hover:text-blue-600 bg-transparent hover:scale-105 transition-all duration-300"
              >
                <Heart className="w-5 h-5 mr-2" />
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="flex items-center justify-center w-8 h-8 bg-blue-600 rounded-lg">
                  <GraduationCap className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-bold">AlumniConnect</span>
              </div>
              <p className="text-gray-400">
                Connecting alumni and students for a brighter future in technical education.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Platform</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/alumni" className="hover:text-white">
                    Alumni Directory
                  </Link>
                </li>
                <li>
                  <Link href="/mentorship" className="hover:text-white">
                    Mentorship
                  </Link>
                </li>
                <li>
                  <Link href="/events" className="hover:text-white">
                    Events
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:text-white">
                    Resources
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <Link href="/help" className="hover:text-white">
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-white">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-white">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Government of Rajasthan</h3>
              <p className="text-gray-400 text-sm">
                Technical Education Department
                <br />
                An initiative to enhance alumni-student engagement
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>
              &copy; 2025 AlumniConnect - Technical Education Department, Government of Rajasthan. All rights reserved.
            </p>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <p className="text-sm">
                Developed by <span className="text-blue-400 font-medium">Dwip Sahajee</span>
              </p>
              <p className="text-sm mt-1">
                Email : <span className="text-blue-400 font-medium">sahajeedwip404@gmail.com</span>
              </p>
               <p className="text-sm mt-2">
                Contact: <span className="text-blue-400">8101924235</span>
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
