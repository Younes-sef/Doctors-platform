"use client"
import { useState, useEffect } from "react"
import type React from "react"
import { useParams, useRouter } from "next/navigation"

import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { CreditCard, Wallet, Lock, Calendar, User, Hash, ArrowLeft } from "lucide-react"
import { getDoctorById } from "@/lib/doctors-api"

type Doctor = {
  id: string
  name: string
  price: number
  specialty?: string
}

type BookingData = {
  doctorId: string
  selectedDate: string
  currency: string
  patientInfo: {
    firstName: string
    lastName: string
    email: string
    phone: string
    country: string
  }
}

export default function DoctorPaymentPage() {
  const params = useParams()
  const router = useRouter()
  const doctorId = params?.doctorId as string
  
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [paymentMethod, setPaymentMethod] = useState("credit-card")
  const [bookingData, setBookingData] = useState<BookingData | null>(null)
  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardholderName: "",
    expiryDate: "",
    cvv: "",
  })

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true)
        setError(null)
        const doctorData = await getDoctorById(doctorId)
        setDoctor(doctorData)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    if (doctorId) {
      fetchDoctor()
    }
  }, [doctorId])

  useEffect(() => {
    // Get booking data from sessionStorage
    const storedBookingData = sessionStorage.getItem("bookingData")
    if (storedBookingData) {
      setBookingData(JSON.parse(storedBookingData))
    }
  }, [])

  const updateCardDetails = (field: string, value: string) => {
    setCardDetails((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(" ")
    } else {
      return v
    }
  }

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4)
    }
    return v
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    updateCardDetails("cardNumber", formatted)
  }

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value)
    updateCardDetails("expiryDate", formatted)
  }

  const handlePayment = async () => {
    if (!doctor) return

    const paymentData = {
      doctorId: doctor.id,
      bookingData,
      paymentMethod,
      cardDetails: paymentMethod === "credit-card" ? cardDetails : null,
      amount: taxAmount + doctor.price,
    }

    if (paymentMethod === "credit-card") {
      console.log("Processing credit card payment:", paymentData)
      // Here you would integrate with your payment processor
      // Example: Stripe, PayPal, etc.
    } else {
      console.log("Processing PayPal payment:", paymentData)
      // Redirect to PayPal
    }

    // After successful payment, you might want to:
    // 1. Clear sessionStorage
    // 2. Redirect to success page
    // 3. Send confirmation email

    // sessionStorage.removeItem('bookingData')
    // router.push('/payment/success')
  }

  const isFormValid = () => {
    if (paymentMethod === "paypal") return true
    return (
      cardDetails.cardNumber.replace(/\s/g, "").length >= 16 &&
      cardDetails.cardholderName.trim() !== "" &&
      cardDetails.expiryDate.length === 5 &&
      cardDetails.cvv.length >= 3
    )
  }

  const handleGoBack = () => {
    router.back()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading doctor information...</p>
        </div>
      </div>
    )
  }

  if (error || !doctor) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 dark:text-red-400 mb-4">{error || "Doctor not found"}</p>
          <button
            onClick={() => window.history.back()}
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200 px-4 py-2 rounded border border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950"
          >
            Go back
          </button>
        </div>
      </div>
    )
  }

  const taxAmount = 8.5
  const totalAmount = doctor.price + taxAmount

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Button
            variant="ghost"
            onClick={handleGoBack}
            className="mb-4 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Doctor Profile
          </Button>

          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Complete Your Payment</h1>
            <p className="text-gray-600 dark:text-gray-400">
              Secure checkout for your appointment with Dr. {doctor.name}
            </p>
            {doctor.specialty && <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">{doctor.specialty}</p>}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Payment Methods Card */}
          <div className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-900 dark:text-white">
                  <Lock className="h-5 w-5 text-green-600" />
                  Payment Method
                </CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">Choose your preferred payment method</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-4">
                  <div className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors cursor-pointer">
                    <RadioGroupItem value="credit-card" id="credit-card" />
                    <Label htmlFor="credit-card" className="flex items-center gap-3 cursor-pointer flex-1">
                      <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                        <CreditCard className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Credit/Debit Card</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Visa, Mastercard, American Express</p>
                      </div>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-3 p-4 rounded-lg border-2 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 transition-colors cursor-pointer">
                    <RadioGroupItem value="paypal" id="paypal" />
                    <Label htmlFor="paypal" className="flex items-center gap-3 cursor-pointer flex-1">
                      <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                        <Wallet className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">PayPal</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">Pay with your PayPal account</p>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>

                {paymentMethod === "credit-card" && (
                  <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div>
                      <Label
                        htmlFor="cardNumber"
                        className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                      >
                        <Hash className="h-4 w-4" />
                        Card Number
                      </Label>
                      <Input
                        id="cardNumber"
                        value={cardDetails.cardNumber}
                        onChange={handleCardNumberChange}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                        className="text-lg tracking-wider font-mono"
                      />
                    </div>

                    <div>
                      <Label
                        htmlFor="cardholderName"
                        className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                      >
                        <User className="h-4 w-4" />
                        Cardholder Name
                      </Label>
                      <Input
                        id="cardholderName"
                        value={cardDetails.cardholderName}
                        onChange={(e) => updateCardDetails("cardholderName", e.target.value)}
                        placeholder="John Doe"
                        className="text-lg"
                      />
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-1">
                        <Label
                          htmlFor="expiryDate"
                          className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                        >
                          <Calendar className="h-4 w-4" />
                          Expiry Date
                        </Label>
                        <Input
                          id="expiryDate"
                          value={cardDetails.expiryDate}
                          onChange={handleExpiryChange}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="text-lg font-mono"
                        />
                      </div>
                      <div className="flex-1">
                        <Label
                          htmlFor="cvv"
                          className="flex items-center gap-2 text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                        >
                          <Lock className="h-4 w-4" />
                          CVV
                        </Label>
                        <Input
                          id="cvv"
                          value={cardDetails.cvv}
                          onChange={(e) => updateCardDetails("cvv", e.target.value.replace(/\D/g, ""))}
                          placeholder="123"
                          maxLength={4}
                          type="password"
                          className="text-lg font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "paypal" && (
                  <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                      <p className="text-sm text-yellow-800 dark:text-yellow-200">
                        You will be redirected to PayPal to complete your payment securely.
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Order Summary Card */}
          <div className="space-y-6">
            <Card className="shadow-xl border-0 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white">Order Summary</CardTitle>
                <p className="text-sm text-gray-600 dark:text-gray-400">Review your appointment details</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Consultation with Dr. {doctor.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">30-minute appointment</p>
                      {bookingData?.selectedDate && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {new Date(bookingData.selectedDate).toLocaleDateString()}
                        </p>
                      )}
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white">${doctor.price.toFixed(2)}</p>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-gray-700 dark:text-gray-300">Service Tax</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">Processing & platform fee</p>
                    </div>
                    <p className="font-medium text-gray-900 dark:text-white">${taxAmount.toFixed(2)}</p>
                  </div>

                  <Separator />

                  <div className="flex justify-between items-center text-lg">
                    <p className="font-semibold text-gray-900 dark:text-white">Total Amount</p>
                    <p className="font-bold text-2xl text-green-600 dark:text-green-400">${totalAmount.toFixed(2)}</p>
                  </div>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Lock className="h-4 w-4 text-green-600 dark:text-green-400" />
                    <p className="text-sm font-medium text-green-800 dark:text-green-200">Secure Payment</p>
                  </div>
                  <p className="text-xs text-green-700 dark:text-green-300">
                    Your payment information is encrypted and secure. We never store your card details.
                  </p>
                </div>

                <Button
                  onClick={handlePayment}
                  disabled={!isFormValid()}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {paymentMethod === "paypal" ? "Continue with PayPal" : `Pay $${totalAmount.toFixed(2)}`}
                </Button>

                <p className="text-xs text-center text-gray-500 dark:text-gray-400">
                  By completing this payment, you agree to our Terms of Service and Privacy Policy.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}