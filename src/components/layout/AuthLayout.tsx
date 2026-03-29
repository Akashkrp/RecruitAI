import { Outlet, Link } from "@tanstack/react-router"

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center justify-center mb-6">
            <div className="w-10 h-10 bg-indigo-900 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-900/20">
              <span className="text-white font-bold text-xl">Rt</span>
            </div>
          </Link>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Sovereign Recruit</h1>
        </div>
        <div className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
