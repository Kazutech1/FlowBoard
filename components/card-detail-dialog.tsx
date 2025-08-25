"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Calendar, Trash2, Edit3 } from "lucide-react"

interface TaskCard {
  id: string
  title: string
  description: string
  labels: string[]
  dueDate?: string
  createdAt: string
}

interface CardDetailDialogProps {
  card: TaskCard | null
  isOpen: boolean
  onClose: () => void
  onSave: (cardId: string, updates: Partial<TaskCard>) => void
  onDelete: (cardId: string) => void
}

const AVAILABLE_LABELS = ["urgent", "bug", "feature", "idea", "improvement", "task", "research", "design"]

export function CardDetailDialog({ card, isOpen, onClose, onSave, onDelete }: CardDetailDialogProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [selectedLabels, setSelectedLabels] = useState<string[]>([])
  const [dueDate, setDueDate] = useState("")

  useEffect(() => {
    if (card) {
      setTitle(card.title)
      setDescription(card.description)
      setSelectedLabels(card.labels)
      setDueDate(card.dueDate || "")
    }
  }, [card])

  const handleSave = () => {
    if (!card || !title.trim()) return

    onSave(card.id, {
      title: title.trim(),
      description: description.trim(),
      labels: selectedLabels,
      dueDate: dueDate || undefined,
    })
    setIsEditing(false)
  }

  const handleDelete = () => {
    if (!card) return
    onDelete(card.id)
  }

  const handleClose = () => {
    setIsEditing(false)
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

  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false
    return new Date(dueDate) < new Date()
  }

  if (!card) return null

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
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-lg">{isEditing ? "Edit Card" : "Card Details"}</h3>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon" onClick={() => setIsEditing(!isEditing)}>
                  <Edit3 className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleDelete}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              {isEditing ? (
                <>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Title *</label>
                    <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter card title" />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Description</label>
                    <Textarea
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Enter card description"
                      rows={3}
                      className="resize-none"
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
                      <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
                      <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <Button variant="outline" onClick={() => setIsEditing(false)} className="flex-1 bg-transparent">
                      Cancel
                    </Button>
                    <Button onClick={handleSave} className="flex-1" disabled={!title.trim()}>
                      Save Changes
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">{card.title}</h4>
                    {card.description && <p className="text-muted-foreground mb-4">{card.description}</p>}
                  </div>

                  {card.labels.length > 0 && (
                    <div>
                      <label className="text-sm font-medium mb-2 block">Labels</label>
                      <div className="flex flex-wrap gap-2">
                        {card.labels.map((label, index) => (
                          <Badge key={index} className={getLabelColor(label)}>
                            {label}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {card.dueDate && (
                    <div>
                      <label className="text-sm font-medium mb-2 block">Due Date</label>
                      <div
                        className={`flex items-center gap-2 ${
                          isOverdue(card.dueDate) ? "text-red-600 dark:text-red-400" : "text-foreground"
                        }`}
                      >
                        <Calendar className="w-4 h-4" />
                        <span>
                          {new Date(card.dueDate).toLocaleDateString()}
                          {isOverdue(card.dueDate) && " (Overdue)"}
                        </span>
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-sm font-medium mb-2 block">Created</label>
                    <p className="text-sm text-muted-foreground">
                      {new Date(card.createdAt).toLocaleDateString()} at {new Date(card.createdAt).toLocaleTimeString()}
                    </p>
                  </div>

                  <Button onClick={handleClose} className="w-full">
                    Close
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
