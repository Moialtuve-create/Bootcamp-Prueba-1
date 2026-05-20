# Handoff: Custom T-Shirt Designer — Guardarropa

## Overview
Página de producto e-commerce para una tienda de camisetas personalizables. El usuario elige color, diseño, talla y agrega al carrito en tiempo real, viendo siempre una previsualización fotorealista de la prenda con el estampado aplicado. Incluye flujo de carrito completo, favoritos, búsqueda, guía de tallas y reseñas.

## About the Design Files
Los archivos incluidos son **referencias de diseño en HTML/React (Babel inline)** — prototipos de alta fidelidad que muestran apariencia y comportamiento previstos, NO código de producción listo para copiar tal cual. La tarea es **recrear estos diseños dentro del entorno existente del codebase destino** (React, Vue, SwiftUI, nativo, etc.) usando sus patrones establecidos, librería de componentes y design system. Si no existe entorno, elegir el framework apropiado (recomendado: Next.js / Vite + React + Tailwind, o Astro).

## Fidelity
**High-fidelity (hifi)**: colores, tipografía, espaciado, sombras, interacciones y copia están finalizados. La implementación debe ser pixel-perfecta usando los componentes del codebase destino.

---

## Screens / Views

### 1. Landing / Configurador (única vista principal)
- **Purpose**: Permitir al cliente personalizar y comprar una camiseta sin abandonar la página.
- **Layout (desktop, ≥1180px)**:
  - **Top nav** sticky, alto 76px, fondo blanco con blur. 5 enlaces + 4 iconos de acción a la derecha.
  - **Hero grid de 3 columnas** (`1fr / 1.15fr / 1fr`), gap 40px, padding-top 56px:
    - **Col 1 (Hero copy)**: Título 2-líneas, párrafo lead, 3 bullets con icono circular + título + descripción, fila de trust signals con divisores de punto.
    - **Col 2 (Stage)**: Camiseta SVG fotorealista centrada sobre fondo radial cálido (con `border-radius: 32px`). Debajo: toggle "Pecho / Centro grande", luego strip de 4 miniaturas de vistas (front/back/side/folded).
    - **Col 3 (Configurador)**: Tarjeta blanca con borde y sombra, `border-radius: 28px`, padding 26px. Tres secciones numeradas:
      1. Elige color → grid 6×2 de swatches circulares
      2. Elige diseño → row de chips de categoría + grid 4 col de cards con paginación (chevrones)
      3. Elige talla → fila de pills S/M/L/XL/XXL + link "Guía de tallas"
      
      Pie: precio grande + botón negro "Agregar al carrito" + nota de envío gratis.
  - **Features strip** (4 columnas): fondo `#f6f4f0`, padding 28×36px, border-radius 22px. Icono circular blanco + título + texto secundario.
  - **Lower grid de 2 columnas** (1.4fr / 1fr), gap 32px, margin-top 64px:
    - **Cómo funciona**: Título + 4 pasos en fila con número circular + flecha derecha entre pasos.
    - **Review card**: Fondo `#f6f4f0`, cita en cursiva, 4.8/5 con 5 estrellas, avatar + nombre + verificación, flechas para navegar reseñas.
  - **Footer**: 4 columnas (marca + 3 columnas de enlaces), separador inferior con copyright.

### 2. Drawer de carrito (overlay)
- Slide-in desde la derecha, ancho 440px max, transform 300ms cubic-bezier(.2,.8,.2,1).
- Header con título + contador + botón cerrar.
- Lista de items: thumbnail (camiseta SVG mini con su placement real), nombre del diseño, color + talla, control de cantidad (-/+), precio, link "Quitar".
- Footer fijo: subtotal grande, indicador de progreso a envío gratis ($50), botón "Finalizar compra" full-width.
- Estado vacío: emoji + texto centrado.

### 3. Modal Guía de tallas (overlay)
- Card centrada 560px max, `border-radius: 24px`.
- Título + descripción + tabla (Talla / Pecho / Largo / Hombro).
- Click fuera o ESC cierra.

### 4. Search overlay (full screen)
- Fondo blanco 96% con blur 10px.
- Input gigante (32px Inter Tight bold) con borde inferior negro.
- Sugerencias debajo como chips clicables.

### 5. Popovers (cuenta + favoritos)
- Mini cards flotantes con scrim, ancho ~280-320px.

---

## Interactions & Behavior

### Configurador
- **Cambio de color**: Update inmediato del fill de la camiseta SVG; la tinta del estampado se invierte automáticamente (negro en claros, blanco en oscuros) según luminancia del color.
- **Cambio de diseño**: Update del overlay sobre el pecho. La paginación avanza/retrocede de 4 en 4 dentro de la categoría seleccionada.
- **Filtrado por categoría**: Resetea la paginación a 0.
- **Cambio de talla**: Pill negra activa.
- **Cambio de vista**: Click en miniatura cambia el ángulo (front/back/side/folded) tanto en la principal como reflejado en las miniaturas.
- **Toggle de placement**: Alterna entre logo pequeño en pecho izquierdo (rotado -2°, scale 0.32) y diseño centrado grande (scale 1.08).
- **Agregar al carrito**: Botón pasa a estado "success" verde con check 1.5s, toast inferior con mensaje, badge del carrito se incrementa.

### Carrito
- **Cantidades**: -/+ con mínimo 1.
- **Quitar item**: Elimina del array de cart.
- **Suma**: Subtotal recalculado en tiempo real; mensaje de "añade $X.XX más para envío gratis" si subtotal < $50.

### Favoritos
- Heart toggle en esquina del configurador (rojo si activo).
- Popover desde la nav lista los favoritos guardados como combinaciones `colorId-designId`. Click en uno carga esa combinación.

### Toast
- Aparece bottom-center, slide-up 250ms, auto-dismiss 2.2s.

### Animaciones / Transiciones
- Swatches: `transform: scale(1.06)` al hover, 120ms ease.
- Cards de diseño: hover border-color cambio 120ms.
- CTA: `translateY(-1px)` al hover, 120ms.
- Drawer: `transform: translateX(100%) → 0`, 300ms `cubic-bezier(.2,.8,.2,1)`.
- Scrim: opacity 0 → 1, 250ms ease.
- Toast: `translateY(80px) opacity 0 → translateY(0) opacity 1`, 250ms `cubic-bezier(.2,.8,.2,1)`.

### Teclado
- ESC cierra: drawer de carrito, search overlay, modal guía de tallas, popover de cuenta.

---

## State Management
Estado central (en el prototipo está como `useState` en `App`; en una app real iría en Zustand/Redux/contexto):

```ts
interface ConfiguratorState {
  colorId: string;          // ej. "cream"
  designId: string;         // ej. "mountains"
  category: "todos" | "naturaleza" | "minimalista" | "frases" | "abstracto";
  size: "S" | "M" | "L" | "XL" | "XXL";
  view: "front" | "back" | "side" | "folded";
  placement: "chest-small" | "center-large";
}

interface CartItem {
  id: string;               // `${colorId}-${designId}-${size}-${placement}`
  colorId, designId, size, placement;
  colorName, designName, colorHex;
  price: number;            // 24.99
  qty: number;
}

interface UIState {
  cartOpen: boolean;
  searchOpen: boolean;
  favOpen: boolean;
  accountOpen: boolean;
  sizeGuide: boolean;
  reviewIdx: number;
  designSlideStart: number;
  favs: string[];           // ["cream-mountains", ...]
  toast: string | null;
  ctaState: "idle" | "success";
}
```

---

## Design Tokens

### Colors
```css
--bg:              #ffffff;
--bg-soft:         #f6f4f0;   /* features strip, bullet icon bg, review card */
--bg-card:         #ffffff;
--ink:             #111111;   /* primary text, CTA bg */
--ink-soft:        #4b4b4b;
--ink-mute:        #8a8a8a;
--line:            #e8e6e1;
--line-strong:     #1a1a1a;
--accent-cream:    #ecdfc7;
--accent-cream-2:  #f4ecd9;

/* Verde éxito CTA */
--success:         #1f7a4d;
/* Estrellas */
--star:            #f5b400;
```

### T-shirt color palette (12 colores)
| id        | name       | hex      |
|-----------|------------|----------|
| white     | Blanco     | #f7f5f0  |
| black     | Negro      | #1a1a1a  |
| gray      | Gris       | #c9c9c8  |
| navy      | Marino     | #2c3a55  |
| olive     | Oliva      | #6b7a4f  |
| cream     | Crema      | #e8dcc2  |
| burgundy  | Vino       | #7a2a3a  |
| pink      | Rosa       | #e6c5c8  |
| babyblue  | Cielo      | #cdd9e2  |
| teal      | Verde mar  | #446b6f  |
| camel     | Camel      | #a07b50  |
| lilac     | Lila       | #d6c5d8  |

### Typography
- **Display**: `"Inter Tight"` (Google Fonts), weights 700/800/900, `letter-spacing: -0.02em` para títulos, -0.035em para H1.
- **Body**: `"Inter"` (Google Fonts), weights 400/500/600/700.
- **Sizes**:
  - H1 hero: `clamp(40px, 4.4vw, 64px)`, line-height .98
  - Section title: 28px / 800
  - Card title (config): 15px / 600
  - Body lead: 17px / 1.55 line-height
  - Body small: 13-14px
  - Price: 30px / 800 Inter Tight

### Spacing
- Shell max-width: 1440px, padding x: 48px desktop / 20px mobile
- Hero gap: 40px
- Features padding: 28px 36px
- Config card padding: 26px

### Radii
- sm: 10px (chips, buttons)
- md: 16px (cards)
- lg: 22px (features strip)
- xl: 28px (config card)
- pill: 999px (swatches, chips activos, icon-btn)

### Shadows
```css
--shadow-sm: 0 1px 2px rgba(0,0,0,.04);
--shadow-md: 0 6px 24px rgba(20,20,20,.06);
--shadow-lg: 0 18px 48px rgba(20,20,20,.10);
```

---

## Assets

### T-shirt SVG (`tshirt.jsx`)
SVG inline 600×600 viewBox. La silueta `BODY_PATH` define una camiseta crew-neck relajada con hombros anchos y mangas que salen casi horizontales. Para producción se puede:
- Mantener como componente SVG inline con props (recomendado, permite cambiar color en tiempo real).
- O reemplazar por una **librería de mockups reales** (ej. Threadless mockup, fotos de producto con clipping mask de color superpuesta).

El SVG usa 13 gradientes y patrones por instancia para sombreado fotorealista:
- Body radial gradient (light/lighter/color/darker)
- Vignette radial
- Left/right torso shadow linear gradients
- Center drape gradient
- Top shoulder highlight
- Chest highlight radial
- Sleeve cap highlights L/R
- Underarm shadows L/R
- Waist fold shadows L/R
- Hem shadow radial
- Microfabric pattern (puntos pequeños)
- Drop shadow filter

Colores derivados automáticamente del color base mediante función `shade(hex, amount)` que aclara u oscurece.

### Diseños del estampado (`designs.jsx`)
10 diseños SVG 200×200 viewBox: `mountains`, `wave`, `flower`, `text` (Las cosas buenas toman tiempo), `sun`, `circles`, `birds`, `leaf`, `sinprisa`, `geo`. Categorizados en: naturaleza, minimalista, frases, abstracto.

### Iconos (`icons.jsx`)
Set lucide-style inline. 24×24, stroke 2, round caps/joins.

### Imágenes
Ningún asset externo. Avatares de reseñas son gradientes de iniciales. No se usan fotos.

---

## Files in this Handoff

```
design_handoff_camiseta_customizer/
├── README.md            # este archivo
└── prototype/
    ├── index.html       # entrada principal
    ├── styles.css       # tokens + layout + componentes
    ├── app.jsx          # App raíz, estado, todas las secciones
    ├── tshirt.jsx       # componente Tshirt fotorealista
    ├── designs.jsx      # SVGs de los 10 estampados
    └── icons.jsx        # set de iconos
```

---

## Implementation Notes

1. **Para producción**, el SVG fotorealista de la camiseta puede ser reemplazado por imágenes de producto reales con técnica de color overlay (multiply blend mode sobre máscara). El SVG actual es excelente para prototipado, pero una camiseta fotografiada lucirá aún más real.

2. **Persistencia**: nada se persiste actualmente. Para producción, guardar carrito en `localStorage` o backend, favoritos por usuario.

3. **Checkout**: el botón "Finalizar compra" solo muestra un toast. Integrar con Stripe/Shopify/etc.

4. **Responsive**: breakpoints actuales en 1180px y 820px. Revisar diseño mobile para tablet en medio (768-1024).

5. **A11y**: revisar contraste de texto sobre swatches claros, asegurar labels en todos los inputs, focus-visible rings.

6. **i18n**: copia toda en español; extraer a archivos de traducción si hay multi-idioma.
