export interface Email {
  id: string
  sender: string
  senderEmail: string
  subject: string
  preview: string
  fullContent: string
  timestamp: string
  riskScore: number
  riskLevel: "high" | "medium" | "low"
  hasAttachment: boolean
  isRead: boolean
  isSaved?: boolean
  attachments?: Array<{
    name: string
    size: string
    type: string
  }>
}

export const mockEmails: Email[] = [
  {
    id: "1",
    sender: "PayPal Security",
    senderEmail: "security@paypa1.com",
    subject: "Urgent: Verify your account immediately",
    preview: "Your account has been temporarily suspended. Click here to verify...",
    fullContent:
      "Dear valued customer,\n\nYour PayPal account has been temporarily suspended due to unusual activity. To restore access, please verify your identity immediately by clicking the link below.\n\nThis is an urgent matter and your account will be permanently closed if not verified within 24 hours.\n\nClick here to verify: http://paypa1-secure.com/verify\n\nThank you,\nPayPal Security Team",
    timestamp: "2 min ago",
    riskScore: 92,
    riskLevel: "high",
    hasAttachment: false,
    isRead: false,
    isSaved: false,
  },
  {
    id: "2",
    sender: "Amazon Services",
    senderEmail: "no-reply@amazon.com",
    subject: "Your order has been shipped",
    preview: "Your order #123-4567890-1234567 has been shipped and will arrive...",
    fullContent:
      "Hello,\n\nGood news! Your order has been shipped and is on its way.\n\nOrder Number: 123-4567890-1234567\nExpected Delivery: December 28, 2024\n\nYou can track your package using the link in the attached shipping confirmation.\n\nThank you for shopping with Amazon!\n\nBest regards,\nAmazon Customer Service",
    timestamp: "1 hour ago",
    riskScore: 15,
    riskLevel: "low",
    hasAttachment: true,
    isRead: false,
    isSaved: false,
    attachments: [
      {
        name: "shipping-confirmation.pdf",
        size: "245 KB",
        type: "application/pdf",
      },
    ],
  },
  {
    id: "3",
    sender: "IT Department",
    senderEmail: "it@company-support.net",
    subject: "Password Reset Required",
    preview: "As part of our security update, all employees must reset their passwords...",
    fullContent:
      "Dear Employee,\n\nAs part of our quarterly security update, all employees are required to reset their passwords.\n\nPlease click the link below to update your password:\nhttp://company-support.net/reset\n\nThis must be completed by end of day.\n\nIT Department",
    timestamp: "3 hours ago",
    riskScore: 68,
    riskLevel: "medium",
    hasAttachment: false,
    isRead: true,
    isSaved: false,
  },
  {
    id: "4",
    sender: "Microsoft Account Team",
    senderEmail: "account-security@microsoft.com",
    subject: "Unusual sign-in activity",
    preview: "We detected an unusual sign-in to your Microsoft account from...",
    fullContent:
      "Hi there,\n\nWe detected an unusual sign-in to your Microsoft account from a new device in San Francisco, CA.\n\nIf this was you, you can safely ignore this email. If not, please secure your account immediately.\n\nSign-in details:\nLocation: San Francisco, CA\nDevice: Windows PC\nTime: December 25, 2024 at 2:30 PM PST\n\nBest regards,\nMicrosoft Account Team",
    timestamp: "5 hours ago",
    riskScore: 25,
    riskLevel: "low",
    hasAttachment: false,
    isRead: true,
    isSaved: false,
  },
  {
    id: "5",
    sender: "Bank of America",
    senderEmail: "alerts@bankofamerica-secure.com",
    subject: "Suspicious activity detected",
    preview: "We've detected suspicious activity on your account ending in 4532...",
    fullContent:
      "URGENT ALERT\n\nWe have detected suspicious activity on your Bank of America account ending in 4532.\n\nA transaction of $2,450.00 was attempted from an unrecognized location.\n\nTo prevent unauthorized access, please verify your identity immediately:\nhttp://bankofamerica-secure.com/verify\n\nFailure to verify within 12 hours will result in account suspension.\n\nBank of America Fraud Prevention",
    timestamp: "Yesterday",
    riskScore: 85,
    riskLevel: "high",
    hasAttachment: true,
    isRead: false,
    isSaved: false,
    attachments: [
      {
        name: "fraud-alert.pdf",
        size: "156 KB",
        type: "application/pdf",
      },
    ],
  },
  {
    id: "6",
    sender: "LinkedIn",
    senderEmail: "notifications@linkedin.com",
    subject: "You have 3 new connection requests",
    preview: "Sarah Johnson, Michael Chen, and 1 other want to connect with you...",
    fullContent:
      "Hi,\n\nYou have new connection requests on LinkedIn:\n\n• Sarah Johnson - Product Manager at Tech Corp\n• Michael Chen - Software Engineer at StartupXYZ\n• Emma Wilson - UX Designer at Creative Agency\n\nView and respond to these requests on LinkedIn.\n\nBest,\nThe LinkedIn Team",
    timestamp: "Yesterday",
    riskScore: 10,
    riskLevel: "low",
    hasAttachment: false,
    isRead: true,
    isSaved: false,
  },
  {
    id: "7",
    sender: "Apple Support",
    senderEmail: "support@apple-id-verify.com",
    subject: "Your Apple ID has been locked",
    preview: "Your Apple ID was locked for security reasons. Unlock it now...",
    fullContent:
      "Dear Apple Customer,\n\nYour Apple ID has been locked due to multiple failed login attempts.\n\nTo unlock your account, please verify your identity:\nhttp://apple-id-verify.com/unlock\n\nIf you do not unlock your account within 24 hours, it will be permanently disabled.\n\nApple Support Team",
    timestamp: "2 days ago",
    riskScore: 88,
    riskLevel: "high",
    hasAttachment: false,
    isRead: false,
    isSaved: false,
  },
  {
    id: "8",
    sender: "Netflix",
    senderEmail: "info@netflix.com",
    subject: "Your monthly statement is ready",
    preview: "Your Netflix statement for December 2024 is now available...",
    fullContent:
      "Hello,\n\nYour Netflix monthly statement is ready to view.\n\nBilling Period: December 1-31, 2024\nAmount Charged: $15.99\nNext Billing Date: January 1, 2025\n\nThank you for being a Netflix member!\n\nThe Netflix Team",
    timestamp: "2 days ago",
    riskScore: 12,
    riskLevel: "low",
    hasAttachment: false,
    isRead: true,
    isSaved: false,
  },
]

export function getEmailById(id: string): Email | undefined {
  return mockEmails.find((email) => email.id === id)
}

export function getEmailsByRiskLevel(level: "high" | "medium" | "low" | "all"): Email[] {
  if (level === "all") return mockEmails
  return mockEmails.filter((email) => email.riskLevel === level)
}

export function searchEmails(query: string): Email[] {
  const lowerQuery = query.toLowerCase()
  return mockEmails.filter(
    (email) =>
      email.sender.toLowerCase().includes(lowerQuery) ||
      email.subject.toLowerCase().includes(lowerQuery) ||
      email.preview.toLowerCase().includes(lowerQuery) ||
      email.senderEmail.toLowerCase().includes(lowerQuery),
  )
}

export function toggleSaveEmail(id: string): void {
  const email = mockEmails.find((e) => e.id === id)
  if (email) {
    email.isSaved = !email.isSaved
  }
}

export function getSavedEmails(): Email[] {
  return mockEmails.filter((email) => email.isSaved)
}

export function isEmailSaved(id: string): boolean {
  const email = mockEmails.find((e) => e.id === id)
  return email?.isSaved || false
}
