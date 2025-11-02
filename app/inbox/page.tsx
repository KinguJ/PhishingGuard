"use client"

import { useState } from "react"
import { Shield, Mail, AlertTriangle, Search, Filter, Bookmark } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EmailList } from "@/components/email-list"
import { EmailDetail } from "@/components/email-detail"
import { InboxHeader } from "@/components/inbox-header"
import { useRouter } from "next/navigation"

export default function InboxPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [riskFilter, setRiskFilter] = useState("all")
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null)
  const [sidebarFilter, setSidebarFilter] = useState<"all" | "safe" | "suspicious">("all")

  return (
    <div className="flex h-screen flex-col bg-background">
      <InboxHeader />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 border-r border-border bg-card p-4">
          <nav className="space-y-2">
            <Button
              variant={sidebarFilter === "all" ? "default" : "ghost"}
              className="w-full justify-start gap-2 hover:bg-accent hover:scale-[1.02] transition-all"
              onClick={() => setSidebarFilter("all")}
            >
              <Mail className="h-4 w-4" />
              All Emails
            </Button>
            <Button
              variant={sidebarFilter === "safe" ? "default" : "ghost"}
              className="w-full justify-start gap-2 hover:bg-accent hover:scale-[1.02] transition-all"
              onClick={() => setSidebarFilter("safe")}
            >
              <Shield className="h-4 w-4" />
              Safe
            </Button>
            <Button
              variant={sidebarFilter === "suspicious" ? "default" : "ghost"}
              className="w-full justify-start gap-2 hover:bg-accent hover:scale-[1.02] transition-all"
              onClick={() => setSidebarFilter("suspicious")}
            >
              <AlertTriangle className="h-4 w-4" />
              Suspicious
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start gap-2 hover:bg-accent hover:scale-[1.02] transition-all"
              onClick={() => router.push("/saved")}
            >
              <Bookmark className="h-4 w-4" />
              Saved
            </Button>
          </nav>

          <div className="mt-8">
            <h3 className="mb-3 text-sm font-medium text-muted-foreground">Risk Summary</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">High Risk</span>
                <Badge variant="destructive" className="text-xs">
                  3
                </Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Medium Risk</span>
                <Badge className="bg-[var(--risk-medium)] text-background text-xs">12</Badge>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-foreground">Low Risk</span>
                <Badge className="bg-green-500 text-primary-foreground text-xs">45</Badge>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex flex-1 flex-col overflow-hidden">
          {/* Search and Filter Bar */}
          <div className="border-b border-border bg-card p-4">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search emails..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-40 hover:bg-accent transition-colors">
                  <Filter className="mr-2 h-4 w-4" />
                  <SelectValue placeholder="Filter by risk" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Risks</SelectItem>
                  <SelectItem value="high">High Risk</SelectItem>
                  <SelectItem value="medium">Medium Risk</SelectItem>
                  <SelectItem value="low">Low Risk</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <EmailList
            searchQuery={searchQuery}
            riskFilter={riskFilter}
            selectedEmailId={selectedEmailId}
            onSelectEmail={setSelectedEmailId}
            sidebarFilter={sidebarFilter}
          />
        </main>

        {/* Email Detail Panel */}
        {selectedEmailId && <EmailDetail emailId={selectedEmailId} onClose={() => setSelectedEmailId(null)} />}
      </div>
    </div>
  )
}
