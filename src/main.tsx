import React, { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { RouterProvider, createRouter } from "@tanstack/react-router"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { Toaster } from "sonner"
import "./styles/globals.css"
import { routeTree } from "./routeTree"

const queryClient = new QueryClient()

const router = createRouter({ 
  routeTree,
  defaultNotFoundComponent: () => <div className="p-4 text-red-500 font-bold">Route Not Found (Debug)</div>
})

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router
  }
}

const rootElement = document.getElementById("root")!
if (!rootElement.innerHTML) {
  const root = createRoot(rootElement)
  root.render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toaster position="bottom-right" richColors />
      </QueryClientProvider>
    </StrictMode>
  )
}
