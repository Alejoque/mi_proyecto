from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="Almacen Transformadores API")
api_router = APIRouter(prefix="/api")


# -------------------- Models --------------------
class Category(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    slug: str
    name: str
    description: str
    image_url: str
    icon: str


class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    sku: str
    name: str
    category_slug: str
    short_description: str
    description: str
    specs: dict = Field(default_factory=dict)
    image_url: str
    featured: bool = False
    in_stock: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    subject: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactCreate(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    subject: Optional[str] = None
    message: str


# -------------------- Seed data --------------------
CATEGORIES_SEED = [
    {"slug": "transformadores", "name": "Transformadores", "description": "Transformadores monofásicos y trifásicos para uso industrial y residencial.", "image_url": "https://images.unsplash.com/photo-1758758184258-fe390c93d1ea?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200", "icon": "Zap"},
    {"slug": "protecciones", "name": "Protecciones", "description": "Breakers, totalizadores y dispositivos de protección eléctrica.", "image_url": "https://images.unsplash.com/photo-1761251947512-a293e482919f?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200", "icon": "ShieldCheck"},
    {"slug": "tuberia-electrica", "name": "Tubería Eléctrica", "description": "Tubería PVC, IMC y EMT con accesorios para instalaciones seguras.", "image_url": "https://images.unsplash.com/photo-1770910195585-825a1181a704?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200", "icon": "Pipette"},
    {"slug": "cables", "name": "Cables", "description": "Cables de cobre encauchetados, THHN, dúplex y de uso industrial.", "image_url": "https://images.unsplash.com/photo-1584809923235-fabdba83d1df?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200", "icon": "Cable"},
    {"slug": "maniobra-control", "name": "Maniobra y Control", "description": "Contactores, relés, pulsadores y elementos de control industrial.", "image_url": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200", "icon": "ToggleRight"},
    {"slug": "cajas", "name": "Cajas Metálicas y Plásticas", "description": "Cajas de paso, retorno y conexión en metal y plástico.", "image_url": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200", "icon": "Box"},
    {"slug": "equipo-mando", "name": "Equipo de Mando", "description": "Variadores, arrancadores suaves y equipos de mando industrial.", "image_url": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200", "icon": "Cpu"},
    {"slug": "tableros", "name": "Tableros y Gabinetes", "description": "Tableros de distribución y gabinetes eléctricos certificados.", "image_url": "https://images.unsplash.com/photo-1620283085439-39620a1e21c4?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200", "icon": "LayoutPanelLeft"},
]

PRODUCTS_SEED = [
    {"sku": "TR-MONO-5", "name": "Transformador Monofásico 5 KVA", "category_slug": "transformadores", "short_description": "Transformador monofásico tipo poste 5 KVA — 13.2 kV / 240-120 V.", "description": "Transformador monofásico de distribución tipo poste, 5 KVA, refrigerado en aceite mineral. Ideal para servicios residenciales y rurales.", "specs": {"Potencia": "5 KVA", "Tensión primaria": "13.2 kV", "Tensión secundaria": "240/120 V", "Refrigeración": "ONAN"}, "image_url": "https://images.unsplash.com/photo-1758758184258-fe390c93d1ea?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": True},
    {"sku": "TR-TRI-75", "name": "Transformador Trifásico 75 KVA", "category_slug": "transformadores", "short_description": "Transformador trifásico pad-mounted 75 KVA para uso industrial.", "description": "Transformador trifásico de distribución 75 KVA, conexión Dyn5, ideal para edificaciones comerciales e industriales.", "specs": {"Potencia": "75 KVA", "Conexión": "Dyn5", "Tensión primaria": "13.2 kV", "Tensión secundaria": "208/120 V"}, "image_url": "https://images.unsplash.com/photo-1581094486534-fbb1b30dba0b?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": True},
    {"sku": "TR-SEC-15", "name": "Transformador Seco 15 KVA", "category_slug": "transformadores", "short_description": "Transformador seco encapsulado para interiores 15 KVA.", "description": "Transformador seco encapsulado en resina epóxica, libre de mantenimiento, recomendado para áreas con riesgo de incendio.", "specs": {"Potencia": "15 KVA", "Tipo": "Seco encapsulado", "Tensión": "440/220 V"}, "image_url": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "BR-1P-15A", "name": "Breaker Enchufable 1P 15A", "category_slug": "protecciones", "short_description": "Interruptor termomagnético monopolar 15A curva C.", "description": "Breaker enchufable monopolar 15A, curva C, capacidad de ruptura 10 kA. Apto para tableros residenciales.", "specs": {"Polos": "1P", "Corriente": "15A", "Curva": "C", "ICN": "10 kA"}, "image_url": "https://images.unsplash.com/photo-1761251947512-a293e482919f?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": True},
    {"sku": "BR-2P-40A", "name": "Breaker Industrial 2P 40A", "category_slug": "protecciones", "short_description": "Interruptor termomagnético bipolar 40A para cargas medianas.", "description": "Breaker bipolar industrial 40A, curva C, ideal para circuitos de aires acondicionados y maquinaria liviana.", "specs": {"Polos": "2P", "Corriente": "40A", "Curva": "C", "ICN": "10 kA"}, "image_url": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "DPS-T2", "name": "DPS Tipo 2 — 40 kA", "category_slug": "protecciones", "short_description": "Dispositivo de protección contra sobretensiones tipo 2.", "description": "Protector contra sobretensiones transitorias, capacidad 40 kA, indicador visual de estado, montaje en riel DIN.", "specs": {"Tipo": "T2", "In": "20 kA", "Imáx": "40 kA", "Up": "1.5 kV"}, "image_url": "https://images.unsplash.com/photo-1620283085439-39620a1e21c4?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "PVC-1-1/2", "name": "Tubo PVC Conduit 1 1/2\"", "category_slug": "tuberia-electrica", "short_description": "Tubo PVC eléctrico 1 1/2\" x 3 m — uso pesado.", "description": "Tubería PVC conduit color gris, libre de halógenos, resistente a impacto.", "specs": {"Diámetro": "1 1/2\"", "Longitud": "3 m", "Material": "PVC rígido"}, "image_url": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": True},
    {"sku": "IMC-3/4", "name": "Tubo IMC 3/4\"", "category_slug": "tuberia-electrica", "short_description": "Tubo metálico intermedio galvanizado 3/4\" x 3 m.", "description": "Tubería metálica intermedia (IMC) galvanizada en caliente, alta resistencia mecánica.", "specs": {"Diámetro": "3/4\"", "Longitud": "3 m", "Acabado": "Galvanizado caliente"}, "image_url": "https://images.unsplash.com/photo-1770910195585-825a1181a704?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "EMT-1", "name": "Tubo EMT 1\"", "category_slug": "tuberia-electrica", "short_description": "Tubo metálico delgado EMT 1\" x 3 m.", "description": "Tubería EMT galvanizada electrolíticamente, ideal para instalaciones a la vista en interiores.", "specs": {"Diámetro": "1\"", "Longitud": "3 m", "Acabado": "Galvanizado electrolítico"}, "image_url": "https://images.unsplash.com/photo-1581094486534-fbb1b30dba0b?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "CB-THHN-12", "name": "Cable THHN N° 12 AWG", "category_slug": "cables", "short_description": "Cable de cobre THHN/THWN-2 calibre 12 — 600V.", "description": "Conductor de cobre electrolítico, aislamiento termoplástico, retardante a la llama.", "specs": {"Calibre": "12 AWG", "Tensión": "600 V", "Material": "Cobre", "Aislamiento": "THHN/THWN-2"}, "image_url": "https://images.unsplash.com/photo-1584809923235-fabdba83d1df?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": True},
    {"sku": "CB-ENC-3X10", "name": "Cable Encauchetado 3x10 AWG", "category_slug": "cables", "short_description": "Cable encauchetado tipo ST 3x10 AWG para uso industrial.", "description": "Cable de cobre flexible con cubierta de caucho, alta resistencia mecánica y a la abrasión.", "specs": {"Calibre": "3x10 AWG", "Tensión": "600 V", "Cubierta": "Caucho ST"}, "image_url": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "CONT-LC1-25", "name": "Contactor 25A — Bobina 220V", "category_slug": "maniobra-control", "short_description": "Contactor tripolar 25A AC-3, bobina 220 VAC.", "description": "Contactor electromagnético tripolar para conmutación de motores y cargas resistivas.", "specs": {"Corriente": "25A", "Polos": "3P", "Bobina": "220 VAC", "Auxiliares": "1NA+1NC"}, "image_url": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "PUL-22M", "name": "Pulsador Marcha/Paro 22 mm", "category_slug": "maniobra-control", "short_description": "Pulsador metálico doble marcha/paro Ø22mm.", "description": "Pulsador metálico tipo seta y plano, contactos 1NA+1NC, IP65, para gabinetes de control.", "specs": {"Diámetro": "22 mm", "Contactos": "1NA+1NC", "Protección": "IP65"}, "image_url": "https://images.unsplash.com/photo-1581094794329-c8112a89af12?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "CJ-PASO-10X10", "name": "Caja de Paso Metálica 10x10 cm", "category_slug": "cajas", "short_description": "Caja de paso metálica con tapa 10x10x5 cm.", "description": "Caja de paso en lámina cold-rolled, pintura electrostática gris, troqueles concéntricos.", "specs": {"Dimensiones": "10x10x5 cm", "Material": "Cold rolled", "Acabado": "Pintura electrostática"}, "image_url": "https://images.unsplash.com/photo-1581094486534-fbb1b30dba0b?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "CJ-PVC-2X4", "name": "Caja PVC Rectangular 2x4", "category_slug": "cajas", "short_description": "Caja PVC rectangular 2x4 — uso eléctrico.", "description": "Caja PVC color naranja, autoextinguible, para tomas e interruptores.", "specs": {"Tipo": "Rectangular 2x4", "Material": "PVC autoextinguible"}, "image_url": "https://images.unsplash.com/photo-1620283085439-39620a1e21c4?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "VFD-2.2KW", "name": "Variador de Velocidad 2.2 kW", "category_slug": "equipo-mando", "short_description": "Variador de frecuencia trifásico 2.2 kW / 220-380V.", "description": "Variador de velocidad para motores trifásicos hasta 3 HP, control vectorial, comunicación Modbus.", "specs": {"Potencia": "2.2 kW", "Tensión": "220-380 V", "Comunicación": "Modbus RTU"}, "image_url": "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": True},
    {"sku": "TAB-12C", "name": "Tablero Monofásico 12 Circuitos", "category_slug": "tableros", "short_description": "Tablero de distribución monofásico para 12 circuitos.", "description": "Tablero metálico para 12 circuitos, barra de neutro y tierra, certificación RETIE.", "specs": {"Circuitos": "12", "Barras": "Neutro + Tierra", "Certificación": "RETIE"}, "image_url": "https://images.unsplash.com/photo-1620283085439-39620a1e21c4?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
    {"sku": "GAB-IP65", "name": "Gabinete Metálico IP65 60x40x20", "category_slug": "tableros", "short_description": "Gabinete metálico para intemperie IP65.", "description": "Gabinete metálico con sello de neopreno, cerradura plana, placa de montaje.", "specs": {"Dimensiones": "60x40x20 cm", "Protección": "IP65", "Color": "RAL 7032"}, "image_url": "https://images.unsplash.com/photo-1581094486534-fbb1b30dba0b?crop=entropy&cs=srgb&fm=jpg&q=85&w=1000", "featured": False},
]


async def seed_database():
    if await db.categories.count_documents({}) == 0:
        cats = [Category(**c).model_dump() for c in CATEGORIES_SEED]
        await db.categories.insert_many(cats)
        logger.info(f"Seeded {len(cats)} categories")

    if await db.products.count_documents({}) == 0:
        prods = []
        for p in PRODUCTS_SEED:
            obj = Product(**p).model_dump()
            obj['created_at'] = obj['created_at'].isoformat()
            prods.append(obj)
        await db.products.insert_many(prods)
        logger.info(f"Seeded {len(prods)} products")


# -------------------- Routes --------------------
@api_router.get("/")
async def root():
    return {"message": "Almacen Transformadores API"}


@api_router.get("/categories", response_model=List[Category])
async def list_categories():
    items = await db.categories.find({}, {"_id": 0}).to_list(100)
    return items


@api_router.get("/categories/{slug}", response_model=Category)
async def get_category(slug: str):
    item = await db.categories.find_one({"slug": slug}, {"_id": 0})
    if not item:
        raise HTTPException(status_code=404, detail="Categoría no encontrada")
    return item


@api_router.get("/products", response_model=List[Product])
async def list_products(category: Optional[str] = None, q: Optional[str] = None, featured: Optional[bool] = None):
    query = {}
    if category:
        query["category_slug"] = category
    if featured is not None:
        query["featured"] = featured
    if q:
        query["$or"] = [
            {"name": {"$regex": q, "$options": "i"}},
            {"sku": {"$regex": q, "$options": "i"}},
            {"short_description": {"$regex": q, "$options": "i"}},
        ]
    items = await db.products.find(query, {"_id": 0}).to_list(500)
    return items


@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    item = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not item:
        raise HTTPException(status_code=404, detail="Producto no encontrado")
    return item


@api_router.post("/contact", response_model=ContactMessage)
async def create_contact(payload: ContactCreate):
    msg = ContactMessage(**payload.model_dump())
    doc = msg.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contact_messages.insert_one(doc)
    return msg


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def on_startup():
    await seed_database()


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
