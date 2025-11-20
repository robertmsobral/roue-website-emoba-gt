
import { MotorcycleModel, NavItem } from './types';

export const WHATSAPP_NUMBER = "50235102824";

// ==========================================
// IMÁGENES DEL SITIO
// ==========================================
//
// --- GUÍA PARA USAR TUS PROPIAS FOTOS (ARCHIVOS LOCALES) ---
// 1. En la carpeta raíz de tu proyecto, busca la carpeta llamada "public".
// 2. Guarda tus fotos ahí (puedes crear una subcarpeta "img", ej: public/img/mimoto.jpg).
// 3. En este archivo, usa la ruta que empieza con barra diagonal:
//    image: "/img/mimoto.jpg"
//
// --- GUÍA PARA FOTOS DE INTERNET (ImgBB / Drive) ---
// 1. Sube la foto a https://imgbb.com/
// 2. Copia el "Enlace directo" (Direct Link).
// 3. Pégalo aquí abajo.

export const HERO_IMAGES = [
  // Hemos agregado '&fmt=webp' para optimizar la carga
  "https://images.unsplash.com/photo-1612056966693-723c36637839?q=80&w=1920&auto=format&fit=crop&fmt=webp", // Ciudad Cyberpunk
  "https://images.unsplash.com/photo-1558981285-6f0c94958bb6?q=80&w=1920&auto=format&fit=crop&fmt=webp", // Moto roja detalle dark
  "https://images.unsplash.com/photo-1591635566278-10dca0ca76d6?q=80&w=1920&auto=format&fit=crop&fmt=webp"  // Scooter urbano noche
];

// Imagen de la sección "Nosotros"
export const ABOUT_IMAGE = "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?q=80&w=1000&auto=format&fit=crop&fmt=webp"; 

// ==========================================
// CONFIGURACIÓN DE NAVEGACIÓN
// ==========================================

export const NAV_ITEMS: NavItem[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Modelos", href: "#modelos" },
  { label: "Ahorro", href: "#ahorro" },
  { label: "Distribuidores", href: "#distribuidores" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

// ==========================================
// CATÁLOGO DE MODELOS
// ==========================================

export const MOTO_MODELS: MotorcycleModel[] = [
  {
    id: "xfx-sport",
    name: "XFX SPORT",
    description: "",
    tag: "Demo Disponible",
    features: [
      "Velocidad máx: 125 km/h",
      "Autonomía: 110 km",
      "Carga: 4-5 horas",
      "Batería ION-LITIO extraíble"
    ],
    // [UPLOAD SPOT] - XFX SPORT
    // Imagen local guardada en public/images/XFX.jpg
    image: "/images/XFX.jpg", 
    
    whatsappMessage: "Hola, me interesa el modelo XFX SPORT de ROUE Guatemala y quiero una cotización."
  },
  {
    id: "zl2",
    name: "ZL2",
    description: "",
    tag: "Demo Disponible",
    features: [
      "Velocidad máx: 100 km/h",
      "Autonomía: 90-100 km",
      "Carga: 4-5 horas",
      "Batería ION-LITIO extraíble"
    ],
    // [UPLOAD SPOT] - ZL2
    // Placeholder negro deportivo. Reemplazar con: "/images/ZL2.jpg"
    image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=800&auto=format&fit=crop&fmt=webp", 
    
    whatsappMessage: "Hola, me interesa el modelo ZL2 de ROUE Guatemala y quiero una cotización."
  },
  {
    id: "e5",
    name: "E5",
    description: "",
    tag: "Demo Disponible",
    features: [
      "Velocidad máx: 125 km/h",
      "Autonomía: 120 km",
      "Carga: 4-5 horas",
      "Batería ION-LITIO extraíble"
    ],
    // [UPLOAD SPOT] - E5
    // Imagen actualizada a ruta local
    image: "/images/E5.jpg", 
    
    whatsappMessage: "Hola, me interesa el modelo E5 de ROUE Guatemala y quiero una cotización."
  },
  {
    id: "razor",
    name: "RAZOR",
    description: "",
    tag: "Nuevo Ingreso",
    features: [
      "Velocidad máx: 55 km/h",
      "Autonomía: 45 km",
      "Carga: 8 horas",
      "Batería de ácido-plomo"
    ],
    // [UPLOAD SPOT] - RAZOR
    // Reemplazar con: "/images/razor.jpg"
    image: "https://images.unsplash.com/photo-1626703963195-8520ba87a401?q=80&w=800&auto=format&fit=crop&fmt=webp", 
    
    whatsappMessage: "Hola, me interesa el modelo RAZOR de ROUE Guatemala y quiero una cotización."
  },
  {
    id: "velom",
    name: "VELOM",
    description: "",
    tag: "Nuevo Ingreso",
    features: [
      "Velocidad máx: 35 km/h",
      "Autonomía: 35 km",
      "Carga: 8 horas",
      "Batería de ácido-plomo"
    ],
    // [UPLOAD SPOT] - VELOM
    // Reemplazar con: "/images/velom.jpg"
    image: "https://images.unsplash.com/photo-1571185195828-22b655b62a0b?q=80&w=800&auto=format&fit=crop&fmt=webp", 
    
    whatsappMessage: "Hola, me interesa el modelo VELOM de ROUE Guatemala y quiero una cotización."
  }
];
