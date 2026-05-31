import { Link } from "react-router-dom";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { buildWhatsappLink, resolveImageUrl } from "@/App";

const ProductCard = ({ product }) => {
  const quoteLink = buildWhatsappLink(
    `Hola, quiero solicitar una cotización para: ${product.name} (SKU: ${product.sku}).`
  );

  return (
    <article
      className="group bg-white border border-slate-200 hover:border-emerald-600/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-900/5"
      data-testid={`product-card-${product.sku}`}
    >
      <Link to={`/producto/${product.id}`} className="block">
        <div className="relative aspect-[4/3] overflow-hidden bg-slate-50">
          <img
            src={resolveImageUrl(product.image_url)}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur text-[10px] font-mono tracking-widest uppercase text-slate-700">
            {product.sku}
          </div>
          {product.featured && (
            <div className="absolute top-3 right-3 px-2.5 py-1 bg-orange-500 text-white text-[10px] font-bold tracking-wider uppercase">
              Destacado
            </div>
          )}
        </div>
      </Link>

      <div className="p-5">
        <Link to={`/producto/${product.id}`}>
          <h3 className="font-display text-lg text-slate-900 group-hover:text-emerald-700 transition-colors leading-tight mb-2">
            {product.name}
          </h3>
        </Link>
        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 mb-4 min-h-[40px]">
          {product.short_description}
        </p>

        <div className="flex items-center justify-between gap-2 pt-4 border-t border-slate-100">
          <Link
            to={`/producto/${product.id}`}
            className="flex items-center gap-1 text-xs font-semibold tracking-widest uppercase text-slate-700 hover:text-emerald-700"
            data-testid={`product-detail-link-${product.sku}`}
          >
            Ver ficha <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <a
            href={quoteLink}
            target="_blank"
            rel="noreferrer"
            data-testid={`product-quote-${product.sku}`}
            className="flex items-center gap-1.5 px-3 py-2 bg-[#25D366] hover:bg-[#1ebe57] text-black text-xs font-bold tracking-wider transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" fill="currentColor" />
            Cotizar
          </a>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
