import { useEffect, useState } from "react";
import { useParams, useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import { Search, Filter, X } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import SiteHead from "@/components/SiteHead";

const Shop = ({ categories = [] }) => {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQ = searchParams.get("q") || "";

  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState(initialQ);
  const [activeQuery, setActiveQuery] = useState(initialQ);
  const [loading, setLoading] = useState(true);

  const activeCategory = categories.find((c) => c.slug === slug);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (slug) params.category = slug;
    if (activeQuery) params.q = activeQuery;
    axios
      .get("/products", { params })
      .then((r) => setProducts(r.data))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [slug, activeQuery]);

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveQuery(query.trim());
    if (query.trim()) {
      setSearchParams({ q: query.trim() });
    } else {
      setSearchParams({});
    }
  };

  const clearSearch = () => {
    setQuery("");
    setActiveQuery("");
    setSearchParams({});
  };

  return (
    <div data-testid="shop-page">
      <SiteHead
        title={
          activeCategory
            ? `${activeCategory.name} | Almacén Transformadores`
            : "Tienda | Almacén Transformadores"
        }
        description={
          activeCategory
            ? activeCategory.description
            : "Catálogo completo de materiales eléctricos: transformadores, breakers, cables, tubería y más."
        }
      />
      {/* Header */}
      <section className="bg-[#0B1F19] text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 mb-4">
            — Catálogo
          </div>
          <h1 className="font-display text-4xl lg:text-6xl tracking-tighter leading-[1]">
            {activeCategory ? activeCategory.name : "Tienda completa"}
          </h1>
          {activeCategory && (
            <p className="text-emerald-100/70 max-w-2xl mt-4 text-base lg:text-lg">
              {activeCategory.description}
            </p>
          )}
          {activeQuery && (
            <p className="text-emerald-100/70 mt-3">
              Resultados para: <span className="text-white font-semibold">"{activeQuery}"</span>
            </p>
          )}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Sidebar */}
          <aside className="lg:col-span-3" data-testid="shop-sidebar">
            <div className="sticky top-28 space-y-8">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Buscar producto..."
                  data-testid="shop-search-input"
                  className="w-full pl-9 pr-9 py-3 text-sm bg-white border border-slate-200 rounded-sm focus:outline-none focus:border-emerald-600"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                {activeQuery && (
                  <button
                    type="button"
                    onClick={clearSearch}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    data-testid="shop-clear-search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </form>

              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-slate-500 font-bold mb-4">
                  <Filter className="w-3.5 h-3.5" /> Categorías
                </div>
                <ul className="space-y-1">
                  <li>
                    <Link
                      to="/tienda"
                      data-testid="cat-filter-all"
                      className={`block px-3 py-2 text-sm transition-colors ${
                        !slug
                          ? "bg-emerald-700 text-white"
                          : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                      }`}
                    >
                      Todos los productos
                    </Link>
                  </li>
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link
                        to={`/tienda/${c.slug}`}
                        data-testid={`cat-filter-${c.slug}`}
                        className={`block px-3 py-2 text-sm transition-colors ${
                          slug === c.slug
                            ? "bg-emerald-700 text-white"
                            : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                        }`}
                      >
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>

          {/* Products grid */}
          <div className="lg:col-span-9">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <p className="text-sm text-slate-600" data-testid="shop-results-count">
                {loading ? "Cargando..." : `${products.length} producto${products.length === 1 ? "" : "s"}`}
              </p>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="bg-white border border-slate-200 animate-pulse">
                    <div className="aspect-[4/3] bg-slate-100" />
                    <div className="p-5 space-y-3">
                      <div className="h-4 bg-slate-100 w-3/4" />
                      <div className="h-3 bg-slate-100 w-full" />
                      <div className="h-3 bg-slate-100 w-1/2" />
                    </div>
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-slate-300" data-testid="shop-empty">
                <p className="font-display text-2xl text-slate-700 mb-2">Sin resultados</p>
                <p className="text-sm text-slate-500 mb-6">
                  No encontramos productos con esos criterios. Prueba otra categoría o término.
                </p>
                <Link
                  to="/tienda"
                  className="inline-block px-6 py-3 bg-emerald-700 text-white font-semibold hover:bg-emerald-800"
                >
                  Ver todo el catálogo
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
