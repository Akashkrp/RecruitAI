import { Link, Outlet } from "@tanstack/react-router"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function MarketingLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-200 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          <div className="flex items-center gap-12">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-900 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">Rt</span>
              </div>
              <span className="font-bold text-xl tracking-tight hidden sm:block">Sovereign Recruit</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-500">
              <Link to="/product" className="hover:text-slate-900 transition-colors">Product</Link>
              <Link to="/pricing" className="hover:text-slate-900 transition-colors">Pricing</Link>
              <Link to="/blog" className="hover:text-slate-900 transition-colors">Blog</Link>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-4">
            <Link to="/auth/login" className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors">
              Log in
            </Link>
            <Link to="/auth/signup" className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold text-white bg-indigo-900 rounded-lg hover:bg-black transition-colors shadow-sm">
              Get Started
            </Link>
          </div>

          <button 
            className="md:hidden p-2 text-slate-600"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 shadow-xl py-6 px-6 flex flex-col gap-6 font-semibold">
            <Link to="/product" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 hover:text-slate-900 px-2">Product</Link>
            <Link to="/pricing" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 hover:text-slate-900 px-2">Pricing</Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 hover:text-slate-900 px-2">Blog</Link>
            
            <div className="h-px bg-slate-100 my-2" />
            
            <Link to="/auth/login" onClick={() => setMobileMenuOpen(false)} className="text-slate-600 hover:text-slate-900 px-2">Log in</Link>
            <Link to="/auth/signup" onClick={() => setMobileMenuOpen(false)} className="w-full text-center px-4 py-3 text-white bg-indigo-900 rounded-xl hover:bg-black transition-colors">
              Get Started
            </Link>
          </div>
        )}
      </nav>
      
      {/* Main content renders child routes (LandingView) */}
      <main className="flex-1 mt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 px-6">
        <div className="container mx-auto grid md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white/10 rounded-md flex items-center justify-center">
                <span className="text-white font-bold text-lg">Rt</span>
              </div>
              <span className="font-bold tracking-tight text-lg text-white">Sovereign Recruit</span>
            </div>
            <p className="text-sm text-slate-500 max-w-xs leading-relaxed">
              The ultimate recruitment command center for hyper-growth engineering teams.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm tracking-widest uppercase opacity-80">Products</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Autonomous Scraper</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Neural CRM</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Voice Agent</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Voice Cloning</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm tracking-widest uppercase opacity-80">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto mt-12 pt-8 border-t border-white/10 text-xs flex justify-between items-center">
          <p>© 2026 Sovereign Architect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
