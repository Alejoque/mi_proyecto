import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, Zap } from "lucide-react";

const Footer = ({ categories = [] }) => {
  return (
    <footer className="bg-[#0B1F19] text-emerald-50 mt-24" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-600 flex items-center justify-center rounded-sm">
                <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div className="font-display text-xl">
                Almacén <span className="text-emerald-400">Transformadores</span>
              </div>
            </div>
            <p className="text-emerald-100/70 text-sm leading-relaxed mb-6">
              Distribuidor especializado en materiales y equipos eléctricos para
              instalaciones residenciales, comerciales e industriales en Colombia.
            </p>

            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" />
                <a
                  href="https://www.google.com/maps/place/Cl.+52a+%2356-42,+La+Candelaria,+Medell%C3%ADn"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-300"
                  data-testid="footer-address"
                >
                  Calle 52A #56-42, La Candelaria, Medellín
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="https://wa.me/573194660493"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-emerald-300"
                  data-testid="footer-phone"
                >
                  +57 319 466 0493
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href="mailto:almacentransformadores@gmail.com"
                  className="hover:text-emerald-300 break-all"
                  data-testid="footer-email"
                >
                  almacentransformadores@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.25em] text-emerald-400 mb-5 font-semibold">
              Categorías
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.slice(0, 8).map((c) => (
                <li key={c.slug}>
                  <Link
                    to={`/tienda/${c.slug}`}
                    className="text-emerald-100/80 hover:text-emerald-300 transition-colors"
                    data-testid={`footer-cat-${c.slug}`}
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs uppercase tracking-[0.25em] text-emerald-400 mb-5 font-semibold">
              Empresa
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-emerald-300">Inicio</Link></li>
              <li><Link to="/acerca" className="hover:text-emerald-300">Acerca de</Link></li>
              <li><Link to="/tienda" className="hover:text-emerald-300">Tienda</Link></li>
              <li><Link to="/contacto" className="hover:text-emerald-300">Contacto</Link></li>
            </ul>
          </div>

          {/* Map */}
          <div className="md:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.25em] text-emerald-400 mb-5 font-semibold">
              Ubicación
            </h3>
            <div className="rounded-sm overflow-hidden border border-emerald-800/50">
              <iframe
                title="Mapa Almacén Transformadores"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0746866860886!2d-75.57229040000001!3d6.253890499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e4428fdded99f77%3A0x4ec2eb845e0f8050!2sCl.%2052a%20%2356-42%2C%20La%20Candelaria%2C%20Medell%C3%ADn!5e0!3m2!1ses-419!2sco!4v1740712060737"
                width="100%"
                height="180"
                style={{ border: 0, filter: "grayscale(0.4) contrast(1.1)" }}
                loading="lazy"
              />
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-14 pt-8 border-t border-emerald-900/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-emerald-100/60">
            © {new Date().getFullYear()} Almacén Transformadores. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-3">
            {[
              { Icon: Facebook, href: "https://facebook.com", id: "facebook" },
              { Icon: Instagram, href: "https://instagram.com", id: "instagram" },
              { Icon: Twitter, href: "https://twitter.com", id: "twitter" },
              { Icon: Linkedin, href: "https://linkedin.com", id: "linkedin" },
            ].map(({ Icon, href, id }) => (
              <a
                key={id}
                href={href}
                target="_blank"
                rel="noreferrer"
                data-testid={`footer-social-${id}`}
                className="w-9 h-9 flex items-center justify-center border border-emerald-800/60 rounded-full hover:bg-emerald-700 hover:border-emerald-600 transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
