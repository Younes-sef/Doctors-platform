"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { getDoctorById } from "@/lib/doctors-api"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MapPin,
  ArrowLeft,
  Star,
  Users,
  Clock,
  Calendar,
  ThumbsUp,
  Globe,
  GraduationCap,
  Award,
  Heart,
  Book,
} from "lucide-react"
import BookAppointment from "@/components/BookAppointment"

// Updated type to match backend response
type Doctor = {
  id: string
  name: string
  specialties: { id: string; name: string }[]
  city: string
  price: number
  photo?: string
  rating: number
  experience: number
  bio: string
  patients?: number
  reviews?: number
  services?: string[]
  education?: string[]
}

const DoctorDetailPage = () => {
  const { id } = useParams()
  const router = useRouter()
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true)
        const data = await getDoctorById(id as string)
        const enhancedData = {
          ...data,
          patients: data.patients || 2000,
          reviews: data.reviews || 120,
          services: data.services || ["In-person visits", "Video consultations"],
          education: data.education || ["Medical Degree - Harvard Medical School"],
        }
        setDoctor(enhancedData)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchDoctor()
  }, [id])

  if (loading) return <LoadingState />
  if (error) return <ErrorState error={error} onRetry={() => router.back()} />
  if (!doctor) return <NotFoundState />

  return (
    <div className="min-h-screen bg-background dark:bg-background">
      <Header onBack={() => router.back()} />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Doctor Photo */}
          <div>
            <Card className="overflow-hidden shadow-lg dark:bg-card dark:border-emerald-900/20">
              <img
                src={doctor.photo || "/placeholder.svg"}
                alt={doctor.name}
                className="w-full h-full object-cover"
              />
            </Card>
          </div>

          {/* Doctor Info */}
          <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{doctor.name}</h1>
            <div className="flex flex-wrap gap-2">
              {doctor.specialties.map((spec) => (
                <Badge key={spec.id} variant="secondary">
                  {spec.name}
                </Badge>
              ))}
            </div>

            <div className="flex items-center mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-5 w-5 ${i < Math.floor(doctor.rating) ? "text-yellow-400" : "text-gray-300"}`}
                />
              ))}
              <span className="ml-2 text-sm text-gray-800 dark:text-white">{doctor.rating}</span>
              <span className="ml-1 text-sm text-gray-600 dark:text-muted-foreground">
                • {doctor.reviews}+ reviews
              </span>
            </div>

            <Info icon={<MapPin />} text={doctor.city} />
            <Info icon={<Clock />} text={`${doctor.experience}+ years experience`} />
            <Info icon={<Users />} text={`${doctor.patients}+ patients`} />

            <div className="flex flex-wrap gap-2">
              {doctor.services?.map((s, i) => (
                <Badge key={i} variant="outline" className="border-green-200 dark:border-emerald-700/30">
                  {s}
                </Badge>
              ))}
            </div>
          </div>

          {/* Booking Panel */}
          <BookAppointment doctor={doctor} />
        
        </div>

        {/* Tabs */}
        <Tabs defaultValue="about" className="mt-12">
          <TabsList className="grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="location">Location</TabsTrigger>
          </TabsList>

          <TabsContent value="about" className="mt-8">
            <Card className="dark:bg-card dark:border-emerald-900/20">
              <CardHeader>
                <h3 className="text-xl font-semibold">About {doctor.name}</h3>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 dark:text-muted-foreground">
                  {doctor.bio || `${doctor.name} is a highly skilled specialist with experience in multiple areas.`}
                </p>
              </CardContent>
            </Card>

            <Card className="dark:bg-card dark:border-emerald-900/20 mt-6">
              <CardHeader>
                <h3 className="text-xl font-semibold flex items-center">
                  <GraduationCap className="h-5 w-5 mr-2 text-green-600" />
                  Education & Training
                </h3>
              </CardHeader>
              <CardContent>
  <p className="text-gray-600 dark:text-muted-foreground">
    {doctor.education || "No education info provided."}
  </p>
</CardContent>

            </Card>
            <Card className="dark:bg-card dark:border-emerald-900/20 mt-6">
                <CardHeader>
                    <h3 className="text-xl font-semibold flex items-center">
                        <Award className="h-5 w-5 mr-2 text-green-600" />
                        Specialties
                    </h3>
                </CardHeader>
                <CardContent>
                    {doctor.specialties && doctor.specialties.length > 0 ? (
                        <div className="gap-6">
                            {doctor.specialties.map((spec) => (
                                <ul key={spec.id}  className='grid gap-2'>
                                    <li>{spec.name}</li>
                                </ul>
                               
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-600 dark:text-muted-foreground">No specialties info provided.</p>
                    )}
                </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <Card className="dark:bg-card dark:border-emerald-900/20">
              <CardContent className="py-8 text-center">
                <Star className="h-16 w-16 text-yellow-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Patient Reviews</h3>
                <p className="text-gray-600 dark:text-muted-foreground">
                  Reviews feature coming soon. This doctor has {doctor.reviews}+ positive reviews.
                </p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="location" className="mt-8">
            <Card className="dark:bg-card dark:border-emerald-900/20">
              <CardContent className="py-8 text-center">
                <MapPin className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Location & Directions</h3>
                <p className="text-gray-600 dark:text-muted-foreground">{doctor.city}</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

const Info = ({ icon, text }: { icon: React.ReactNode; text: string }) => (
  <div className="flex items-center text-gray-600 dark:text-muted-foreground">
    <div className="w-5 h-5 mr-2 text-green-600">{icon}</div>
    <span>{text}</span>
  </div>
)

const LoadingState = () => (
  <div className="min-h-screen flex items-center justify-center">
    <p>Loading doctor details...</p>
  </div>
)

const ErrorState = ({ error, onRetry }: { error: string; onRetry: () => void }) => (
  <div className="min-h-screen flex items-center justify-center">
    <Card className="max-w-md">
      <CardContent className="text-center py-8">
        <Heart className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Error</h3>
        <p className="mb-4">{error}</p>
        <Button onClick={onRetry}>Go Back</Button>
      </CardContent>
    </Card>
  </div>
)

const NotFoundState = () => (
  <div className="min-h-screen flex items-center justify-center">
    <p>Doctor not found.</p>
  </div>
)

const Header = ({ onBack }: { onBack: () => void }) => (
  <div className="bg-white dark:bg-card shadow-sm border-b dark:border-emerald-900/20">
    <div className="max-w-7xl mx-auto px-4 py-4">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={onBack} className="flex items-center">
          <ArrowLeft className="h-4 w-4 mr-2" /> Back to doctors
        </Button>
        <Button variant="ghost" size="icon">
          <Globe className="h-5 w-5" />
        </Button>
      </div>
    </div>
  </div>
)

export default DoctorDetailPage;