"use client"

import { useState } from "react"
import { Bookmark, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EmailList } from "@/components/email-list"
import { EmailDetail } from "@/components/email-detail"
import { InboxHeader } from "@/components/inbox-header"
import { getSavedEmails } from "@/lib/mock-data"

export default function SavedPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [riskFilter, setRiskFilter] = useState("all")
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null)
  const savedEmails = getSavedEmails()

  return (
    <div className="flex h-screen flex-col bg-background">
      <InboxHeader />

      <div className="flex flex-1 overflow-hidden">
        {/* Main Content */}
        <main className="flex flex-1 flex-col overflow-hidden">
          {/* Header */}
          <div className="border-b border-border bg-card p-6">
            <div className="flex items-center gap-3 mb-4">
              <Bookmark className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-semibold text-foreground">Saved Emails</h2>
            </div>
            <p className="text-sm text-muted-foreground">
              {savedEmails.length} saved {savedEmails.length === 1 ? "email" : "emails"}
            </p>
          </div>

          {/* Search and Filter Bar */}
          <div className="border-b border-border bg-card p-4">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search saved emails..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select value={riskFilter} onValueChange={setRiskFilter}>
                <SelectTrigger className="w-40">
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

          {/* Email List */}
          <EmailList
            searchQuery={searchQuery}
            riskFilter={riskFilter}
            selectedEmailId={selectedEmailId}
            onSelectEmail={setSelectedEmailId}
            emails={savedEmails}
          />
        </main>

        {/* Email Detail Panel */}
        {selectedEmailId && <EmailDetail emailId={selectedEmailId} onClose={() => setSelectedEmailId(null)} />}
      </div>
    </div>
  )
}
