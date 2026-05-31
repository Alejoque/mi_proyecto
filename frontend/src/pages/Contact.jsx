import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { MessageCircle, Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { buildWhatsappLink } from "@/App";
import SiteHead from "@/components/SiteHead";

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Completa los campos obligatorios.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post("/contact", form);
      toast.success("Mensaje enviado. Te contactaremos pronto.");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      toast.error("Error al enviar. Intenta nuevamente o usa WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="contact-page">
      <SiteHead
        title="Contacto | Almacén Transformadores Medellín"
        description="Cotiza materiales eléctricos en Medellín. WhatsApp +57 319 466 0493 · almacentransformadores@gmail.com · Calle 52A #56-42."
      />
      {/* Hero */}
      <section className="bg-[#0B1F19] text-white relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-15" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-400 mb-4">
            — Contacto
          </div>
          <h1 className="font-display text-5xl lg:text-7xl tracking-tighter leading-[0.95] max-w-3xl">
            Conversemos
            <br />
            <span className="text-emerald-400">de tu proyecto.</span>
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Form */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl lg:text-3xl tracking-tight text-slate-900 mb-6">
              Envíanos un mensaje
            </h2>
            <form onSubmit={handleSubmit} className="space-y-5" data-testid="contact-form">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] font-bold text-slate-600 mb-2">
                    Nombre *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    data-testid="contact-name"
                    className="w-full px-4 py-3 bg-white border border-slate-300 focus:outline-none focus:border-emerald-700 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] font-bold text-slate-600 mb-2">
                    Correo *
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    data-testid="contact-email"
                    className="w-full px-4 py-3 bg-white border border-slate-300 focus:outline-none focus:border-emerald-700 transition-colors"
                  />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] font-bold text-slate-600 mb-2">
                    Teléfono
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    data-testid="contact-phone"
                    className="w-full px-4 py-3 bg-white border border-slate-300 focus:outline-none focus:border-emerald-700 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-[0.2em] font-bold text-slate-600 mb-2">
                    Asunto
                  </label>
                  <input
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    data-testid="contact-subject"
                    className="w-full px-4 py-3 bg-white border border-slate-300 focus:outline-none focus:border-emerald-700 transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-[0.2em] font-bold text-slate-600 mb-2">
                  Mensaje *
                </label>
                <textarea
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  required
                  data-testid="contact-message"
                  className="w-full px-4 py-3 bg-white border border-slate-300 focus:outline-none focus:border-emerald-700 transition-colors resize-none"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  data-testid="contact-submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold tracking-wide transition-colors"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Enviando..." : "Enviar mensaje"}
                </button>
                <a
                  href={buildWhatsappLink("Hola, quiero hacer una consulta.")}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="contact-whatsapp"
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-[#25D366] hover:bg-[#1ebe57] text-black font-bold tracking-wide transition-colors"
                >
                  <MessageCircle className="w-4 h-4" fill="currentColor" />
                  WhatsApp directo
                </a>
              </div>
            </form>
          </div>

          {/* Info */}
          <aside className="lg:col-span-5">
            <h2 className="font-display text-2xl lg:text-3xl tracking-tight text-slate-900 mb-6">
              Información
            </h2>
            <div className="space-y-5 mb-8">
              {[
                {
                  Icon: Phone,
                  label: "WhatsApp",
                  value: "+57 319 466 0493",
                  href: "https://wa.me/573194660493",
                },
                {
                  Icon: Mail,
                  label: "Correo electrónico",
                  value: "almacentransformadores@gmail.com",
                  href: "mailto:almacentransformadores@gmail.com",
                },
                {
                  Icon: MapPin,
                  label: "Dirección",
                  value: "Calle 52A #56-42, La Candelaria, Medellín",
                  href: "https://www.google.com/maps/place/Cl.+52a+%2356-42,+La+Candelaria,+Medell%C3%ADn",
                },
                {
                  Icon: Clock,
                  label: "Horario",
                  value: "Lunes a viernes 8:00 — 18:00 · Sábado 8:00 — 14:00",
                },
              ].map(({ Icon, label, value, href }) => (
                <div key={label} className="flex gap-4 p-4 border border-slate-200 bg-white">
                  <div className="w-10 h-10 bg-emerald-50 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-[0.2em] text-slate-500 font-bold mb-1">
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-slate-900 hover:text-emerald-700 font-medium"
                      >
                        {value}
                      </a>
                    ) : (
                      <div className="text-slate-900 font-medium">{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-slate-200 overflow-hidden">
              <iframe
                title="Mapa Almacén Transformadores"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0746866860886!2d-75.57229040000001!3d6.253890499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4428fdded99f77%3A0x4ec2eb845e0f8050!2sCl.%2052a%20%2356-42!5e0!3m2!1ses-419!2sco!4v1740712060737"
                width="100%"
                height="300"
                style={{ border: 0 }}
                loading="lazy"
              />
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};

export default Contact;
