"use client"

import { useState, useEffect } from "react"
import { OnboardingFlow } from "@/components/onboarding-flow"
import { MainApp } from "@/components/main-app"

export default function HomePage() {
  const [showOnboarding, setShowOnboarding] = useState(true)

  useEffect(() => {
    const hasCompletedOnboarding = localStorage.getItem("flowboard-onboarding-complete")
    if (hasCompletedOnboarding) {
      setShowOnboarding(false)
    }
  }, [])

  const handleOnboardingComplete = () => {
    localStorage.setItem("flowboard-onboarding-complete", "true")
    setShowOnboarding(false)
  }

  return (
    <div className="phone-container bg-background">
      {showOnboarding ? <OnboardingFlow onComplete={handleOnboardingComplete} /> : <MainApp />}
    </div>
  )
}
