"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { creditBenefits, features, testimonials } from "@/lib/data"
import { ArrowRight, Stethoscope } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export default function Home() {
  const [showAuthDialog, setShowAuthDialog] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleGetStarted = () => {
    const token = localStorage.getItem("authToken")
    if (token || isLoggedIn) {
      window.location.href = "/onboarding"
    } else {
      setShowAuthDialog(true)
    }
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background  ">
      {/* Hero Section */}
      <section className="relative overflow-hidden  dark:bg-background  py-32">
        <div className="container  mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <Badge
                variant="outline"
                className="bg-emerald-200/60 border-emerald-300 text-emerald-800 dark:bg-emerald-900/30 dark:border-emerald-700/30 dark:text-emerald-400 px-4 py-2 text-sm font-medium"
              >
                Healthcare made simple
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 dark:text-white leading-tight">
                Connect with doctors <br />
                <span className="gradient-title">anytime, anywhere</span>
              </h1>
              <p className="text-gray-700 dark:text-muted-foreground text-lg md:text-xl max-w-md">
                Book appointments, consult via video, and manage your healthcare journey all in one secure platform.
              </p>
              <div className="flex  flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleGetStarted}
                  size="lg"
                  className="bg-emerald-500 text-gray-100 shadow-sm hover:bg-emerald-600 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-700"
                >
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button
                  onClick={() => {
                    const token = localStorage.getItem("authToken")
                    if (token || isLoggedIn) {
                      window.location.href = "/doctors"
                    } else {
                      setShowAuthDialog(true)
                    }
                  }}
                  variant="outline"
                  size="lg"
                  className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-700/30 dark:hover:bg-muted/80"
                >
                  Find Doctors
                </Button>
              </div>
            </div>
            <div className="relative h-[400px] lg:h-[500px] rounded-xl overflow-hidden">
              <Image
                src="/banner2.png"
                alt="Doctor consultation"
                fill
                priority
                className="object-cover md:pt-14 rounded-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-r dark:bg-muted/30">
        <div className="container  mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">How It Works</h2>
            <p className="text-gray-700 dark:text-muted-foreground text-lg max-w-2xl mx-auto">
              Our platform makes healthcare accessible with just a few clicks
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="bg-white shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 dark:bg-card dark:border-emerald-900/20 dark:hover:border-emerald-800/40"
              >
                <CardHeader className="pb-2">
                  <div className="bg-emerald-100 dark:bg-emerald-900/20 p-3 rounded-lg w-fit mb-4">{feature.icon}</div>
                  <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 " >
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge
              variant="outline"
              className="bg-emerald-200/60 border-emerald-300 text-emerald-800 dark:bg-emerald-900/30 dark:border-emerald-700/30 dark:text-emerald-400 px-4 py-1 text-sm font-medium mb-4"
            >
              Affordable Healthcare
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">Consultation Packages</h2>
            <p className="text-gray-700 dark:text-muted-foreground text-lg max-w-2xl mx-auto">
              Choose the perfect consultation package that fits your healthcare needs
            </p>
          </div>
          <div className="mx-auto">
            <Card className="mt-12 bg-white shadow-sm border border-gray-200 dark:bg-card dark:border-emerald-900/20">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white flex items-center">
                  <Stethoscope className="h-5 w-5 mr-2 text-emerald-600" />
                  How Our Credit System Works
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {creditBenefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <div className="mr-3 mt-1 bg-emerald-100 dark:bg-emerald-900/20 p-1 rounded-full">
                        <svg
                          className="h-4 w-4 text-emerald-600 dark:text-emerald-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                      </div>
                      <p
                        className="text-gray-600 dark:text-muted-foreground"
                        dangerouslySetInnerHTML={{ __html: benefit }}
                      />
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 dark:bg-muted/30 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge
              variant="outline"
              className="bg-emerald-200/60 border-emerald-300 text-emerald-800 dark:bg-emerald-900/30 dark:border-emerald-700/30 dark:text-emerald-400 px-4 py-1 text-sm font-medium mb-4"
            >
              Success Stories
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">What Our Users Say</h2>
            <p className="text-gray-700 dark:text-muted-foreground text-lg max-w-2xl mx-auto">
              Hear from patients and doctors who use our platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="bg-white shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200 dark:bg-card dark:border-emerald-900/20"
              >
                <CardContent className="pt-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/20 flex items-center justify-center mr-4">
                      <span className="text-emerald-600 dark:text-emerald-400 font-bold">{testimonial.initials}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 dark:text-white">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-muted-foreground">&quot;{testimonial.quote}&quot;</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-white shadow-sm border border-gray-200 dark:bg-card dark:border-emerald-900/20">
            <CardContent className="p-8 md:p-12 lg:p-16 relative overflow-hidden">
              <div className="max-w-2xl relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-6">
                  Ready to take control of your healthcare?
                </h2>
                <p className="text-lg text-gray-700 dark:text-muted-foreground mb-8">
                  Join thousands of users who have simplified their healthcare journey with our platform. Get started
                  today and experience healthcare the way it should be.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    size="lg"
                    className="bg-emerald-500 text-gray-100 shadow-sm hover:bg-emerald-600 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-700"
                  >
                    <Link href="/register">Sign Up Now</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="border-emerald-300 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:border-emerald-700/30 dark:hover:bg-muted/80"
                  >
                    <Link href="#pricing">View Pricing</Link>
                  </Button>
                </div>
              </div>

              <div className="absolute right-0 top-0 w-[300px] h-[300px] bg-emerald-800/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
              <div className="absolute left-0 bottom-0 w-[200px] h-[200px] bg-emerald-700/10 rounded-full blur-3xl -ml-10 -mb-10"></div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Authentication Dialog */}
      <Dialog open={showAuthDialog} onOpenChange={setShowAuthDialog}>
        <DialogContent className="sm:max-w-md bg-white shadow-sm border border-gray-200 dark:bg-card dark:border-emerald-900/20">
          <DialogHeader>
            <DialogTitle className="text-gray-800 dark:text-white text-center">Authentication Required</DialogTitle>
            <DialogDescription className="text-gray-700 dark:text-muted-foreground text-center">
              You must login or register to access this feature.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 mt-4">
            <Button
              className="bg-emerald-500 text-gray-100 shadow-sm hover:bg-emerald-600 dark:bg-emerald-600 dark:text-white dark:hover:bg-emerald-700 w-full"
              onClick={() => {
                setShowAuthDialog(false)
                window.location.href = "/register" // Change this if login & register are split
              }}
            >
              Register / Login
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
