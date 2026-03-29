import { Link, Outlet, useLocation } from "@tanstack/react-router"
import { LayoutDashboard, Users, Workflow, Briefcase, Calendar, MessageCircle, Search, Bell, HelpCircle } from "lucide-react"
import { cn } from "@/lib/utils"

export function AppLayout() {
  const location = useLocation()
  
  const navItems = [
    { label: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
    { label: "Candidates", href: "/app/candidates", icon: Users },
    { label: "Pipeline", href: "/app/pipeline", icon: Workflow },
    { label: "Jobs", href: "/app/jobs", icon: Briefcase },
    { label: "Interviews", href: "/app/interviews", icon: Calendar },
    { label: "WhatsApp", href: "/app/whatsapp", icon: MessageCircle },
  ]

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-[240px] flex-shrink-0 border-r border-slate-200 bg-white flex flex-col">
        {/* Brand */}
        <div className="h-16 flex items-center px-6 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-slate-900 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-lg">Rt</span>
            </div>
            <div>
              <h1 className="font-bold text-sm tracking-tight leading-tight">RecruitAI</h1>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide uppercase">Sovereign Architect</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location.pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-slate-100/80 text-slate-900" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                )}
              >
                <item.icon className={cn("w-[18px] h-[18px]", isActive ? "text-indigo-600" : "text-slate-400")} />
                {item.label}
              </Link>
            )
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="px-3 py-4 border-t border-slate-100 space-y-1">
          <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            <HelpCircle className="w-[18px] h-[18px] text-slate-400" />
            Support
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-slate-200 bg-white flex-shrink-0">
          <div className="max-w-md w-full ml-4">
             <div className="relative flex items-center w-full h-9 rounded-md bg-slate-100/80 px-3 text-sm focus-within:ring-1 focus-within:ring-slate-300">
                <Search className="w-4 h-4 text-slate-400 mr-2" />
                <input 
                  type="text" 
                  placeholder="Ask AI: Show me frontend devs in Mumbai..." 
                  className="bg-transparent border-none outline-none w-full placeholder:text-slate-500 font-medium text-slate-700 font-mono text-xs"
                />
             </div>
          </div>
          
          <div className="flex items-center gap-4">
             <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-slate-100 text-slate-600">
               <Bell className="w-5 h-5" />
             </button>
             <div className="w-8 h-8 rounded-full bg-indigo-100 border border-indigo-200 overflow-hidden flex items-center justify-center">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus`} alt="User" />
             </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-slate-50 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
