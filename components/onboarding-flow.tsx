"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight, Kanban, Smartphone, Palette } from "lucide-react"

interface OnboardingFlowProps {
  onComplete: () => void
}

const onboardingSteps = [
  {
    icon: Kanban,
    title: "Welcome to FlowBoard",
    description: "Organize your tasks with beautiful Kanban boards designed for mobile productivity.",
    gradient: "gradient-bg-1",
  },
  {
    icon: Smartphone,
    title: "Mobile-First Design",
    description: "Optimized for your phone with smooth drag-and-drop interactions and intuitive navigation.",
    gradient: "gradient-bg-2",
  },
  {
    icon: Palette,
    title: "Personalize Your Experience",
    description: "Switch between light and dark themes, add colorful labels, and make it yours.",
    gradient: "gradient-bg-3",
  },
]

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0)

  const nextStep = () => {
    if (currentStep < onboardingSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onComplete()
    }
  }

  const skipOnboarding = () => {
    onComplete()
  }

  return (
    <div className="h-full w-full bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-orange-500/10 flex items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-8 text-center shadow-2xl border-0 bg-card/95 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="mb-6"
              >
                {(() => {
                  const Icon = onboardingSteps[currentStep].icon
                  const gradient = onboardingSteps[currentStep].gradient
                  return (
                    <div
                      className={`w-20 h-20 mx-auto ${gradient} rounded-2xl flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                  )
                })()}
              </motion.div>

              <h1 className="font-playfair text-3xl font-bold text-foreground mb-4">
                {onboardingSteps[currentStep].title}
              </h1>

              <p className="text-muted-foreground mb-8 leading-relaxed text-lg">
                {onboardingSteps[currentStep].description}
              </p>

              <div className="flex gap-3">
                <Button
                  variant="outline"
                  onClick={skipOnboarding}
                  className="flex-1 bg-transparent border-2 hover:bg-muted/50"
                >
                  Skip
                </Button>
                <Button
                  onClick={nextStep}
                  className="flex-1 gap-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
                >
                  {currentStep === onboardingSteps.length - 1 ? "Get Started" : "Next"}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center mt-8 gap-3">
          {onboardingSteps.map((_, index) => (
            <motion.div
              key={index}
              initial={{ scale: 0.8 }}
              animate={{ scale: index === currentStep ? 1.2 : 1 }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentStep
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg"
                  : "bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
