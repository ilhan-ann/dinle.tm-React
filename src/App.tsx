// src/App.tsx
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom'
import ClientLayout from './layouts/ClientLayout'
import AdminLayout from './layouts/AdminLayout'

// Client pages (заглушки)
const Home = () => <div>Home</div>
const Category = () => <div>Category</div>
const Song = () => <div>Song</div>
const Artist = () => <div>Artist</div>
const Search = () => <div>Search</div>
const Videos = () => <div>Videos</div>
const VideoShow = () => <div>VideoShow</div>
const Trends = () => <div>Trends</div>
const AboutUs = () => <div>AboutUs</div>
const Team = () => <div>Team</div>
const Contact = () => <div>Contact</div>

// Admin pages (заглушки)
const AdminLogin = () => <div>Admin Login</div>
const AdminDashboard = () => <div>Admin Dashboard</div>
const AdminCategories = () => <div>Admin Categories</div>
const AdminArtists = () => <div>Admin Artists</div>
const AdminSongs = () => <div>Admin Songs</div>
const AdminVideos = () => <div>Admin Videos</div>

// Защита админ-роутов
const AdminGuard = () => {
  const isAdmin = !!localStorage.getItem('admin_token')
  return isAdmin ? <Outlet /> : <Navigate to="/admin/login" replace />
}

// Редирект если уже залогинен
const GuestGuard = () => {
  const isAdmin = !!localStorage.getItem('admin_token')
  return isAdmin ? <Navigate to="/admin" replace /> : <Outlet />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Client — все страницы внутри layout */}
        <Route element={<ClientLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/category/:id" element={<Category />} />
          <Route path="/songs/:id" element={<Song />} />
          <Route path="/artist/:id" element={<Artist />} />
          <Route path="/search" element={<Search />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/videos/:id" element={<VideoShow />} />
          <Route path="/trends" element={<Trends />} />
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/team" element={<Team />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* Admin — гость */}
        <Route path="/admin" element={<GuestGuard />}>
          <Route path="login" element={<AdminLogin />} />
        </Route>

        {/* Admin — авторизован */}
        <Route path="/admin" element={<AdminGuard />}>
          <Route index element={<AdminDashboard />} />
          <Route path="categories" element={<AdminCategories />} />
          <Route path="artists" element={<AdminArtists />} />
          <Route path="songs" element={<AdminSongs />} />
          <Route path="videos" element={<AdminVideos />} />
        </Route>

      </Routes>
    </BrowserRouter>
  )
}