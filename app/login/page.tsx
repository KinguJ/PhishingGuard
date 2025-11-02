import { LoginForm } from "@/components/login-form"
import { Shield } from "lucide-react"

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="flex items-center justify-center w-16 h-16 rounded-xl bg-primary/10 border border-primary/20">
            <Shield className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-balance">PhishGuard</h1>
          <p className="text-muted-foreground text-balance">Advanced email security and phishing detection</p>
        </div>

        <LoginForm />

        <p className="text-center text-sm text-muted-foreground">Protected by enterprise-grade security</p>
      </div>
    </div>
  )
}
