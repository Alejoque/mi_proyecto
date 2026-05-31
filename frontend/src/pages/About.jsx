import { Link } from "react-router-dom";
import { ArrowRight, Target, Eye, Heart, Briefcase } from "lucide-react";
import SiteHead from "@/components/SiteHead";

const STORE_INTERIOR =
  "https://customer-assets.emergentagent.com/job_transfo-shop/artifacts/7ji7iuqm_Inicio.jpeg";
const STORE_BUILDING =
  "https://customer-assets.emergentagent.com/job_transfo-shop/artifacts/bjf54bbj_Inicio%203.jpeg";
const STORE_ENTRANCE =
  "https://customer-assets.emergentagent.com/job_transfo-shop/artifacts/5jz2ypyt_Inicio%202.jpeg";

const About = () => {
  return (
    <div data-testid="about-page">
      <SiteHead
        title="Acerca de | Almacén Transformadores Medellín"
        description="Más de una década abasteciendo proyectos eléctricos en Colombia con materiales certificados RETIE y asesoría técnica especializada."
      />
      {/* Hero */}
      <section className="bg-[#0B1F19] text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8">
              <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 mb-4">
                — Acerca de nosotros
              </div>
              <h1 className="font-display text-5xl lg:text-7xl tracking-tighter leading-[0.95]">
                Energía
                <br />
                <span className="text-emerald-400">con experiencia</span>
                <br />
                desde Medellín.
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className="text-emerald-100/80 text-base lg:text-lg leading-relaxed">
                Somos un almacén especializado en distribuir materiales eléctricos
                certificados a profesionales de la construcción, mantenimiento e
                ingeniería en Colombia.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 lg:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="aspect-[4/5] overflow-hidden bg-slate-100">
              <img
                src={STORE_INTERIOR}
                alt="Interior del Almacén Transformadores en Medellín"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-700 mb-4">
              — Nuestra historia
            </div>
            <h2 className="font-display text-3xl lg:text-5xl tracking-tight text-slate-900 leading-[1.05] mb-6">
              Más de una década abasteciendo proyectos eléctricos.
            </h2>
            <div className="space-y-5 text-base text-slate-700 leading-relaxed">
              <p>
                Un almacén eléctrico es un establecimiento especializado en la distribución
                y comercialización de materiales, componentes y equipos para instalaciones
                eléctricas. En <strong className="text-emerald-800">Almacén Transformadores</strong>,
                hemos consolidado un centro de suministro confiable para electricistas,
                contratistas, ingenieros y particulares.
              </p>
              <p>
                Nuestro inventario incluye cables, interruptores, transformadores, breakers,
                tubería (PVC, IMC, EMT), herramientas y accesorios de seguridad, todos
                certificados bajo la normativa eléctrica colombiana.
              </p>
              <p>
                Apoyamos sectores tan diversos como construcción residencial y comercial,
                mantenimiento industrial y energía renovable, ofreciendo asesoría técnica
                y soluciones a medida para cada proyecto.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                Icon: Target,
                title: "Objetivo",
                text: "Ofrecer una amplia variedad de productos de calidad con disponibilidad inmediata y asesoramiento técnico.",
              },
              {
                Icon: Eye,
                title: "Visión",
                text: "Ser el aliado eléctrico de referencia para proyectos residenciales, comerciales e industriales en Colombia.",
              },
              {
                Icon: Heart,
                title: "Valores",
                text: "Calidad, transparencia, asesoría experta y compromiso con la seguridad de cada instalación.",
              },
              {
                Icon: Briefcase,
                title: "Experiencia",
                text: "Más de una década abasteciendo a contratistas y profesionales del sector eléctrico colombiano.",
              },
            ].map(({ Icon, title, text }) => (
              <div key={title} className="bg-white border border-slate-200 p-6">
                <Icon className="w-7 h-7 text-emerald-700 mb-4" strokeWidth={1.75} />
                <h3 className="font-display text-xl text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real store gallery */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" data-testid="about-gallery">
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-10">
          <div className="lg:col-span-7">
            <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-700 mb-3">
              — Visítanos
            </div>
            <h2 className="font-display text-3xl lg:text-5xl tracking-tight text-slate-900 leading-[1.05]">
              Nuestra tienda en
              <br />
              <span className="text-emerald-700">La Candelaria, Medellín.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-slate-600 leading-relaxed">
              Te esperamos en la Calle 52A #56-42 con el inventario completo y nuestro equipo listo para asesorarte.
            </p>
          </div>
        </div>
        <div className="grid md:grid-cols-12 gap-4">
          <div className="md:col-span-7 aspect-[4/3] overflow-hidden bg-slate-100">
            <img src={STORE_BUILDING} alt="Edificio Almacén Transformadores" className="w-full h-full object-cover" />
          </div>
          <div className="md:col-span-5 aspect-[4/3] overflow-hidden bg-slate-100">
            <img src={STORE_ENTRANCE} alt="Entrada Almacén Transformadores" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-display text-4xl lg:text-5xl tracking-tighter text-slate-900 mb-6">
          ¿Listo para tu próximo proyecto?
        </h2>
        <p className="text-slate-600 max-w-xl mx-auto mb-8">
          Explora nuestro catálogo o contáctanos directamente por WhatsApp para una cotización personalizada.
        </p>
        <Link
          to="/tienda"
          data-testid="about-cta-shop"
          className="inline-flex items-center gap-2 px-8 py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold tracking-wide transition-colors"
        >
          Ver catálogo <ArrowRight className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
};

export default About;
