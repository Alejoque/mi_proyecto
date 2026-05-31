# Almacén Transformadores — PRD

## Original Problem Statement
User provided existing static HTML/Bootstrap site for "Almacen Transformadores" (electrical store in Medellín, Colombia) and requested:
- Hybrid React redesign with dynamic products (no shopping cart yet)
- Product catalog with categories: Transformadores, Breakers, Tubería, Cables, Protecciones, etc.
- WhatsApp integration for "Pedir cotización" via wa.me/+573194660493
- Modern design using greens and matching colors
- Find/create product images

## Architecture
- **Stack:** FastAPI + MongoDB + React 19 + Tailwind + Shadcn UI
- **Design:** Light theme, Emerald/Forest green (#047857), Cabinet Grotesk + IBM Plex Sans
- **Routing:** react-router-dom v7 (Inicio, Tienda, Producto, Acerca, Contacto)
- **Quote flow:** WhatsApp deep links (wa.me) — no payments

## User Personas
- Electricians, contractors, engineers (B2B, primary)
- Construction professionals & DIY customers (B2C, secondary)

## Core Requirements (static)
- Catalog with category filters and text search
- Product detail with technical specs
- Sticky WhatsApp FAB and per-product "Cotizar" button
- Contact form persisting messages to MongoDB
- Spanish (Colombian) copy throughout

## What's Been Implemented (2025-12)
**Backend** (`/app/backend/server.py`):
- Models: Category, Product, ContactMessage (Pydantic, _id excluded)
- Auto-seed: 8 categories + 18 products on startup
- Endpoints: `GET /api/categories`, `GET /api/categories/{slug}`, `GET /api/products?category=&q=&featured=`, `GET /api/products/{id}`, `POST /api/contact`

**Frontend**:
- Pages: Home (hero + stats + categories + featured + CTA), Shop (sidebar filter + search + grid), ProductDetail (specs + WhatsApp/Email CTAs), About (history + pillars), Contact (form + info + map)
- Components: TopBar (dark green contact strip), Navbar (glassmorphism + sticky + marquee promo), Footer (4-col with map), WhatsappFab (pulse animation), ProductCard, CategoryCard
- All interactive elements have `data-testid`
- Tested 100% backend + frontend (iteration_1.json)

## Prioritized Backlog
**P1 (next iteration):**
- Shopping cart + checkout (Stripe/PayU/PSE for Colombia)
- Admin panel (CRUD products & categories) with auth
- Image upload for products (replace stock Unsplash images with real product photos)
- Newsletter signup (email capture for promotions)

**P2:**
- Multi-image gallery per product
- Related products carousel on detail page
- Stock indicator and "low-stock" alerts
- WhatsApp Business API for automated quote replies
- SEO metadata per product page (Open Graph, JSON-LD)
- Wishlist / "Mis favoritos"
- Multilanguage (English) for export inquiries

**P3:**
- Analytics dashboard (popular products, search terms)
- Customer reviews/ratings
- Print-friendly product datasheets (PDF)
