import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PublicLayout from './components/PublicLayout';
import RequireAuth from './components/RequireAuth';
import Home from './pages/Home';
import Cars from './pages/Cars';
import CarDetail from './pages/CarDetail';
import About from './pages/About';
import AdminLogin from './pages/admin/AdminLogin';
import AdminLayout from './pages/admin/AdminLayout';
import AdminCars from './pages/admin/AdminCars';
import AdminTestimonials from './pages/admin/AdminTestimonials';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/carros" element={<Cars />} />
          <Route path="/carros/:id" element={<CarDetail />} />
          <Route path="/sobre" element={<About />} />
        </Route>

        <Route path="/admin/login" element={<AdminLogin />} />
        <Route
          path="/admin"
          element={
            <RequireAuth>
              <AdminLayout />
            </RequireAuth>
          }
        >
          <Route index element={<AdminCars />} />
          <Route path="depoimentos" element={<AdminTestimonials />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
