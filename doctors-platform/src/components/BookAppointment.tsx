"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CalendarIcon, ThumbsUp, ChevronDown } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import Link from "next/link"

type Props = {
  doctor: {
    id: string | number // Add doctor ID
    price: number
    name: string
    // Add more if needed (services, etc.)
  }
}

const BookAppointment = ({ doctor }: Props) => {
  const router = useRouter()
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [currency, setCurrency] = useState("USD")

  // Step 2 form data
  const [patientInfo, setPatientInfo] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
  })

  const handleBookAppointment = () => {
    setShowBookingForm(true)
    setCurrentStep(1)
  }

  const handleCancel = () => {
    setShowBookingForm(false)
    setCurrentStep(1)
    setSelectedDate(undefined)
    setPatientInfo({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      country: "",
    })
  }

  const handleNextToStep2 = () => {
    if (selectedDate) {
      setCurrentStep(2)
    }
  }

  const handleBackToStep1 = () => {
    setCurrentStep(1)
  }

  const handleProceedToPayment = () => {
    // Store booking data in sessionStorage or pass via URL params
    const bookingData = {
      doctorId: doctor.id,
      selectedDate: selectedDate?.toISOString(),
      currency,
      patientInfo,
    }

    // Store in sessionStorage for the payment page to access
    sessionStorage.setItem("bookingData", JSON.stringify(bookingData))

    // Navigate to payment page with doctor ID
    router.push(`/payment/${doctor.id}`)
  }

  const updatePatientInfo = (field: string, value: string) => {
    setPatientInfo((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const isStep2Valid = () => {
    return (
      patientInfo.firstName.trim() !== "" &&
      patientInfo.lastName.trim() !== "" &&
      patientInfo.email.trim() !== "" &&
      patientInfo.phone.trim() !== "" &&
      patientInfo.country !== ""
    )
  }

  if (showBookingForm) {
    return (
      <Card className="sticky top-8 shadow-lg dark:bg-card dark:border-emerald-900/20">
        <CardHeader>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Book an Appointment</h3>
        </CardHeader>
        <CardContent className="space-y-6">
          {currentStep === 1 && (
            <>
              <div>
                <h4 className="text-lg font-medium text-gray-800 dark:text-white mb-4">Step 1: Select Date & Time</h4>

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Select Date
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !selectedDate && "text-muted-foreground",
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {selectedDate ? format(selectedDate, "PPP") : "Select Date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={selectedDate}
                          onSelect={setSelectedDate}
                          disabled={(date) => date < new Date() || date < new Date("1900-01-01")}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">Currency</label>
                    <Select value={currency} onValueChange={setCurrency}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                        <ChevronDown className="h-4 w-4 opacity-50" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">$ US Dollar (USD)</SelectItem>
                        <SelectItem value="EUR">€ Euro (EUR)</SelectItem>
                        <SelectItem value="GBP">£ British Pound (GBP)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground mt-1">
                      Prices are converted from USD based on approximate exchange rates
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-center">
                <span className="text-lg font-medium text-gray-800 dark:text-white">Consultation Fee:</span>
                <span className="text-lg font-bold text-gray-800 dark:text-white">${doctor.price}.00</span>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={handleCancel} className="flex-1">
                  Cancel
                </Button>
                <Button
                  onClick={handleNextToStep2}
                  disabled={!selectedDate}
                  className={cn(
                    "flex-1",
                    !selectedDate
                      ? "bg-gray-400 hover:bg-gray-400 cursor-not-allowed"
                      : "bg-gray-800 hover:bg-gray-900",
                  )}
                >
                  Next
                </Button>
              </div>
            </>
          )}

          {currentStep === 2 && (
            <>
              <div>
                <h4 className="text-lg font-medium text-gray-800 dark:text-white mb-4">Step 2: Patient Information</h4>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        value={patientInfo.firstName}
                        onChange={(e) => updatePatientInfo("firstName", e.target.value)}
                        className="mt-1"
                        placeholder="Enter first name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        value={patientInfo.lastName}
                        onChange={(e) => updatePatientInfo("lastName", e.target.value)}
                        className="mt-1"
                        placeholder="Enter last name"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={patientInfo.email}
                      onChange={(e) => updatePatientInfo("email", e.target.value)}
                      className="mt-1"
                      placeholder="Enter email address"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={patientInfo.phone}
                      onChange={(e) => updatePatientInfo("phone", e.target.value)}
                      className="mt-1"
                      placeholder="Enter phone number"
                    />
                  </div>

                  <div>
                    <Label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                      Identification
                    </Label>
                    <div>
                      <Label htmlFor="country" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Country
                      </Label>
                      <Select
                        value={patientInfo.country}
                        onValueChange={(value) => updatePatientInfo("country", value)}
                      >
                        <SelectTrigger className="w-full mt-1">
                          <SelectValue placeholder="Select your country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="US">United States</SelectItem>
                          <SelectItem value="CA">Canada</SelectItem>
                          <SelectItem value="UK">United Kingdom</SelectItem>
                          <SelectItem value="AU">Australia</SelectItem>
                          <SelectItem value="DE">Germany</SelectItem>
                          <SelectItem value="FR">France</SelectItem>
                          <SelectItem value="ES">Spain</SelectItem>
                          <SelectItem value="IT">Italy</SelectItem>
                          <SelectItem value="JP">Japan</SelectItem>
                          <SelectItem value="BR">Brazil</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between items-center">
                <span className="text-lg font-medium text-gray-800 dark:text-white">Consultation Fee:</span>
                <span className="text-lg font-bold text-gray-800 dark:text-white">${doctor.price}.00</span>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={handleBackToStep1} className="flex-1">
                  Back
                </Button>
             <Button
  onClick={handleProceedToPayment}
  disabled={!isStep2Valid()}
  className={cn(
    "flex-1",
    !isStep2Valid()
      ? "bg-gray-400 hover:bg-gray-400 cursor-not-allowed"
      : "bg-gray-800 hover:bg-gray-900",
  )}
>
  Proceed to payment
</Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="sticky top-8 shadow-lg dark:bg-card dark:border-emerald-900/20">
      <CardHeader>
        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Book an Appointment</h3>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-3xl font-bold text-gray-800 dark:text-white">${doctor.price}</p>
        <p className="text-sm text-muted-foreground">With Dr. {doctor.name}</p>
        <Separator />
        <div className="space-y-3 text-sm text-gray-600 dark:text-muted-foreground">
          <div className="flex items-center">
            <CalendarIcon className="h-4 w-4 mr-2 text-gray-400" />
            30 minute appointment
          </div>
          <div className="flex items-center">
            <ThumbsUp className="h-4 w-4 mr-2 text-gray-400" />
            98% positive reviews
          </div>
        </div>
        <Button
          onClick={handleBookAppointment}
          className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 text-base font-medium"
        >
          Book Appointment
        </Button>
      </CardContent>
    </Card>
  )
}

export default BookAppointment
