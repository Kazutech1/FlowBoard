"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Plus, MoreVertical, Edit, Trash2, Kanban } from "lucide-react"

interface Board {
  id: string
  name: string
  description: string
  createdAt: string
  cardCount: number
}

interface BoardsViewProps {
  onBoardSelect: (boardId: string) => void
}

export function BoardsView({ onBoardSelect }: BoardsViewProps) {
  const [boards, setBoards] = useState<Board[]>([])
  const [editingBoard, setEditingBoard] = useState<Board | null>(null)
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newBoardName, setNewBoardName] = useState("")
  const [newBoardDescription, setNewBoardDescription] = useState("")

  useEffect(() => {
    const savedBoards = localStorage.getItem("flowboard-boards")
    if (savedBoards) {
      setBoards(JSON.parse(savedBoards))
    } else {
      // Create a sample board for first-time users
      const sampleBoard: Board = {
        id: "1",
        name: "My First Board",
        description: "Get started with your first Kanban board",
        createdAt: new Date().toISOString(),
        cardCount: 0,
      }
      setBoards([sampleBoard])
      localStorage.setItem("flowboard-boards", JSON.stringify([sampleBoard]))
    }
  }, [])

  const saveBoards = (updatedBoards: Board[]) => {
    setBoards(updatedBoards)
    localStorage.setItem("flowboard-boards", JSON.stringify(updatedBoards))
  }

  const createNewBoard = () => {
    if (!newBoardName.trim()) return

    const newBoard: Board = {
      id: Date.now().toString(),
      name: newBoardName.trim(),
      description: newBoardDescription.trim() || "No description",
      createdAt: new Date().toISOString(),
      cardCount: 0,
    }

    const updatedBoards = [...boards, newBoard]
    saveBoards(updatedBoards)

    // Reset form
    setNewBoardName("")
    setNewBoardDescription("")
    setIsCreateDialogOpen(false)
  }

  const updateBoard = (boardId: string, updates: Partial<Board>) => {
    const updatedBoards = boards.map((board) => (board.id === boardId ? { ...board, ...updates } : board))
    saveBoards(updatedBoards)
    setEditingBoard(null)
  }

  const deleteBoard = (boardId: string) => {
    const updatedBoards = boards.filter((board) => board.id !== boardId)
    saveBoards(updatedBoards)

    // Also remove board data from localStorage
    localStorage.removeItem(`flowboard-board-${boardId}`)
  }

  return (
    <div className="p-4 h-full">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-playfair text-xl font-semibold">Your Boards</h2>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus className="w-4 h-4" />
              New Board
            </Button>
          </DialogTrigger>
          <DialogContent className="mx-4">
            <DialogHeader>
              <DialogTitle>Create New Board</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Board Name</label>
                <Input
                  value={newBoardName}
                  onChange={(e) => setNewBoardName(e.target.value)}
                  placeholder="Enter board name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea
                  value={newBoardDescription}
                  onChange={(e) => setNewBoardDescription(e.target.value)}
                  placeholder="Enter board description (optional)"
                  rows={3}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)} className="flex-1">
                  Cancel
                </Button>
                <Button onClick={createNewBoard} className="flex-1">
                  Create Board
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4">
        <AnimatePresence>
          {boards.map((board, index) => (
            <motion.div
              key={board.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex-1 cursor-pointer" onClick={() => onBoardSelect(board.id)}>
                    <h3 className="font-semibold text-foreground mb-1">{board.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{board.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{board.cardCount} cards</span>
                      <span>Created {new Date(board.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => setEditingBoard(board)}>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Board
                      </DropdownMenuItem>
                      <DropdownMenuItem onClick={() => deleteBoard(board.id)} className="text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete Board
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {boards.length === 0 && (
        <div className="flex flex-col items-center justify-center h-64 text-center">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
            <Kanban className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">No boards yet</h3>
          <p className="text-muted-foreground mb-4">Create your first board to get started</p>
          <Button onClick={() => setIsCreateDialogOpen(true)} className="gap-2">
            <Plus className="w-4 h-4" />
            Create Board
          </Button>
        </div>
      )}

      <Dialog open={!!editingBoard} onOpenChange={() => setEditingBoard(null)}>
        <DialogContent className="mx-4">
          <DialogHeader>
            <DialogTitle>Edit Board</DialogTitle>
          </DialogHeader>
          {editingBoard && (
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Board Name</label>
                <Input
                  value={editingBoard.name}
                  onChange={(e) => setEditingBoard({ ...editingBoard, name: e.target.value })}
                  placeholder="Enter board name"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea
                  value={editingBoard.description}
                  onChange={(e) => setEditingBoard({ ...editingBoard, description: e.target.value })}
                  placeholder="Enter board description"
                  rows={3}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setEditingBoard(null)} className="flex-1">
                  Cancel
                </Button>
                <Button
                  onClick={() =>
                    updateBoard(editingBoard.id, {
                      name: editingBoard.name,
                      description: editingBoard.description,
                    })
                  }
                  className="flex-1"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
