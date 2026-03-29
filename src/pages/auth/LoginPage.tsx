import * as React from "react"
import { useNavigate } from "@tanstack/react-router"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

export function LoginPage() {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = React.useState(false)
  const [isRegister, setIsRegister] = React.useState(false)

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API network request
    setTimeout(() => {
      setIsLoading(false)
      toast.success(isRegister ? "Account created successfully!" : "Welcome back!", {
        description: "Redirecting to your command center...",
      })
      navigate({ to: "/app/dashboard" })
    }, 1500)
  }

  const handleGoogleAuth = () => {
    setIsLoading(true)
    setTimeout(() => {
      setIsLoading(false)
      toast.success("Authenticated with Google", {
        description: "Loading your dashboard...",
      })
      navigate({ to: "/app/dashboard" })
    }, 1200)
  }

  return (
    <div className="w-full">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          {isRegister ? "Create an account" : "Sign in"}
        </h2>
        <p className="text-slate-500 mt-2 text-sm">
          {isRegister ? "Start your autonomous hiring journey today." : "Welcome back! Enter your details to continue."}
        </p>
      </div>

      <form onSubmit={handleAuth} className="space-y-5">
        {isRegister && (
          <div className="space-y-1">
            <label className="text-sm font-semibold text-slate-700">Full Name</label>
            <input 
              type="text" 
              required
              placeholder="John Doe" 
              className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-400"
            />
          </div>
        )}
        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-700">Email</label>
          <input 
            type="email" 
            required
            placeholder="m@example.com" 
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-400"
          />
        </div>
        
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-700">Password</label>
            {!isRegister && (
              <a href="#" className="text-xs font-medium text-indigo-600 hover:text-indigo-800">Forgot password?</a>
            )}
          </div>
          <input 
            type="password" 
            required
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-400"
          />
        </div>

        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full h-11 bg-indigo-900 hover:bg-black text-white rounded-lg text-sm font-semibold transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
        >
          {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
          {isRegister ? "Create Account" : "Sign In"}
        </button>
      </form>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200"></div>
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-white px-2 text-slate-400 uppercase tracking-widest font-medium">Or continue with</span>
          </div>
        </div>

        <button 
          onClick={handleGoogleAuth}
          disabled={isLoading}
          className="mt-6 flex w-full h-11 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors"
        >
          <svg className="h-5 w-5" aria-hidden="true" viewBox="0 0 24 24">
            <path d="M12.0003 4.75C13.7703 4.75 15.3553 5.36002 16.6053 6.54998L20.0303 3.125C17.9502 1.19 15.2353 0 12.0003 0C7.31028 0 3.25527 2.69 1.28027 6.60998L5.27028 9.70498C6.21525 6.86002 8.87028 4.75 12.0003 4.75Z" fill="#EA4335" />
            <path d="M23.49 12.275C23.49 11.49 23.415 10.73 23.3 10H12V14.51H18.47C18.18 15.99 17.34 17.25 16.08 18.1L19.945 21.1C22.2 19.01 23.49 15.92 23.49 12.275Z" fill="#4285F4" />
            <path d="M5.26498 14.2949C5.02498 13.5699 4.88501 12.7999 4.88501 11.9999C4.88501 11.1999 5.01998 10.4299 5.26498 9.7049L1.275 6.60986C0.46 8.22986 0 10.0599 0 11.9999C0 13.9399 0.46 15.7699 1.28 17.3899L5.26498 14.2949Z" fill="#FBBC05" />
            <path d="M12.0004 24C15.2404 24 17.9654 22.935 19.9454 21.095L16.0804 18.095C15.0054 18.82 13.6204 19.245 12.0004 19.245C8.8704 19.245 6.21537 17.135 5.26537 14.29L1.27539 17.385C3.25539 21.31 7.3104 24 12.0004 24Z" fill="#34A853" />
          </svg>
          Google
        </button>
      </div>

      <p className="mt-8 text-center text-sm text-slate-500">
        {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
        <button 
          type="button" 
          className="font-semibold text-indigo-600 hover:text-indigo-800"
          onClick={() => setIsRegister(!isRegister)}
        >
          {isRegister ? "Log in" : "Sign up"}
        </button>
      </p>
    </div>
  )
}
