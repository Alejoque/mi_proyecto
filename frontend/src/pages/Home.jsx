import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle, Zap, ShieldCheck, Truck, Award } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";
import CategoryCard from "@/components/CategoryCard";
import ProductCard from "@/components/ProductCard";
import SiteHead from "@/components/SiteHead";
import { buildWhatsappLink } from "@/App";

const HERO_BG =
  "https://customer-assets.emergentagent.com/job_transfo-shop/artifacts/8l2j3tbx_banner%20inicio.jpeg";

const stats = [
  { value: "8+", label: "Categorías" },
  { value: "500+", label: "Referencias" },
  { value: "15", label: "Años de servicio" },
  { value: "RETIE", label: "Productos certificados" },
];

const valueProps = [
  { Icon: Zap, title: "Energía confiable", desc: "Equipos certificados para uso continuo en proyectos eléctricos." },
  { Icon: ShieldCheck, title: "Garantía técnica", desc: "Productos con respaldo de fabricantes reconocidos." },
  { Icon: Truck, title: "Despacho nacional", desc: "Envíos a todo el territorio colombiano con embalaje seguro." },
  { Icon: Award, title: "Asesoría experta", desc: "Recomendación técnica para cada tipo de instalación." },
];

const Home = ({ categories = [] }) => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    axios
      .get("/products", { params: { featured: true } })
      .then((r) => setFeatured(r.data.slice(0, 6)))
      .catch((e) => console.error(e));
  }, []);

  return (
    <div data-testid="home-page">
      <SiteHead
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Store",
          name: "Almacén Transformadores",
          image: HERO_BG,
          url: typeof window !== "undefined" ? window.location.origin : "",
          telephone: "+573194660493",
          email: "almacentransformadores@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Calle 52A #56-42",
            addressLocality: "Medellín",
            addressRegion: "Antioquia",
            addressCountry: "CO",
          },
          openingHours: "Mo-Fr 08:00-18:00, Sa 08:00-14:00",
          description:
            "Distribuidor de materiales eléctricos: transformadores, breakers, cables, tubería y equipos certificados.",
        }}
      />
      {/* HERO */}
      <section className="relative bg-[#0B1F19] text-white overflow-hidden">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage: `url(${HERO_BG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            mixBlendMode: "luminosity",
          }}
        />
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F19] via-[#0B1F19]/95 to-[#0B1F19]/40" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 reveal">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-emerald-400/30 bg-emerald-500/10 text-emerald-300 text-xs font-mono tracking-widest uppercase mb-8">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                Distribuidor eléctrico · Medellín
              </div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tighter mb-6">
                Materiales eléctricos
                <br />
                <span className="text-emerald-400">para profesionales</span>
                <br />
                que no aceptan fallas.
              </h1>
              <p className="text-base lg:text-lg text-emerald-100/70 max-w-xl leading-relaxed mb-10">
                Transformadores, breakers, cableado y soluciones completas para
                instalaciones residenciales, comerciales e industriales. Cotice
                con un experto y reciba su pedido en cualquier ciudad de Colombia.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  to="/tienda"
                  data-testid="hero-shop-btn"
                  className="group inline-flex items-center gap-2 px-7 py-4 bg-white text-emerald-900 font-bold tracking-wide hover:bg-emerald-50 transition-colors"
                >
                  Explorar catálogo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={buildWhatsappLink(
                    "Hola, quiero solicitar una cotización de productos eléctricos."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="hero-whatsapp-btn"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-[#25D366] hover:bg-[#1ebe57] text-black font-bold tracking-wide transition-colors"
                >
                  <MessageCircle className="w-4 h-4" fill="currentColor" />
                  Pedir cotización
                </a>
              </div>
            </div>

            {/* Hero numeric panel */}
            <div className="lg:col-span-5 reveal">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8">
                <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 mb-6">
                  // Almacén Transformadores · 2025
                </div>
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((s) => (
                    <div key={s.label} className="border-l-2 border-emerald-500 pl-4 py-2">
                      <div className="font-display text-4xl text-white tracking-tight">
                        {s.value}
                      </div>
                      <div className="text-xs uppercase tracking-wider text-emerald-200/60 mt-1">
                        {s.label}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-white/10 text-sm text-emerald-100/70">
                  <span className="text-emerald-400 font-semibold">RETIE · ICONTEC</span>
                  {" — "}Productos avalados por la normativa eléctrica colombiana.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="border-y border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-slate-200">
            {valueProps.map(({ Icon, title, desc }) => (
              <div key={title} className="p-6 lg:p-8">
                <Icon className="w-7 h-7 text-emerald-700 mb-4" strokeWidth={1.75} />
                <h3 className="font-display text-base lg:text-lg text-slate-900 mb-1">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-24 lg:py-32" data-testid="categories-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-end mb-12">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-700 mb-4">
                — Catálogo por categoría
              </div>
              <h2 className="font-display text-4xl lg:text-5xl tracking-tight text-slate-900 leading-[1.05]">
                Todo lo que tu instalación
                <br />
                <span className="text-emerald-700">eléctrica necesita.</span>
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-slate-600 leading-relaxed">
                Ocho líneas de producto cuidadosamente seleccionadas para abastecer
                proyectos residenciales, comerciales e industriales con materiales
                certificados y soporte técnico.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map((c, i) => (
              <CategoryCard key={c.slug} category={c} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="py-24 lg:py-32 bg-slate-50 border-y border-slate-200" data-testid="featured-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-700 mb-4">
                — Más solicitados
              </div>
              <h2 className="font-display text-4xl lg:text-5xl tracking-tight text-slate-900 leading-[1.05]">
                Productos destacados
              </h2>
            </div>
            <Link
              to="/tienda"
              className="inline-flex items-center gap-2 text-sm font-bold tracking-wider uppercase text-emerald-700 hover:text-emerald-900"
              data-testid="see-all-products-link"
            >
              Ver todos los productos <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA QUOTE */}
      <section className="py-24 lg:py-32 bg-emerald-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-200 mb-4">
                — Asesoría sin costo
              </div>
              <h2 className="font-display text-4xl lg:text-6xl tracking-tighter leading-[0.95] mb-6">
                ¿Tienes un proyecto eléctrico?
                <br />
                <span className="text-emerald-200">Cotiza con nosotros.</span>
              </h2>
              <p className="text-emerald-100/90 text-lg max-w-2xl mb-8">
                Envíanos tu lista de materiales, planos o requerimientos y un asesor
                técnico te responderá con la cotización en menos de 24 horas hábiles.
              </p>
              <a
                href={buildWhatsappLink(
                  "Hola, tengo un proyecto y necesito cotizar materiales eléctricos."
                )}
                target="_blank"
                rel="noreferrer"
                data-testid="cta-whatsapp-btn"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1ebe57] text-black font-bold tracking-wide transition-colors"
              >
                <MessageCircle className="w-5 h-5" fill="currentColor" />
                Pedir cotización por WhatsApp
              </a>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-emerald-400/40 bg-white/5 backdrop-blur p-8">
                <div className="font-mono text-xs tracking-widest uppercase text-emerald-200 mb-4">
                  Contacto directo
                </div>
                <div className="space-y-5">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-emerald-200/70">
                      WhatsApp
                    </div>
                    <a
                      href="https://wa.me/573194660493"
                      className="font-display text-2xl text-white hover:text-emerald-200"
                    >
                      +57 319 466 0493
                    </a>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-emerald-200/70">
                      Correo
                    </div>
                    <a
                      href="mailto:almacentransformadores@gmail.com"
                      className="text-base text-white hover:text-emerald-200 break-all"
                    >
                      almacentransformadores@gmail.com
                    </a>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-emerald-200/70">
                      Visítanos
                    </div>
                    <div className="text-base text-white">
                      Calle 52A #56-42, Medellín
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
