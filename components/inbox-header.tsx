"use client"

import { useRouter, usePathname } from "next/navigation"
import { Shield, Bell, Settings, LogOut, Mail, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"

export function InboxHeader() {
  const router = useRouter()
  const pathname = usePathname()

  const handleLogout = () => {
    router.push("/login")
  }

  return (
    <header className="flex items-center justify-between border-b border-border bg-card px-6 py-4">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <Shield className="h-6 w-6 text-primary" />
          <h1 className="text-xl font-semibold text-foreground">PhishGuard</h1>
        </div>

        <nav className="flex items-center gap-2">
          <Button
            variant={pathname === "/inbox" ? "default" : "ghost"}
            size="sm"
            onClick={() => router.push("/inbox")}
            className={cn(
              "gap-2 transition-all duration-200",
              pathname !== "/inbox" && "hover:bg-accent hover:scale-[1.05]",
            )}
          >
            <Mail className="h-4 w-4" />
            Inbox
          </Button>
          <Button
            variant={pathname === "/saved" ? "default" : "ghost"}
            size="sm"
            onClick={() => router.push("/saved")}
            className={cn(
              "gap-2 transition-all duration-200",
              pathname !== "/saved" && "hover:bg-accent hover:scale-[1.05]",
            )}
          >
            <Bookmark className="h-4 w-4" />
            Saved
          </Button>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="hover:bg-accent hover:scale-110 transition-all duration-200">
          <Bell className="h-5 w-5" />
        </Button>
        <Button variant="ghost" size="icon" className="hover:bg-accent hover:scale-110 transition-all duration-200">
          <Settings className="h-5 w-5" />
        </Button>
        <Avatar className="h-8 w-8 cursor-pointer hover:ring-2 hover:ring-primary transition-all duration-200">
          <AvatarFallback className="bg-primary text-primary-foreground text-sm">JD</AvatarFallback>
        </Avatar>
        <Button
          variant="ghost"
          size="icon"
          onClick={handleLogout}
          className="hover:bg-accent hover:scale-110 transition-all duration-200"
        >
          <LogOut className="h-5 w-5" />
        </Button>
      </div>
    </header>
  )
}
