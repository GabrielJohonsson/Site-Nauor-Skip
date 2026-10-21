import { Outlet } from 'react-router-dom'
import { Footer } from './nauor/Footer'
import { Navigation } from './nauor/Navigation'

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#F4F6F4]">
      <Navigation />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
