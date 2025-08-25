"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { BottomNavigation } from "@/components/bottom-navigation"
import { BoardsView } from "@/components/boards-view"
import { BoardDetailView } from "@/components/board-detail-view"
import { SearchView } from "@/components/search-view"
import { ProfileView } from "@/components/profile-view"
import { ThemeToggle } from "@/components/theme-toggle"

export function MainApp() {
  const [activeTab, setActiveTab] = useState("boards")
  const [currentBoard, setCurrentBoard] = useState<string | null>(null)

  const handleBoardSelect = (boardId: string) => {
    setCurrentBoard(boardId)
  }

  const handleBackToBoards = () => {
    setCurrentBoard(null)
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="flex items-center justify-between p-4 border-b border-border">
        <h1 className="font-playfair text-2xl font-bold text-foreground">FlowBoard</h1>
        <ThemeToggle />
      </header>

      <main className="flex-1 overflow-hidden">
        <motion.div
          key={currentBoard ? `board-${currentBoard}` : activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {currentBoard ? (
            <BoardDetailView boardId={currentBoard} onBack={handleBackToBoards} />
          ) : (
            <>
              {activeTab === "boards" && <BoardsView onBoardSelect={handleBoardSelect} />}
              {activeTab === "search" && <SearchView />}
              {activeTab === "profile" && <ProfileView />}
            </>
          )}
        </motion.div>
      </main>

      {!currentBoard && <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />}
    </div>
  )
}
