"use client"
import { Mail, Paperclip, AlertTriangle, Shield, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import { mockEmails, type Email } from "@/lib/mock-data"

interface EmailListProps {
  searchQuery: string
  riskFilter: string
  selectedEmailId: string | null
  onSelectEmail: (id: string) => void
  emails?: Email[]
  sidebarFilter?: "all" | "safe" | "suspicious"
}

export function EmailList({
  searchQuery,
  riskFilter,
  selectedEmailId,
  onSelectEmail,
  emails,
  sidebarFilter = "all",
}: EmailListProps) {
  const emailsToDisplay = emails || mockEmails

  const filteredEmails = emailsToDisplay.filter((email) => {
    const matchesSearch =
      email.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      email.preview.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesFilter = riskFilter === "all" || email.riskLevel === riskFilter

    const matchesSidebarFilter =
      sidebarFilter === "all" ||
      (sidebarFilter === "safe" && email.riskLevel === "low") ||
      (sidebarFilter === "suspicious" && (email.riskLevel === "high" || email.riskLevel === "medium"))

    return matchesSearch && matchesFilter && matchesSidebarFilter
  })

  const getRiskColor = (level: string) => {
    switch (level) {
      case "high":
        return "bg-[var(--risk-high)] text-destructive-foreground"
      case "medium":
        return "bg-[var(--risk-medium)] text-background"
      case "low":
        return "bg-green-500 text-primary-foreground"
      default:
        return "bg-green-500 text-muted-foreground"
    }
  }

  const getRiskIcon = (level: string) => {
    switch (level) {
      case "high":
        return <AlertTriangle className="h-3 w-3" />
      case "medium":
        return <AlertTriangle className="h-3 w-3" />
      case "low":
        return <Shield className="h-3 w-3" />
      default:
        return null
    }
  }

  return (
    <div className="flex-1 overflow-y-auto">
      {filteredEmails.length === 0 ? (
        <div className="flex h-full items-center justify-center">
          <div className="text-center">
            <Mail className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-medium text-foreground">No emails found</h3>
            <p className="mt-2 text-sm text-muted-foreground">Try adjusting your search or filter criteria</p>
          </div>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {filteredEmails.map((email) => (
            <button
              key={email.id}
              onClick={() => onSelectEmail(email.id)}
              className={cn(
                "w-full px-6 py-4 text-left transition-all duration-200 hover:bg-accent hover:shadow-md hover:scale-[1.01]",
                selectedEmailId === email.id && "bg-accent shadow-sm",
                !email.isRead && "bg-card",
              )}
            >
              <div className="flex items-start gap-4">
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className={cn("font-medium text-foreground", !email.isRead && "font-semibold")}>
                      {email.sender}
                    </span>
                    <span className="text-xs text-muted-foreground">{email.senderEmail}</span>
                    {email.hasAttachment && <Paperclip className="h-3 w-3 text-muted-foreground" />}
                  </div>
                  <div className={cn("text-sm text-foreground", !email.isRead && "font-medium")}>{email.subject}</div>
                  <div className="text-sm text-muted-foreground line-clamp-1">{email.preview}</div>
                  <div className="flex items-center gap-2 pt-1">
                    <Badge variant="secondary" className={cn("gap-1 text-xs", getRiskColor(email.riskLevel))}>
                      {getRiskIcon(email.riskLevel)}
                      {email.riskScore}% Risk
                    </Badge>
                    <span className="text-xs text-muted-foreground">{email.timestamp}</span>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
