import { RouterProvider, useRouter } from './context/RouterContext'
import Homepage from './pages/Homepage/index'
import LoginPage from './pages/LoginPage'
import { AppBar } from './components/AppBar'

const routes = {
  '/': Homepage,
  '/login': LoginPage,
}

function AppRoutes() {
  const { path } = useRouter()
  const Page = routes[path] ?? Homepage
  return <Page />
}

function App() {
  return (
    <RouterProvider>
      <AppBar />
      <AppRoutes />
    </RouterProvider>
  )
}

export default App
