"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "lucide-react"

interface TaskCard {
  title: string
  description: string
  labels: string[]
  dueDate?: string
}

interface CardCreateDialogProps {
  isOpen: boolean
  onClose: () => void
  onSave: (card: TaskCard) => void
}

const AVAILABLE_LABELS = ["urgent", "bug", "feature", "idea", "improvement", "task", "research", "design"]

export function CardCreateDialog({ isOpen, onClose, onSave }: CardCreateDialogProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [selectedLabels, setSelectedLabels] = useState<string[]>([])
  const [dueDate, setDueDate] = useState("")

  const handleSave = () => {
    if (!title.trim()) return

    onSave({
      title: title.trim(),
      description: description.trim(),
      labels: selectedLabels,
      dueDate: dueDate || undefined,
    })

    // Reset form
    setTitle("")
    setDescription("")
    setSelectedLabels([])
    setDueDate("")
  }

  const handleClose = () => {
    setTitle("")
    setDescription("")
    setSelectedLabels([])
    setDueDate("")
    onClose()
  }

  const toggleLabel = (label: string) => {
    setSelectedLabels((prev) => (prev.includes(label) ? prev.filter((l) => l !== label) : [...prev, label]))
  }

  const getLabelColor = (label: string) => {
    const colors: Record<string, string> = {
      urgent: "bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-300",
      bug: "bg-orange-100 text-orange-700 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-300",
      feature: "bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-300",
      idea: "bg-purple-100 text-purple-700 hover:bg-purple-200 dark:bg-purple-900/30 dark:text-purple-300",
      improvement: "bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-300",
      task: "bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300",
      research: "bg-indigo-100 text-indigo-700 hover:bg-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300",
      design: "bg-pink-100 text-pink-700 hover:bg-pink-200 dark:bg-pink-900/30 dark:text-pink-300",
    }
    return colors[label.toLowerCase()] || colors.task
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={handleClose}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 500 }}
            className="fixed bottom-0 left-0 right-0 bg-card border-t rounded-t-xl p-6 z-50 max-h-[90vh] overflow-y-auto"
          >
            <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-4" />
            <h3 className="font-semibold text-lg mb-6">Create New Card</h3>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Title *</label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter card title"
                  className="w-full"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter card description (optional)"
                  rows={3}
                  className="w-full resize-none"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Labels</label>
                <div className="flex flex-wrap gap-2">
                  {AVAILABLE_LABELS.map((label) => (
                    <Badge
                      key={label}
                      variant={selectedLabels.includes(label) ? "default" : "outline"}
                      className={`cursor-pointer transition-colors ${
                        selectedLabels.includes(label) ? getLabelColor(label) : ""
                      }`}
                      onClick={() => toggleLabel(label)}
                    >
                      {label}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Due Date</label>
                <div className="relative">
                  <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full" />
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button variant="outline" onClick={handleClose} className="flex-1 bg-transparent">
                  Cancel
                </Button>
                <Button onClick={handleSave} className="flex-1" disabled={!title.trim()}>
                  Create Card
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
