"use client"

import { useState, useEffect } from "react"
import { Search, Filter, MapPin, User, Stethoscope } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { getDoctors } from "@/lib/doctors-api"
import Link from "next/link"

type Doctor = {
  id: string
  name: string
  specialties: { id: string; name: string }[]
  city: string
  price: number
  photo?: string
  rating?: number
}

const DashboardPage = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialty, setSelectedSpecialty] = useState("all")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDoctors = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await getDoctors()
      setDoctors(data)
      setFilteredDoctors(data)
    } catch (err) {
      console.error("Error fetching doctors:", err)
      setError("Failed to load doctors. Please try again later.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDoctors()
  }, [])

  useEffect(() => {
    let filtered = doctors

    if (searchTerm) {
      filtered = filtered.filter(
        (doctor) =>
          doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doctor.city.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    if (selectedSpecialty !== "all") {
      filtered = filtered.filter((doctor) =>
        doctor.specialties.some((spec) => spec.name === selectedSpecialty)
      )
    }

    setFilteredDoctors(filtered)
  }, [searchTerm, selectedSpecialty, doctors])

  const specialties = [
    ...new Set(
      doctors.flatMap((doctor) =>
        doctor.specialties.map((spec) => spec.name)
      )
    ),
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-background dark:bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-muted-foreground">
            Loading doctors...
          </p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background dark:bg-background flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="text-center py-8">
            <div className="text-red-500 mb-4">
              <User className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
              Error Loading Doctors
            </h3>
            <p className="text-gray-600 dark:text-muted-foreground mb-4">
              {error}
            </p>
            <Button
              onClick={fetchDoctors}
              className="bg-green-600 hover:bg-green-700"
            >
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      {/* Header */}
      <div className="bg-muted/30 dark:bg-muted/30 py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex mt-18 items-center justify-center mb-6">
            <Stethoscope className="h-12 w-12 mr-4 text-emerald-600" />
            <h1 className="text-5xl text-gray-800 dark:text-white font-bold">
              Find Your Doctor
            </h1>
          </div>
          <p className="text-xl mb-8 text-gray-700 dark:text-gray-400">
            Discover qualified healthcare professionals in your area
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <span className="bg-emerald-200/60 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 px-4 py-2 rounded-full">
              🩺 Expert Care
            </span>
            <span className="bg-emerald-200/60 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 px-4 py-2 rounded-full">
              ⭐ Top Rated
            </span>
            <span className="bg-emerald-200/60 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 px-4 py-2 rounded-full">
              📍 Local Doctors
            </span>
            <span className="bg-emerald-200/60 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 px-4 py-2 rounded-full">
              💰 Affordable Prices
            </span>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 -mt-8 relative z-10">
        <Card className="shadow-lg dark:bg-card dark:border-emerald-900/20">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <Input
                  placeholder="Search by doctor name or city..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 h-12 dark:bg-input dark:text-foreground"
                />
              </div>
              <div className="md:w-64 mt-1">
                <Select
                  value={selectedSpecialty}
                  onValueChange={setSelectedSpecialty}
                >
                  <SelectTrigger className="h-12 dark:bg-input dark:text-foreground">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter by specialty" />
                  </SelectTrigger>
                  <SelectContent className="dark:bg-popover dark:text-popover-foreground">
                    <SelectItem value="all">All Specialties</SelectItem>
                    {specialties.map((specialty) => (
                      <SelectItem key={specialty} value={specialty}>
                        {specialty}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Doctor Cards */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">
            Available Doctors ({filteredDoctors.length})
          </h2>
        </div>

        {filteredDoctors.length === 0 ? (
          <Card className="text-center py-12 dark:bg-card dark:border-emerald-900/20">
            <CardContent>
              <User className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 dark:text-muted-foreground mb-2">
                No doctors found
              </h3>
              <p className="text-gray-500 dark:text-muted-foreground">
                Try adjusting your search criteria
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDoctors.map((doctor) => (
              <Card
                key={doctor.id}
                className="hover:shadow-lg transition-shadow duration-300 overflow-hidden dark:bg-card dark:border-emerald-900/20 dark:hover:border-emerald-800/40"
              >
                <CardHeader className="p-0">
                  <div className="relative">
                    <img
                      src={doctor.photo || "/placeholder.svg"}
                      alt={doctor.name}
                      className="w-full h-48 object-cover"
                    />
                    <Badge className="absolute top-3 right-3 bg-green-500">
                      ⭐ {doctor.rating ?? "N/A"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-2">
                    {doctor.name}
                  </h3>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {doctor.specialties.map((spec) => (
                      <Badge key={spec.id} variant="secondary">
                        {spec.name}
                      </Badge>
                    ))}
                  </div>
                  <div className="space-y-2 text-sm text-gray-600 dark:text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2 text-green-500" />
                      {doctor.city}
                    </div>
                    <div className="flex mt-8 justify-between">
                      <div className="mt-3">${doctor.price} per consultation</div>
                      <Link href={`/dashboard/${doctor.id}`}>
                        <Button className="bg-green-600 font-bold hover:bg-green-700">
                          See More Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardPage
