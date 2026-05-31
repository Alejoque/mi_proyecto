import { Helmet } from "react-helmet-async";

const SiteHead = ({
  title = "Almacén Transformadores | Materiales Eléctricos en Medellín",
  description = "Distribuidor especializado en transformadores, breakers, cables, tubería y equipos eléctricos certificados RETIE en Medellín, Colombia. Cotización inmediata por WhatsApp.",
  image,
  url,
  type = "website",
  jsonLd,
}) => {
  const siteUrl = typeof window !== "undefined" ? window.location.href : "";
  const finalUrl = url || siteUrl;
  const finalImage =
    image ||
    "https://customer-assets.emergentagent.com/job_transfo-shop/artifacts/8l2j3tbx_banner%20inicio.jpeg";

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={finalImage} />
      <meta property="og:url" content={finalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="Almacén Transformadores" />
      <meta property="og:locale" content="es_CO" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={finalImage} />

      <link rel="canonical" href={finalUrl} />

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
};

export default SiteHead;
