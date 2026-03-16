// src/layouts/ClientLayout.tsx
import { Outlet } from 'react-router-dom'
import Navbar from '../components/client/Navbar'
import Player from '../components/client/Player'
import Footer from '../components/client/Footer'

export default function ClientLayout() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingBottom: '90px' }}>
      <Navbar />
      <Player />
      <div style={{ flex: 1 }}>
        <Outlet />  {/* вместо @yield('content') */}
      </div>
      <Footer />
    </div>
  )
}