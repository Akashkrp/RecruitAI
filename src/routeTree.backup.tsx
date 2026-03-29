import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router'
import { LandingView } from './views/LandingView'

const rootRoute = createRootRoute({
  component: () => (
    <div style={{ padding: '20px', border: '5px solid red' }}>
      <h1>Router is Working</h1>
      <Outlet />
    </div>
  )
})

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: () => <div>Index Route Hello World</div>,
})

export const routeTree = rootRoute.addChildren([indexRoute])
