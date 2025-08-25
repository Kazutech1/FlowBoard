"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Search, Filter, Calendar, Tag } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface SearchResult {
  id: string
  title: string
  description: string
  boardName: string
  columnName: string
  labels: string[]
  dueDate?: string
  type: "card" | "board"
}

export function SearchView() {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [selectedFilter, setSelectedFilter] = useState<"all" | "cards" | "boards">("all")

  const labelColors: Record<string, string> = {
    urgent: "bg-red-500",
    bug: "bg-orange-500",
    feature: "bg-blue-500",
    idea: "bg-purple-500",
    improvement: "bg-green-500",
    task: "bg-gray-500",
  }

  useEffect(() => {
    if (searchQuery.trim()) {
      performSearch(searchQuery)
    } else {
      setSearchResults([])
    }
  }, [searchQuery, selectedFilter])

  const performSearch = (query: string) => {
    setIsSearching(true)

    // Get all boards from localStorage
    const boards = JSON.parse(localStorage.getItem("flowboard-boards") || "[]")
    const results: SearchResult[] = []

    boards.forEach((board: any) => {
      // Search in board names
      if (selectedFilter === "all" || selectedFilter === "boards") {
        if (
          board.name.toLowerCase().includes(query.toLowerCase()) ||
          board.description?.toLowerCase().includes(query.toLowerCase())
        ) {
          results.push({
            id: board.id,
            title: board.name,
            description: board.description || "No description",
            boardName: board.name,
            columnName: "",
            labels: [],
            type: "board",
          })
        }
      }

      // Search in cards
      if (selectedFilter === "all" || selectedFilter === "cards") {
        board.columns?.forEach((column: any) => {
          column.cards?.forEach((card: any) => {
            const matchesTitle = card.title.toLowerCase().includes(query.toLowerCase())
            const matchesDescription = card.description?.toLowerCase().includes(query.toLowerCase())
            const matchesLabels = card.labels?.some((label: string) =>
              label.toLowerCase().includes(query.toLowerCase()),
            )

            if (matchesTitle || matchesDescription || matchesLabels) {
              results.push({
                id: card.id,
                title: card.title,
                description: card.description || "No description",
                boardName: board.name,
                columnName: column.name,
                labels: card.labels || [],
                dueDate: card.dueDate,
                type: "card",
              })
            }
          })
        })
      }
    })

    setSearchResults(results)
    setIsSearching(false)
  }

  return (
    <div className="h-full flex flex-col p-4 space-y-4">
      {/* Search Header */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search boards, cards, labels..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          {(["all", "cards", "boards"] as const).map((filter) => (
            <Button
              key={filter}
              variant={selectedFilter === filter ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter(filter)}
              className="capitalize"
            >
              <Filter className="h-3 w-3 mr-1" />
              {filter}
            </Button>
          ))}
        </div>
      </div>

      {/* Search Results */}
      <div className="flex-1 overflow-y-auto space-y-3">
        {isSearching ? (
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : searchQuery && searchResults.length === 0 ? (
          <div className="text-center py-8">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">No results found for "{searchQuery}"</p>
          </div>
        ) : searchResults.length > 0 ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
            {searchResults.map((result, index) => (
              <motion.div
                key={result.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-base font-medium">{result.title}</CardTitle>
                      <Badge variant={result.type === "board" ? "default" : "secondary"}>{result.type}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <p className="text-sm text-muted-foreground line-clamp-2">{result.description}</p>

                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{result.boardName}</span>
                      {result.columnName && (
                        <>
                          <span>•</span>
                          <span>{result.columnName}</span>
                        </>
                      )}
                    </div>

                    {result.labels.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {result.labels.map((label) => (
                          <Badge
                            key={label}
                            variant="secondary"
                            className={`text-xs ${labelColors[label] || "bg-gray-500"} text-white`}
                          >
                            <Tag className="h-2 w-2 mr-1" />
                            {label}
                          </Badge>
                        ))}
                      </div>
                    )}

                    {result.dueDate && (
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>Due: {new Date(result.dueDate).toLocaleDateString()}</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center py-8">
            <Search className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">Start typing to search your boards and cards</p>
          </div>
        )}
      </div>
    </div>
  )
}
