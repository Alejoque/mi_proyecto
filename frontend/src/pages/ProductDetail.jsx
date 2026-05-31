import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { ArrowLeft, MessageCircle, Mail, ShieldCheck, Truck, Award } from "lucide-react";
import { buildWhatsappLink, resolveImageUrl } from "@/App";
import SiteHead from "@/components/SiteHead";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios
      .get(`/products/${id}`)
      .then((r) => setProduct(r.data))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" data-testid="product-loading">
        <div className="grid lg:grid-cols-2 gap-12">
          <div className="aspect-square bg-slate-100 animate-pulse" />
          <div className="space-y-4">
            <div className="h-8 bg-slate-100 w-3/4 animate-pulse" />
            <div className="h-4 bg-slate-100 w-full animate-pulse" />
            <div className="h-4 bg-slate-100 w-5/6 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center" data-testid="product-not-found">
        <p className="font-display text-3xl text-slate-700 mb-4">Producto no encontrado</p>
        <Link to="/tienda" className="text-emerald-700 hover:text-emerald-900 font-semibold">
          ← Volver a la tienda
        </Link>
      </div>
    );
  }

  const quoteText = `Hola, quiero solicitar una cotización para:\n\n• Producto: ${product.name}\n• SKU: ${product.sku}\n\nGracias.`;
  const quoteLink = buildWhatsappLink(quoteText);

  const productImage = resolveImageUrl(product.image_url);

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.description || product.short_description,
    image: productImage,
    category: product.category_slug,
    brand: { "@type": "Brand", name: "Almacén Transformadores" },
    additionalProperty: Object.entries(product.specs || {}).map(([k, v]) => ({
      "@type": "PropertyValue",
      name: k,
      value: v,
    })),
    offers: {
      "@type": "Offer",
      availability: product.in_stock
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      priceCurrency: "COP",
      priceSpecification: {
        "@type": "PriceSpecification",
        priceCurrency: "COP",
      },
      seller: {
        "@type": "Organization",
        name: "Almacén Transformadores",
        telephone: "+573194660493",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Calle 52A #56-42",
          addressLocality: "Medellín",
          addressCountry: "CO",
        },
      },
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" data-testid="product-detail-page">
      <SiteHead
        title={`${product.name} | Almacén Transformadores`}
        description={product.short_description || product.description?.slice(0, 160)}
        image={productImage}
        type="product"
        jsonLd={jsonLd}
      />
      <Link
        to="/tienda"
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-emerald-700 mb-8"
        data-testid="back-to-shop"
      >
        <ArrowLeft className="w-4 h-4" /> Volver al catálogo
      </Link>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
        {/* Image */}
        <div className="bg-slate-50 border border-slate-200 aspect-square overflow-hidden">
          <img
            src={productImage}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div>
          <div className="text-xs font-mono tracking-[0.3em] uppercase text-emerald-700 mb-3">
            SKU · {product.sku}
          </div>
          <h1 className="font-display text-4xl lg:text-5xl text-slate-900 tracking-tighter leading-[1.05] mb-5">
            {product.name}
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-8">
            {product.description}
          </p>

          {/* Specs */}
          {product.specs && Object.keys(product.specs).length > 0 && (
            <div className="border border-slate-200 mb-8" data-testid="product-specs">
              <div className="px-5 py-3 bg-slate-50 border-b border-slate-200">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-700">
                  Especificaciones técnicas
                </span>
              </div>
              <dl className="divide-y divide-slate-100">
                {Object.entries(product.specs).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-2 px-5 py-3 text-sm">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="text-slate-900 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <a
              href={quoteLink}
              target="_blank"
              rel="noreferrer"
              data-testid="product-whatsapp-quote"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] hover:bg-[#1ebe57] text-black font-bold tracking-wide transition-colors"
            >
              <MessageCircle className="w-5 h-5" fill="currentColor" />
              Pedir cotización por WhatsApp
            </a>
            <a
              href={`mailto:almacentransformadores@gmail.com?subject=Cotización ${product.sku}&body=${encodeURIComponent(quoteText)}`}
              data-testid="product-email-quote"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold tracking-wide transition-colors"
            >
              <Mail className="w-5 h-5" />
              Cotizar por correo
            </a>
          </div>

          {/* Trust strip */}
          <div className="grid grid-cols-3 border-t border-slate-200 pt-6">
            {[
              { Icon: ShieldCheck, label: "Garantía técnica" },
              { Icon: Truck, label: "Envío nacional" },
              { Icon: Award, label: "Certificación RETIE" },
            ].map(({ Icon, label }) => (
              <div key={label} className="flex flex-col items-center text-center gap-2 px-2">
                <Icon className="w-5 h-5 text-emerald-700" />
                <span className="text-xs text-slate-600">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
