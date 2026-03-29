import { createRootRoute, createRoute, Outlet } from '@tanstack/react-router'

// Layouts
import { AppLayout } from './components/layout/AppLayout'
import { MarketingLayout } from './components/layout/MarketingLayout'
import { AuthLayout } from './components/layout/AuthLayout'

// Marketing Pages
import { LandingPage } from './pages/marketing/LandingPage'
import { ProductPage } from './pages/marketing/ProductPage'
import { PricingPage } from './pages/marketing/PricingPage'
import { BlogPage } from './pages/marketing/BlogPage'
import { BlogPostPage } from './pages/marketing/BlogPostPage'

// Auth Pages
import { LoginPage } from './pages/auth/LoginPage'
import { SignupPage } from './pages/auth/SignupPage'
import { OnboardingPage } from './pages/auth/OnboardingPage'

// App Pages
import { DashboardPage } from './pages/app/DashboardPage'
import { CandidatesPage } from './pages/app/CandidatesPage'
import { CandidateDetailsPage } from './pages/app/CandidateDetailsPage'
import { JobsPage } from './pages/app/JobsPage'
import { WhatsAppPage } from './pages/app/WhatsAppPage'
import { ScreenerPage } from './pages/app/ScreenerPage'
import { AnalyticsPage } from './pages/app/AnalyticsPage'
import { SettingsPage } from './pages/app/SettingsPage'

// Dev Playground
import { ComponentPlayground } from './pages/dev/ComponentPlayground'

// 1. Root Route
const rootRoute = createRootRoute({
  component: () => <Outlet />
})

// 2. Marketing Shell (/, /product, /pricing, /blog)
const marketingLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'marketing-shell',
  component: MarketingLayout,
})

const indexRoute = createRoute({
  getParentRoute: () => marketingLayoutRoute,
  path: '/',
  component: LandingPage,
})
const productRoute = createRoute({
  getParentRoute: () => marketingLayoutRoute,
  path: '/product',
  component: ProductPage,
})
const pricingRoute = createRoute({
  getParentRoute: () => marketingLayoutRoute,
  path: '/pricing',
  component: PricingPage,
})
const blogRoute = createRoute({
  getParentRoute: () => marketingLayoutRoute,
  path: '/blog',
  component: BlogPage,
})
const blogPostRoute = createRoute({
  getParentRoute: () => marketingLayoutRoute,
  path: '/blog/$slug',
  component: BlogPostPage,
})

// 3. Auth Shell (/auth/...)
const authLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'auth-shell',
  component: AuthLayout,
})
const loginRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: '/auth/login',
  component: LoginPage,
})
const signupRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: '/auth/signup',
  component: SignupPage,
})
const onboardingRoute = createRoute({
  getParentRoute: () => authLayoutRoute,
  path: '/auth/onboarding',
  component: OnboardingPage,
})

// 4. App Shell (Protected dashboard routes with sidebar)
const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app-shell',
  component: AppLayout,
})

const dashboardRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/app/dashboard',
  component: DashboardPage,
})
const candidatesRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/app/candidates',
  component: CandidatesPage,
})
const candidateDetailsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/app/candidates/$id',
  component: CandidateDetailsPage,
})
const jobsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/app/jobs',
  component: JobsPage,
})
const whatsappRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/app/whatsapp',
  component: WhatsAppPage,
})
const screenerRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/app/screener',
  component: ScreenerPage,
})
const analyticsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/app/analytics',
  component: AnalyticsPage,
})
const settingsRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/app/settings',
  component: SettingsPage,
})

// Dev Playground Route
const devRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dev',
  component: ComponentPlayground,
})

export const routeTree = rootRoute.addChildren([
  marketingLayoutRoute.addChildren([
    indexRoute, productRoute, pricingRoute, blogRoute, blogPostRoute
  ]),
  authLayoutRoute.addChildren([
    loginRoute, signupRoute, onboardingRoute
  ]),
  appLayoutRoute.addChildren([
    dashboardRoute, candidatesRoute, candidateDetailsRoute,
    jobsRoute, whatsappRoute, screenerRoute, analyticsRoute, settingsRoute
  ]),
  devRoute,
])
