import { useEffect, useState } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Toaster } from "sonner";
import { HelmetProvider } from "react-helmet-async";

import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsappFab from "@/components/WhatsappFab";

import Home from "@/pages/Home";
import Shop from "@/pages/Shop";
import ProductDetail from "@/pages/ProductDetail";
import About from "@/pages/About";
import Contact from "@/pages/Contact";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
export const API = `${BACKEND_URL}/api`;
export const WHATSAPP_NUMBER = "+573194660493";

export const buildWhatsappLink = (text) =>
  `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}?text=${encodeURIComponent(text)}`;

export const resolveImageUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("/api/")) return `${BACKEND_URL}${url}`;
  return url;
};

axios.defaults.baseURL = API;

function App() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios.get("/categories").then((r) => setCategories(r.data)).catch(() => {});
  }, []);

  return (
    <div className="App bg-[#FAFAFA] text-slate-900">
      <HelmetProvider>
        <BrowserRouter>
          <TopBar />
          <Navbar categories={categories} />
          <main className="min-h-[60vh]">
            <Routes>
              <Route path="/" element={<Home categories={categories} />} />
              <Route path="/tienda" element={<Shop categories={categories} />} />
              <Route path="/tienda/:slug" element={<Shop categories={categories} />} />
              <Route path="/producto/:id" element={<ProductDetail />} />
              <Route path="/acerca" element={<About />} />
              <Route path="/contacto" element={<Contact />} />
            </Routes>
          </main>
          <Footer categories={categories} />
          <WhatsappFab />
          <Toaster position="top-right" richColors />
        </BrowserRouter>
      </HelmetProvider>
    </div>
  );
}

export default App;
