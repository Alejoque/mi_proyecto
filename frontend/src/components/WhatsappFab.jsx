import { MessageCircle } from "lucide-react";
import { buildWhatsappLink } from "@/App";

const WhatsappFab = () => {
  const link = buildWhatsappLink(
    "Hola Almacén Transformadores, estoy interesado en sus productos eléctricos y quiero solicitar una cotización."
  );
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      data-testid="whatsapp-fab-button"
      className="fixed bottom-6 right-6 z-[100] flex items-center gap-3 group"
    >
      <span className="hidden sm:block bg-white text-slate-800 text-xs font-semibold px-3 py-2 rounded-sm shadow-lg border border-slate-200 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300">
        Pedir cotización
      </span>
      <span className="relative whatsapp-pulse">
        <span className="relative z-10 flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#1ebe57] text-white rounded-full shadow-2xl shadow-emerald-900/30 transition-colors">
          <MessageCircle className="w-7 h-7" fill="currentColor" />
        </span>
      </span>
    </a>
  );
};

export default WhatsappFab;
