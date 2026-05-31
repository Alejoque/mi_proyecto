import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Search, Menu, X, Zap } from "lucide-react";

const navItems = [
  { to: "/", label: "Inicio" },
  { to: "/tienda", label: "Tienda" },
  { to: "/acerca", label: "Acerca de" },
  { to: "/contacto", label: "Contacto" },
];

const Navbar = ({ categories = [] }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/tienda?q=${encodeURIComponent(query.trim())}`);
      setQuery("");
      setOpen(false);
    }
  };

  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-xl bg-white/85 border-b border-slate-200"
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-3 group" data-testid="navbar-logo">
            <div className="relative w-10 h-10 bg-emerald-700 flex items-center justify-center rounded-sm group-hover:bg-emerald-800 transition-colors">
              <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
              <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-orange-500 rounded-full ring-2 ring-white" />
            </div>
            <div className="leading-none">
              <div className="font-display text-lg text-slate-900 tracking-tight">
                Almacén <span className="text-emerald-700">Transformadores</span>
              </div>
              <div className="text-[10px] tracking-[0.25em] uppercase text-slate-500 mt-0.5">
                Soluciones eléctricas · Medellín
              </div>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                data-testid={`nav-${item.label.toLowerCase().replace(/\s/g, "-")}`}
                className={({ isActive }) =>
                  `px-4 py-2 text-sm font-medium tracking-wide transition-colors ${
                    isActive
                      ? "text-emerald-800 border-b-2 border-emerald-700"
                      : "text-slate-700 hover:text-emerald-700 border-b-2 border-transparent"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Search + CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <form onSubmit={handleSearch} className="relative" data-testid="navbar-search-form">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar producto..."
                data-testid="navbar-search-input"
                className="w-56 pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:border-emerald-600 focus:bg-white transition-colors"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            </form>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 text-slate-700"
            onClick={() => setOpen(!open)}
            data-testid="mobile-menu-toggle"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden py-4 border-t border-slate-200" data-testid="mobile-menu">
            <form onSubmit={handleSearch} className="relative mb-4">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar producto..."
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:border-emerald-600"
                data-testid="mobile-search-input"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            </form>
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 text-sm font-medium ${
                      isActive
                        ? "bg-emerald-50 text-emerald-800"
                        : "text-slate-700 hover:bg-slate-50"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Promo strip */}
      <div className="bg-emerald-700 text-emerald-50 overflow-hidden">
        <div className="flex marquee-track whitespace-nowrap py-2 text-xs tracking-wider">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex shrink-0 items-center gap-12 px-6">
              <span>⚡ ENVÍOS A TODA COLOMBIA</span>
              <span>· PRODUCTOS CERTIFICADOS RETIE</span>
              <span>· ASESORÍA TÉCNICA GRATUITA</span>
              <span>· COTIZACIÓN INMEDIATA POR WHATSAPP</span>
              <span>· MÁS DE 8 CATEGORÍAS DISPONIBLES</span>
              <span>· DISTRIBUIDOR AUTORIZADO</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
