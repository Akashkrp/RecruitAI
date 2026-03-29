import { useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { Checkbox } from "@/components/ui/checkbox"
import { Download, MoreHorizontal, MessageSquare, Phone, CheckCircle2 } from "lucide-react"

type Candidate = {
  id: string
  name: string
  email: string
  role: string
  source: string
  sourceType: "LinkedIn" | "Referral" | "Indeed"
  matchScore: number
  status: "SCREENING" | "INTERVIEW" | "REJECTED" | "ONBOARDED"
  avatarUrl: string
}

const data: Candidate[] = [
  {
    id: "1",
    name: "Elena Rodriguez",
    email: "elena.rod@example.com",
    role: "Senior Product Designer",
    source: "LinkedIn",
    sourceType: "LinkedIn",
    matchScore: 94,
    status: "INTERVIEW",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena",
  },
  {
    id: "2",
    name: "Marcus Thorne",
    email: "m.thorne@techflow.io",
    role: "Lead DevOps Engineer",
    source: "Referral",
    sourceType: "Referral",
    matchScore: 88,
    status: "SCREENING",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Marcus",
  },
  {
    id: "3",
    name: "Sarah Jenkins",
    email: "s.jenkins@cloudsys.com",
    role: "Fullstack Developer",
    source: "Indeed",
    sourceType: "Indeed",
    matchScore: 72,
    status: "REJECTED",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
  },
  {
    id: "4",
    name: "Alex Nguyen",
    email: "alex.n@freelance.com",
    role: "UX Researcher",
    source: "LinkedIn",
    sourceType: "LinkedIn",
    matchScore: 91,
    status: "INTERVIEW",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
  },
  {
    id: "5",
    name: "Claire Montgomery",
    email: "claire.m@designhouse.co",
    role: "VP of Marketing",
    source: "Referral",
    sourceType: "Referral",
    matchScore: 97,
    status: "SCREENING",
    avatarUrl: "https://api.dicebear.com/7.x/avataaars/svg?seed=Claire",
  },
]

export function CandidatesPage() {
  const [rowSelection, setRowSelection] = useState({})

  const table = useReactTable({
    data,
    columns: [
      {
        id: "select",
        header: ({ table }) => (
          <Checkbox
            checked={table.getIsAllPageRowsSelected()}
            onCheckedChange={(value: any) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all"
            className="border-slate-300"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value: any) => row.toggleSelected(!!value)}
            aria-label="Select row"
            className="border-slate-300"
          />
        ),
        enableSorting: false,
        enableHiding: false,
      },
      {
        accessorKey: "name",
        header: "CANDIDATE NAME",
        cell: ({ row }) => {
          return (
            <div className="flex items-center gap-3 py-1">
              <div className="w-9 h-9 rounded-full bg-slate-100 overflow-hidden border border-slate-200">
                <img src={row.original.avatarUrl} alt={row.original.name} />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-slate-900">{row.original.name}</span>
                <span className="text-xs text-slate-500">{row.original.email}</span>
              </div>
            </div>
          )
        },
      },
      {
        accessorKey: "role",
        header: "ROLE",
        cell: ({ row }) => <span className="text-sm font-medium text-slate-700">{row.getValue("role")}</span>,
      },
      {
        accessorKey: "source",
        header: "SOURCE",
        cell: ({ row }) => {
          const type = row.original.sourceType
          return (
            <div className="flex items-center gap-1.5 text-sm text-slate-600">
              <span className="text-slate-400">
                {/* Minimal placeholder icons based on type */}
                {type === "LinkedIn" && "in"}
                {type === "Referral" && "🔗"}
                {type !== "LinkedIn" && type !== "Referral" && "📄"}
              </span>
              {row.getValue("source")}
            </div>
          )
        },
      },
      {
        accessorKey: "matchScore",
        header: "MATCH SCORE",
        cell: ({ row }) => {
          const score = parseInt(row.getValue("matchScore") as string)
          return (
            <span className="text-sm font-semibold text-slate-900">
              {score}%
            </span>
          )
        },
      },
      {
        accessorKey: "status",
        header: "STATUS",
        cell: ({ row }) => {
          const status = row.getValue("status") as string
          
          let colorClass = "bg-slate-100 text-slate-600"
          if (status === "INTERVIEW") colorClass = "bg-indigo-50 text-indigo-700 border-indigo-200"
          if (status === "SCREENING") colorClass = "bg-purple-50 text-purple-700 border-purple-200"
          if (status === "REJECTED") colorClass = "bg-red-50 text-red-700 border-red-200"

          return (
            <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider border ${colorClass}`}>
              {status}
            </span>
          )
        },
      },
      {
        id: "actions",
        enableHiding: false,
        cell: () => {
          return (
            <button className="text-slate-400 hover:text-slate-600">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          )
        },
      },
    ],
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
    state: {
      rowSelection,
    },
  })

  return (
    <div className="flex flex-col h-full bg-slate-50">
      <div className="flex items-end justify-between mb-6 pt-2">
        <div>
          <h2 className="text-[28px] font-bold tracking-tight text-slate-900 leading-tight">Candidates</h2>
          <p className="text-slate-500 text-sm mt-1">Manage and evaluate your talent pool. Currently viewing 1,248 active applications across all pipelines.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-sm font-medium rounded-md shadow-sm text-slate-700 hover:bg-slate-50 transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="flex gap-6 flex-1 items-start">
        {/* Quick Filters Sidebar */}
        <div className="w-[280px] flex-shrink-0 flex flex-col gap-4">
          <div className="bg-indigo-50/50 rounded-xl border border-indigo-100 p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">Quick Filters</h3>
            
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Source</label>
                <select className="w-full bg-white border border-slate-200 rounded-md text-sm p-2 text-slate-700 outline-none focus:border-indigo-500">
                  <option>All Sources</option>
                  <option>LinkedIn</option>
                  <option>Referral</option>
                  <option>Website</option>
                </select>
              </div>
              
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Minimum Score</label>
                <div className="pt-2">
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 w-[60%] rounded-full"></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold text-indigo-500 mt-2">
                    <span>0</span>
                    <span className="text-slate-400">100</span>
                  </div>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-semibold text-slate-700 mb-2 block">Location</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox className="border-indigo-300 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600" />
                    <span className="text-sm text-slate-600">Remote Only</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <Checkbox className="border-indigo-300 data-[state=checked]:bg-indigo-600 data-[state=checked]:border-indigo-600" />
                    <span className="text-sm text-slate-600">North America</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
          
          {/* Talent Insights Card */}
          <div className="bg-slate-700 rounded-xl p-5 text-white shadow-sm pb-8">
            <h3 className="text-sm font-bold mb-2">Talent Insights</h3>
            <p className="text-xs text-slate-300 leading-relaxed">Match scores are currently trending 12% higher for Senior Engineering roles this week.</p>
          </div>
        </div>

        {/* Data Table Area */}
        <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden flex flex-col relative">
          <div className="overflow-x-auto select-none">
            <table className="w-full text-left border-collapse">
              <thead>
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id} className="border-b border-slate-100 bg-slate-50/50">
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="py-3 px-4 text-xs font-bold text-slate-600 tracking-wider whitespace-nowrap"
                        style={{ width: header.getSize() !== 150 ? header.getSize() : 'auto' }}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext()
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody>
                {table.getRowModel().rows?.length ? (
                  table.getRowModel().rows.map((row) => (
                    <tr
                      key={row.id}
                      data-state={row.getIsSelected() && "selected"}
                      className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors group"
                    >
                      {row.getVisibleCells().map((cell) => (
                        <td key={cell.id} className="py-2.5 px-4 align-middle">
                          {flexRender(cell.column.columnDef.cell, cell.getContext())}
                        </td>
                      ))}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={table.getAllColumns().length} className="h-24 text-center">
                      No results.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          
          <div className="p-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-medium bg-slate-50/30">
            <span>Showing 1-10 of 1,248</span>
            <div className="flex gap-1">
              <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-400">&lt;</button>
              <button className="w-7 h-7 flex items-center justify-center rounded bg-slate-700 text-white shadow-sm font-semibold">1</button>
              <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold">2</button>
              <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold">3</button>
              <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold">...</button>
              <button className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 bg-white hover:bg-slate-50 text-slate-400">&gt;</button>
            </div>
          </div>

          {/* Floating Actions Panel (simulated) */}
          {Object.keys(rowSelection).length > 0 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white shadow-xl shadow-slate-200/50 border border-slate-200 rounded-full px-6 py-3 flex items-center gap-4 animate-in slide-in-from-bottom-5">
               <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
                 <span className="flex items-center gap-2 text-sm font-bold text-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                    {Object.keys(rowSelection).length} 
                    <span className="font-medium text-slate-500">Selected</span>
                 </span>
               </div>
               <button className="w-10 h-10 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 flex justify-center items-center transition-colors">
                  <MessageSquare className="w-4 h-4" />
               </button>
               <button className="w-10 h-10 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 flex justify-center items-center transition-colors">
                  <Phone className="w-4 h-4" />
               </button>
               <button className="w-10 h-10 rounded-full bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 flex justify-center items-center transition-colors">
                  <CheckCircle2 className="w-4 h-4" />
               </button>
               <button className="ml-2 bg-slate-700 hover:bg-slate-800 text-white px-5 py-2.5 rounded-full text-xs font-bold tracking-tight shadow-sm transition-colors">
                 QUICK ACTION
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
