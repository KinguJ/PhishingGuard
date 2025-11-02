"use client"

import { X, AlertTriangle, Shield, Clock, User, Mail, FileText, Download, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ScrollArea } from "@/components/ui/scroll-area"
import { getEmailById, toggleSaveEmail, isEmailSaved } from "@/lib/mock-data"
import { useState } from "react"

interface EmailDetailProps {
  emailId: string
  onClose: () => void
}

function renderEmailContent(content: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g
  const parts = content.split(urlRegex)

  return parts.map((part, index) => {
    if (part.match(urlRegex)) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline hover:text-primary/80 transition-colors"
        >
          {part}
        </a>
      )
    }
    return part
  })
}

export function EmailDetail({ emailId, onClose }: EmailDetailProps) {
  const email = getEmailById(emailId)
  const [isSaved, setIsSaved] = useState(isEmailSaved(emailId))

  if (!email) return null

  const handleToggleSave = () => {
    toggleSaveEmail(emailId)
    setIsSaved(!isSaved)
  }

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
        return <AlertTriangle className="h-5 w-5" />
      case "medium":
        return <AlertTriangle className="h-5 w-5" />
      case "low":
        return <Shield className="h-5 w-5" />
      default:
        return null
    }
  }

  // Mock threat indicators based on risk level
  const threatIndicators =
    email.riskLevel === "high"
      ? [
          { type: "Suspicious Domain", severity: "high", description: "Domain mimics legitimate service" },
          { type: "Urgency Language", severity: "high", description: "Uses urgent call-to-action phrases" },
          { type: "Suspicious Links", severity: "high", description: "Contains links to unverified domains" },
        ]
      : email.riskLevel === "medium"
        ? [
            { type: "Unknown Sender", severity: "medium", description: "Sender not in your contacts" },
            { type: "External Domain", severity: "medium", description: "Email from external organization" },
          ]
        : [{ type: "Verified Sender", severity: "low", description: "Sender domain verified" }]

  return (
    <aside className="w-[600px] border-l border-border bg-card">
      <ScrollArea className="h-full">
        <div className="flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border p-4">
            <h2 className="text-lg font-semibold text-foreground">Email Details</h2>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleToggleSave}
                className="hover:bg-accent hover:scale-110 transition-all duration-200"
              >
                <Bookmark className={`h-5 w-5 ${isSaved ? "fill-primary text-primary" : ""}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="hover:bg-accent hover:scale-110 transition-all duration-200"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Risk Score Card */}
          <div className="p-4">
            <Card className={getRiskColor(email.riskLevel)}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-lg">
                    {getRiskIcon(email.riskLevel)}
                    Risk Assessment
                  </CardTitle>
                  <Badge variant="secondary" className="bg-background/20 text-current">
                    {email.riskScore}%
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm">
                  {email.riskLevel === "high" &&
                    "This email shows multiple signs of phishing. Do not click any links or download attachments."}
                  {email.riskLevel === "medium" &&
                    "This email has some suspicious characteristics. Exercise caution before interacting."}
                  {email.riskLevel === "low" && "This email appears to be legitimate and safe."}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Email Metadata */}
          <div className="space-y-4 p-4">
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">Email Information</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <User className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">{email.sender}</div>
                    <div className="text-xs text-muted-foreground">{email.senderEmail}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm text-foreground">{email.subject}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 text-muted-foreground" />
                  <div className="flex-1">
                    <div className="text-sm text-foreground">{email.timestamp}</div>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Threat Indicators */}
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">Threat Indicators</h3>
              <div className="space-y-2">
                {threatIndicators.map((indicator, index) => (
                  <Card key={index}>
                    <CardContent className="p-3">
                      <div className="flex items-start gap-2">
                        {indicator.severity === "high" && <AlertTriangle className="mt-0.5 h-4 w-4 text-destructive" />}
                        {indicator.severity === "medium" && (
                          <AlertTriangle className="mt-0.5 h-4 w-4 text-[var(--risk-medium)]" />
                        )}
                        {indicator.severity === "low" && <Shield className="mt-0.5 h-4 w-4 text-primary" />}
                        <div className="flex-1">
                          <div className="text-sm font-medium text-foreground">{indicator.type}</div>
                          <div className="text-xs text-muted-foreground">{indicator.description}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Separator />

            {/* Email Content Preview */}
            <div>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">Message Content</h3>
              <Card>
                <CardContent className="p-4">
                  <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
                    {renderEmailContent(email.fullContent)}
                  </p>
                  {email.hasAttachment && email.attachments && (
                    <div className="mt-4 space-y-2">
                      {email.attachments.map((attachment, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2 rounded-md border border-border bg-muted p-3 hover:bg-accent hover:shadow-sm transition-all duration-200 cursor-pointer"
                        >
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-foreground">{attachment.name}</div>
                            <div className="text-xs text-muted-foreground">{attachment.size}</div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled={email.riskLevel === "high"}
                            className="hover:bg-background hover:scale-110 transition-all duration-200"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 bg-transparent hover:bg-accent hover:scale-[1.02] transition-all duration-200"
              >
                Mark as Safe
              </Button>
              <Button
                variant="destructive"
                className="flex-1 hover:opacity-90 hover:scale-[1.02] transition-all duration-200"
              >
                Report Phishing
              </Button>
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  )
}
