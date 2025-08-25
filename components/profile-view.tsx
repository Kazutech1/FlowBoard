"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Settings, BarChart3, Calendar, Target, Award, Edit3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

export function ProfileView() {
  const [user] = useState({
    name: "Alex Johnson",
    email: "alex.johnson@example.com",
    avatar: "/professional-avatar.png",
    joinDate: "March 2024",
    totalBoards: 12,
    totalCards: 156,
    completedCards: 89,
    streak: 7,
  })

  const stats = [
    { label: "Active Boards", value: user.totalBoards, icon: BarChart3, color: "text-blue-500" },
    { label: "Total Cards", value: user.totalCards, icon: Target, color: "text-green-500" },
    { label: "Completed", value: user.completedCards, icon: Award, color: "text-purple-500" },
    { label: "Day Streak", value: user.streak, icon: Calendar, color: "text-orange-500" },
  ]

  const recentActivity = [
    { action: "Created board", item: "Website Redesign", time: "2 hours ago" },
    { action: "Completed card", item: "Update homepage", time: "4 hours ago" },
    { action: "Added card", item: "Fix mobile navigation", time: "1 day ago" },
    { action: "Created board", item: "Marketing Campaign", time: "2 days ago" },
  ]

  const achievements = [
    { name: "First Board", description: "Created your first board", earned: true },
    { name: "Productive Week", description: "Completed 10+ cards in a week", earned: true },
    { name: "Organization Master", description: "Created 10+ boards", earned: true },
    { name: "Speed Demon", description: "Complete 50 cards", earned: false },
  ]

  return (
    <div className="h-full overflow-y-auto p-4 space-y-6">
      {/* Profile Header */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-4">
        <div className="relative inline-block">
          <Avatar className="h-20 w-20 mx-auto">
            <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
            <AvatarFallback className="text-lg font-semibold bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              {user.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </AvatarFallback>
          </Avatar>
          <Button
            size="icon"
            variant="outline"
            className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-transparent"
          >
            <Edit3 className="h-3 w-3" />
          </Button>
        </div>

        <div>
          <h2 className="font-playfair text-2xl font-bold">{user.name}</h2>
          <p className="text-muted-foreground">{user.email}</p>
          <p className="text-sm text-muted-foreground">Member since {user.joinDate}</p>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 gap-3"
      >
        {stats.map((stat, index) => (
          <Card key={stat.label} className="text-center">
            <CardContent className="p-4">
              <stat.icon className={`h-6 w-6 mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </CardContent>
          </Card>
        ))}
      </motion.div>

      {/* Progress Section */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Productivity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Cards Completed</span>
                <span>
                  {user.completedCards}/{user.totalCards}
                </span>
              </div>
              <Progress value={(user.completedCards / user.totalCards) * 100} className="h-2" />
            </div>

            <div className="flex items-center justify-between p-3 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950 dark:to-red-950 rounded-lg">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-orange-500" />
                <span className="font-medium">Current Streak</span>
              </div>
              <Badge
                variant="secondary"
                className="bg-orange-100 text-orange-700 dark:bg-orange-900 dark:text-orange-300"
              >
                {user.streak} days
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Recent Activity */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className="h-2 w-2 bg-primary rounded-full flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">{activity.action}</span>{" "}
                      <span className="text-muted-foreground">"{activity.item}"</span>
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Achievements */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Achievements</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-3">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-lg border ${
                    achievement.earned
                      ? "bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800"
                      : "bg-muted/30 border-muted"
                  }`}
                >
                  <Award className={`h-5 w-5 ${achievement.earned ? "text-green-600" : "text-muted-foreground"}`} />
                  <div className="flex-1">
                    <p
                      className={`font-medium ${achievement.earned ? "text-green-700 dark:text-green-300" : "text-muted-foreground"}`}
                    >
                      {achievement.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                  {achievement.earned && (
                    <Badge
                      variant="secondary"
                      className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                    >
                      Earned
                    </Badge>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Settings Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="pb-4"
      >
        <Button variant="outline" className="w-full bg-transparent" size="lg">
          <Settings className="h-4 w-4 mr-2" />
          Settings & Preferences
        </Button>
      </motion.div>
    </div>
  )
}
