"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, Plus, Calendar, CheckCircle2, Clock, AlertCircle, Search, Filter, MoreVertical } from "lucide-react"
import { CardCreateDialog } from "@/components/card-create-dialog"
import { CardDetailDialog } from "@/components/card-detail-dialog"
import { Input } from "@/components/ui/input"

interface Board {
  id: string
  name: string
  description: string
  createdAt: string
  cardCount: number
}

interface Column {
  id: string
  name: string
  cards: TaskCard[]
}

interface TaskCard {
  id: string
  title: string
  description: string
  labels: string[]
  dueDate?: string
  createdAt: string
}

interface BoardDetailViewProps {
  boardId: string
  onBack: () => void
}

export function BoardDetailView({ boardId, onBack }: BoardDetailViewProps) {
  const [board, setBoard] = useState<Board | null>(null)
  const [columns, setColumns] = useState<Column[]>([])
  const [selectedCard, setSelectedCard] = useState<TaskCard | null>(null)
  const [createCardColumnId, setCreateCardColumnId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [showFilterMenu, setShowFilterMenu] = useState(false)
  const [showCardActions, setShowCardActions] = useState<string | null>(null)

  useEffect(() => {
    const savedBoards = localStorage.getItem("flowboard-boards")
    if (savedBoards) {
      const boards = JSON.parse(savedBoards)
      const currentBoard = boards.find((b: Board) => b.id === boardId)
      setBoard(currentBoard || null)
    }

    const savedColumns = localStorage.getItem(`flowboard-board-${boardId}`)
    if (savedColumns) {
      setColumns(JSON.parse(savedColumns))
    } else {
      const defaultColumns: Column[] = [
        { id: "1", name: "To Do", cards: [] },
        { id: "2", name: "In Progress", cards: [] },
        { id: "3", name: "Done", cards: [] },
      ]
      setColumns(defaultColumns)
      localStorage.setItem(`flowboard-board-${boardId}`, JSON.stringify(defaultColumns))
    }
  }, [boardId])

  const saveColumns = (updatedColumns: Column[]) => {
    setColumns(updatedColumns)
    localStorage.setItem(`flowboard-board-${boardId}`, JSON.stringify(updatedColumns))

    const totalCards = updatedColumns.reduce((sum, col) => sum + col.cards.length, 0)
    const savedBoards = localStorage.getItem("flowboard-boards")
    if (savedBoards) {
      const boards = JSON.parse(savedBoards)
      const updatedBoards = boards.map((b: Board) => (b.id === boardId ? { ...b, cardCount: totalCards } : b))
      localStorage.setItem("flowboard-boards", JSON.stringify(updatedBoards))
    }
  }

  const addCard = (columnId: string, card: Omit<TaskCard, "id" | "createdAt">) => {
    const newCard: TaskCard = {
      ...card,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }

    const updatedColumns = columns.map((col) =>
      col.id === columnId ? { ...col, cards: [...col.cards, newCard] } : col,
    )
    saveColumns(updatedColumns)
    setCreateCardColumnId(null)
  }

  const updateCard = (cardId: string, updates: Partial<TaskCard>) => {
    const updatedColumns = columns.map((col) => ({
      ...col,
      cards: col.cards.map((card) => (card.id === cardId ? { ...card, ...updates } : card)),
    }))
    saveColumns(updatedColumns)
    setSelectedCard(null)
  }

  const deleteCard = (cardId: string) => {
    const updatedColumns = columns.map((col) => ({
      ...col,
      cards: col.cards.filter((card) => card.id !== cardId),
    }))
    saveColumns(updatedColumns)
    setSelectedCard(null)
  }

  const getAllCards = () => {
    return columns.flatMap((col) => col.cards.map((card) => ({ ...card, status: col.name, columnId: col.id })))
  }

  const getFilteredCards = () => {
    let cards = getAllCards()

    if (searchQuery) {
      cards = cards.filter(
        (card) =>
          card.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          card.description.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      cards = cards.filter((card) => card.status === statusFilter)
    }

    return cards.sort((a, b) => {
      if (a.dueDate && b.dueDate) {
        return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      }
      if (a.dueDate) return -1
      if (b.dueDate) return 1
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })
  }

  const moveCard = (cardId: string, targetColumnId: string) => {
    const sourceColumn = columns.find((col) => col.cards.some((card) => card.id === cardId))
    const targetColumn = columns.find((col) => col.id === targetColumnId)

    if (!sourceColumn || !targetColumn || sourceColumn.id === targetColumn.id) return

    const cardToMove = sourceColumn.cards.find((card) => card.id === cardId)
    if (!cardToMove) return

    const updatedColumns = columns.map((col) => {
      if (col.id === sourceColumn.id) {
        return { ...col, cards: col.cards.filter((card) => card.id !== cardId) }
      }
      if (col.id === targetColumn.id) {
        return { ...col, cards: [...col.cards, cardToMove] }
      }
      return col
    })

    saveColumns(updatedColumns)
  }

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case "done":
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-emerald-500" />
      case "in progress":
        return <Clock className="w-4 h-4 text-blue-500" />
      default:
        return <AlertCircle className="w-4 h-4 text-slate-500" />
    }
  }

  const getLabelColorDot = (label: string) => {
    const colors: Record<string, string> = {
      urgent: "bg-red-500",
      bug: "bg-orange-500",
      feature: "bg-blue-500",
      idea: "bg-purple-500",
      improvement: "bg-emerald-500",
      task: "bg-slate-500",
    }
    return colors[label.toLowerCase()] || colors.task
  }

  const isOverdue = (dueDate?: string) => {
    if (!dueDate) return false
    return new Date(dueDate) < new Date()
  }

  if (!board) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Board not found</p>
      </div>
    )
  }

  const filteredCards = getFilteredCards()

  return (
    <div className="h-full flex flex-col bg-background">
      <div className="flex flex-col gap-4 p-4 border-b bg-card shadow-sm">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="flex-1">
            <h1 className="font-bold text-xl text-foreground">{board.name}</h1>
            <p className="text-sm text-muted-foreground">{board.description}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setShowFilterMenu(true)}>
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search tasks..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-3">
          {filteredCards.map((card, index) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className="p-4 cursor-pointer hover:shadow-md transition-all duration-200 border-l-4"
                style={{
                  borderLeftColor:
                    card.labels.length > 0
                      ? card.labels[0] === "urgent"
                        ? "#ef4444"
                        : card.labels[0] === "bug"
                          ? "#f97316"
                          : card.labels[0] === "feature"
                            ? "#3b82f6"
                            : card.labels[0] === "idea"
                              ? "#a855f7"
                              : card.labels[0] === "improvement"
                                ? "#10b981"
                                : "#64748b"
                      : "#64748b",
                }}
                onClick={() => setSelectedCard(card)}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    {getStatusIcon(card.status)}
                    <h3 className="font-semibold text-foreground">{card.title}</h3>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="w-6 h-6"
                    onClick={(e) => {
                      e.stopPropagation()
                      setShowCardActions(showCardActions === card.id ? null : card.id)
                    }}
                  >
                    <MoreVertical className="w-3 h-3" />
                  </Button>
                </div>

                {card.description && (
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{card.description}</p>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {card.labels.map((label, labelIndex) => (
                      <div key={labelIndex} className="flex items-center gap-1">
                        <div className={`w-2 h-2 rounded-full ${getLabelColorDot(label)}`}></div>
                        <span className="text-xs text-muted-foreground capitalize">{label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {card.dueDate && (
                      <div
                        className={`flex items-center gap-1 text-xs ${
                          isOverdue(card.dueDate) ? "text-destructive" : "text-muted-foreground"
                        }`}
                      >
                        <Calendar className="w-3 h-3" />
                        {new Date(card.dueDate).toLocaleDateString()}
                      </div>
                    )}
                    <span className="text-xs px-2 py-1 bg-muted rounded-full">{card.status}</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {showFilterMenu && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setShowFilterMenu(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 500 }}
              className="fixed bottom-0 left-0 right-0 bg-card border-t rounded-t-xl p-6 z-50"
            >
              <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-4">Filter Tasks</h3>

              <div className="space-y-3">
                <Button
                  variant={statusFilter === "all" ? "default" : "outline"}
                  className="w-full justify-between"
                  onClick={() => {
                    setStatusFilter("all")
                    setShowFilterMenu(false)
                  }}
                >
                  All Tasks
                  <span className="text-xs">({getAllCards().length})</span>
                </Button>

                {columns.map((col) => (
                  <Button
                    key={col.id}
                    variant={statusFilter === col.name ? "default" : "outline"}
                    className="w-full justify-between"
                    onClick={() => {
                      setStatusFilter(col.name)
                      setShowFilterMenu(false)
                    }}
                  >
                    {col.name}
                    <span className="text-xs">({col.cards.length})</span>
                  </Button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showCardActions && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40"
              onClick={() => setShowCardActions(null)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 500 }}
              className="fixed bottom-0 left-0 right-0 bg-card border-t rounded-t-xl p-6 z-50"
            >
              <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-4" />
              <h3 className="font-semibold text-lg mb-4">Move Task</h3>

              <div className="space-y-3">
                {columns.map((col) => (
                  <Button
                    key={col.id}
                    variant="outline"
                    className="w-full bg-transparent"
                    onClick={() => {
                      moveCard(showCardActions, col.id)
                      setShowCardActions(null)
                    }}
                  >
                    Move to {col.name}
                  </Button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="absolute bottom-6 right-6">
        <Button
          size="lg"
          className="rounded-full w-14 h-14 shadow-lg"
          onClick={() => setCreateCardColumnId(columns[0]?.id)}
        >
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      <CardCreateDialog
        isOpen={!!createCardColumnId}
        onClose={() => setCreateCardColumnId(null)}
        onSave={(card) => createCardColumnId && addCard(createCardColumnId, card)}
      />

      <CardDetailDialog
        card={selectedCard}
        isOpen={!!selectedCard}
        onClose={() => setSelectedCard(null)}
        onSave={updateCard}
        onDelete={deleteCard}
      />
    </div>
  )
}
