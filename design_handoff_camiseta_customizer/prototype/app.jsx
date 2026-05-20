const { useState, useEffect, useRef, useMemo } = React;

const COLORS = [
  { id: "white",    name: "Blanco",     hex: "#f7f5f0", row: 0, light: true },
  { id: "black",    name: "Negro",      hex: "#1a1a1a", row: 0, dark: true },
  { id: "gray",     name: "Gris",       hex: "#c9c9c8", row: 0 },
  { id: "navy",     name: "Marino",     hex: "#2c3a55", row: 0, dark: true },
  { id: "olive",    name: "Oliva",      hex: "#6b7a4f", row: 0 },
  { id: "cream",    name: "Crema",      hex: "#e8dcc2", row: 0 },
  { id: "burgundy", name: "Vino",       hex: "#7a2a3a", row: 1, dark: true },
  { id: "pink",     name: "Rosa",       hex: "#e6c5c8", row: 1 },
  { id: "babyblue", name: "Cielo",      hex: "#cdd9e2", row: 1 },
  { id: "teal",     name: "Verde mar",  hex: "#446b6f", row: 1, dark: true },
  { id: "camel",    name: "Camel",      hex: "#a07b50", row: 1 },
  { id: "lilac",    name: "Lila",       hex: "#d6c5d8", row: 1 },
];

const CATEGORIES = [
  { id: "todos",       label: "Todos" },
  { id: "naturaleza",  label: "Naturaleza" },
  { id: "minimalista", label: "Minimalista" },
  { id: "frases",      label: "Frases" },
  { id: "abstracto",   label: "Abstracto" },
];

const SIZES = ["S", "M", "L", "XL", "XXL"];

const REVIEWS = [
  {
    name: "Alex R.",
    initials: "AR",
    avatar: "linear-gradient(135deg,#8c7559,#5a4a35)",
    verified: true,
    text: "La calidad es increíble y las opciones de diseño son fantásticas.",
    em: "¡Mi opción favorita para camisetas personalizadas!",
    rating: 5,
  },
  {
    name: "Marina P.",
    initials: "MP",
    avatar: "linear-gradient(135deg,#d3a89b,#9d6f64)",
    verified: true,
    text: "Llegó en tres días y el estampado se ve impecable después de muchos lavados.",
    em: "El algodón es súper suave, muy recomendada.",
    rating: 5,
  },
  {
    name: "Diego F.",
    initials: "DF",
    avatar: "linear-gradient(135deg,#6b7a4f,#3f4a30)",
    verified: false,
    text: "Pedí tres en colores distintos. Cada una con un diseño diferente y todas perfectas.",
    em: "El proceso de diseño es divertidísimo.",
    rating: 5,
  },
];

const VIEWS = ["front", "back", "side", "folded"];

function App() {
  const { Tshirt, DESIGNS, Icons: I } = window;

  // --- Editable defaults (Tweaks) ---
  const TWEAKS = /*EDITMODE-BEGIN*/{
    "heroTitle": "Diseña tu",
    "heroTitle2": "camiseta perfecta",
    "heroLead": "Elige tu color favorito, selecciona un diseño y crea una camiseta única para ti.",
    "price": 24.99,
    "comparePrice": null,
    "primaryColorId": "cream",
    "primaryDesignId": "mountains"
  }/*EDITMODE-END*/;

  // --- State ---
  const [colorId, setColorId] = useState(TWEAKS.primaryColorId);
  const [designId, setDesignId] = useState(TWEAKS.primaryDesignId);
  const [category, setCategory] = useState("todos");
  const [size, setSize] = useState("M");
  const [view, setView] = useState("front");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState("");
  const [favs, setFavs] = useState([]);
  const [favOpen, setFavOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Inicio");
  const [toast, setToast] = useState(null);
  const [sizeGuide, setSizeGuide] = useState(false);
  const [reviewIdx, setReviewIdx] = useState(0);
  const [designSlideStart, setDesignSlideStart] = useState(0);
  const [ctaState, setCtaState] = useState("idle");
  const [accountOpen, setAccountOpen] = useState(false);
  const [placement, setPlacement] = useState("center-large");

  // --- Derived ---
  const color = useMemo(() => COLORS.find((c) => c.id === colorId), [colorId]);
  const filteredDesigns = useMemo(() => {
    return category === "todos" ? DESIGNS : DESIGNS.filter((d) => d.cat === category);
  }, [category]);
  const visibleDesigns = filteredDesigns.slice(designSlideStart, designSlideStart + 4);
  const design = useMemo(() => DESIGNS.find((d) => d.id === designId), [designId]);

  // Reset slider when category changes
  useEffect(() => { setDesignSlideStart(0); }, [category]);

  // --- Cart helpers ---
  const cartCount = cart.reduce((n, i) => n + i.qty, 0);
  const cartTotal = cart.reduce((n, i) => n + i.qty * i.price, 0);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(window.__toastT);
    window.__toastT = setTimeout(() => setToast(null), 2200);
  };

  const addToCart = () => {
    const id = `${colorId}-${designId}-${size}-${placement}`;
    setCart((prev) => {
      const ex = prev.find((i) => i.id === id);
      if (ex) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i));
      return [
        ...prev,
        {
          id,
          colorId, designId, size, placement,
          colorName: color.name, designName: design.name,
          colorHex: color.hex,
          price: TWEAKS.price, qty: 1,
        },
      ];
    });
    setCtaState("success");
    showToast(`Camiseta ${color.name.toLowerCase()} • ${design.name} • talla ${size} añadida`);
    setTimeout(() => setCtaState("idle"), 1500);
  };
  const updateQty = (id, delta) => setCart((p) =>
    p.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)));
  const removeItem = (id) => setCart((p) => p.filter((i) => i.id !== id));

  const toggleFav = () => {
    const key = `${colorId}-${designId}`;
    setFavs((f) => f.includes(key) ? f.filter(x => x !== key) : [...f, key]);
    showToast(favs.includes(key) ? "Quitado de favoritos" : "Añadido a favoritos");
  };
  const isFav = favs.includes(`${colorId}-${designId}`);

  // ESC handling
  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") {
        setCartOpen(false); setSearchOpen(false); setSizeGuide(false); setAccountOpen(false);
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, []);

  // Render the chosen design as a React element to pass into the shirt
  const designOverlay = design ? React.createElement(design.Comp, { color: pickInk(color) }) : null;

  return (
    <>
      {/* === NAV === */}
      <header className="nav">
        <div className="shell nav-inner">
          <a className="brand" href="#" onClick={(e) => { e.preventDefault(); setActiveNav("Inicio"); }}>
            <span className="brand-mark">G</span>
            <span>guardarropa</span>
          </a>
          <nav className="nav-links">
            {["Inicio", "Tienda", "Crear", "Nosotros", "Preguntas frecuentes"].map((label) => (
              <a key={label}
                 href="#"
                 className={`nav-link ${activeNav === label ? "active" : ""}`}
                 onClick={(e) => { e.preventDefault(); setActiveNav(label); }}>
                {label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <button className="icon-btn" aria-label="Buscar" onClick={() => setSearchOpen(true)}><I.Search /></button>
            <button className="icon-btn" aria-label="Cuenta" onClick={() => setAccountOpen(true)}><I.User /></button>
            <button className="icon-btn" aria-label="Favoritos" onClick={() => setFavOpen(o => !o)}>
              <I.Heart />
              {favs.length > 0 && <span className="pill">{favs.length}</span>}
            </button>
            <button className="icon-btn" aria-label="Carrito" onClick={() => setCartOpen(true)}>
              <I.Cart />
              {cartCount > 0 && <span className="pill">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      <main className="shell">
        {/* === HERO === */}
        <section className="hero" data-screen-label="01 Hero">
          {/* LEFT — copy */}
          <div className="hero-copy">
            <h1>
              {TWEAKS.heroTitle}<br />
              {TWEAKS.heroTitle2}
            </h1>
            <p className="lead">{TWEAKS.heroLead}</p>
            <ul className="bullets">
              <li className="bullet">
                <div className="bullet-icon"><I.Palette /></div>
                <div>
                  <div className="bullet-title">Elige tu color</div>
                  <div className="bullet-text">Escoge entre una amplia gama de colores premium.</div>
                </div>
              </li>
              <li className="bullet">
                <div className="bullet-icon"><I.Stamp /></div>
                <div>
                  <div className="bullet-title">Elige un diseño</div>
                  <div className="bullet-text">Explora estampados, frases y gráficos.</div>
                </div>
              </li>
              <li className="bullet">
                <div className="bullet-icon"><I.Shirt /></div>
                <div>
                  <div className="bullet-title">Ajuste perfecto</div>
                  <div className="bullet-text">Selecciona tu talla y nosotros nos encargamos del resto.</div>
                </div>
              </li>
            </ul>
            <div className="trust">
              <I.Shield />
              <span>Calidad premium</span>
              <span className="dot" />
              <span>100% algodón</span>
              <span className="dot" />
              <span>Devoluciones fáciles</span>
            </div>
          </div>

          {/* CENTER — stage */}
          <div className="stage">
            <div className="stage-bg" />
            <div className="tshirt-wrap">
              <Tshirt color={color.hex} design={designOverlay} view={view} placement={placement} />
            </div>
            <div className="placement-toggle" role="tablist" aria-label="Tamaño del estampado">
              <button className={placement === "chest-small" ? "active" : ""} onClick={() => setPlacement("chest-small")}>Pecho</button>
              <button className={placement === "center-large" ? "active" : ""} onClick={() => setPlacement("center-large")}>Centro grande</button>
            </div>
            <div className="thumb-row" role="tablist">
              {VIEWS.map((v) => (
                <button key={v}
                        className={`thumb ${view === v ? "active" : ""}`}
                        onClick={() => setView(v)}
                        aria-label={`Vista ${v}`}>
                  <Tshirt color={color.hex} design={designOverlay} view={v} placement={placement} />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT — configurator */}
          <aside className="config" data-screen-label="01 Hero — Configurador">
            <section className="config-section">
              <h3 className="config-title"><span className="num">1.</span> Elige color</h3>
              <div className="color-grid">
                {COLORS.map((c) => (
                  <button
                    key={c.id}
                    className={`swatch ${c.light ? "light" : ""} ${c.dark ? "dark" : ""} ${colorId === c.id ? "active" : ""}`}
                    style={{ background: c.hex }}
                    title={c.name}
                    aria-label={c.name}
                    onClick={() => setColorId(c.id)}
                  />
                ))}
              </div>
            </section>

            <section className="config-section">
              <h3 className="config-title"><span className="num">2.</span> Elige diseño</h3>
              <div className="cat-row">
                {CATEGORIES.map((cat) => (
                  <button key={cat.id}
                          className={`chip ${category === cat.id ? "active" : ""}`}
                          onClick={() => setCategory(cat.id)}>
                    {cat.label}
                  </button>
                ))}
              </div>
              <div className="design-row">
                {designSlideStart > 0 && (
                  <button className="design-nav left" onClick={() => setDesignSlideStart(s => Math.max(0, s - 1))}>
                    <I.ChevL />
                  </button>
                )}
                <div className="design-grid">
                  {visibleDesigns.map((d) => (
                    <button key={d.id}
                            className={`design-card ${designId === d.id ? "active" : ""}`}
                            onClick={() => setDesignId(d.id)}
                            title={d.name}>
                      {d.kind === "text" ? (
                        <div className="text-design">{textLabel(d.id)}</div>
                      ) : (
                        React.createElement(d.Comp, { color: "#1a1a1a" })
                      )}
                    </button>
                  ))}
                  {/* fill empty cells to keep grid */}
                  {Array.from({ length: Math.max(0, 4 - visibleDesigns.length) }).map((_, i) => (
                    <div key={`e${i}`} className="design-card" style={{ visibility: "hidden" }} />
                  ))}
                </div>
                {designSlideStart + 4 < filteredDesigns.length && (
                  <button className="design-nav right" onClick={() => setDesignSlideStart(s => s + 1)}>
                    <I.ChevR />
                  </button>
                )}
              </div>
            </section>

            <section className="config-section">
              <h3 className="config-title"><span className="num">3.</span> Elige talla</h3>
              <div className="size-row">
                {SIZES.map((s) => (
                  <button key={s}
                          className={`size-pill ${size === s ? "active" : ""}`}
                          onClick={() => setSize(s)}>
                    {s}
                  </button>
                ))}
                <button className="guide-link" onClick={() => setSizeGuide(true)}>
                  <I.Ruler /> Guía de tallas
                </button>
              </div>
            </section>

            <div className="price-row">
              <div className="price">
                ${TWEAKS.price.toFixed(2)}
                {TWEAKS.comparePrice && <span className="strike">${TWEAKS.comparePrice.toFixed(2)}</span>}
              </div>
              <button className={`cta ${ctaState === "success" ? "success" : ""}`} onClick={addToCart}>
                {ctaState === "success" ? (
                  <><I.Check /> Añadido</>
                ) : (
                  <><I.Cart /> Agregar al carrito</>
                )}
              </button>
            </div>
            <div className="shipping-note">
              <I.TruckSm /> Envío gratis en compras mayores a $50
            </div>

            {/* small heart toggle in corner of card */}
            <button
              onClick={toggleFav}
              aria-label="Favorito"
              style={{
                position: "absolute", top: 18, right: 18,
                width: 32, height: 32, borderRadius: 999, display: "grid", placeItems: "center",
                background: "transparent", color: isFav ? "#b3261e" : "var(--ink-mute)"
              }}>
              <I.Heart fill={isFav ? "#b3261e" : "none"} />
            </button>
          </aside>
        </section>

        {/* === FEATURES === */}
        <section className="features">
          <div className="feature">
            <div className="feature-icon"><I.Cotton /></div>
            <div>
              <div className="feature-title">Calidad premium</div>
              <div className="feature-text">Suave, transpirable y 100% algodón.</div>
            </div>
          </div>
          <div className="feature">
            <div className="feature-icon"><I.Leaf /></div>
            <div>
              <div className="feature-title">Impresión ecológica</div>
              <div className="feature-text">Tintas seguras para ti y para el planeta.</div>
            </div>
          </div>
          <div className="feature">
            <div className="feature-icon"><I.Truck /></div>
            <div>
              <div className="feature-title">Entrega rápida</div>
              <div className="feature-text">Enviado en 2 a 5 días hábiles.</div>
            </div>
          </div>
          <div className="feature">
            <div className="feature-icon"><I.Refresh /></div>
            <div>
              <div className="feature-title">Devoluciones fáciles</div>
              <div className="feature-text">Te encantará o te devolvemos tu dinero.</div>
            </div>
          </div>
        </section>

        {/* === LOWER: how it works + reviews === */}
        <section className="lower" data-screen-label="02 Cómo funciona + Reseñas">
          <div>
            <h2 className="section-title">Cómo funciona</h2>
            <div className="steps">
              {[
                { n: 1, t: "Elige color", d: "Elige el color perfecto que combine con tu estilo." },
                { n: 2, t: "Elige un diseño", d: "Explora nuestra colección o elige tu favorito." },
                { n: 3, t: "Selecciona talla", d: "Encuentra tu talla ideal usando nuestra guía." },
                { n: 4, t: "Haz tu pedido", d: "La imprimimos y la entregamos hasta tu puerta." },
              ].map((s, i) => (
                <div key={s.n} className="step">
                  <div className="step-num">{s.n}</div>
                  <h4>{s.t}</h4>
                  <p>{s.d}</p>
                  {i < 3 && <div className="step-arrow"><I.ArrowR /></div>}
                </div>
              ))}
            </div>
          </div>

          <div className="review-card">
            <div className="review-head">
              <h3>Amada por nuestros clientes</h3>
            </div>
            <div className="rating">
              <span className="stars">
                {Array.from({ length: 5 }).map((_, i) => <I.Star key={i} />)}
              </span>
              <strong>4.8/5</strong>
              <span style={{ color: "var(--ink-mute)" }}>(2,341 reseñas)</span>
            </div>
            <div className="review-body">
              "{REVIEWS[reviewIdx].text}"
              <em>{REVIEWS[reviewIdx].em}</em>
            </div>
            <div className="review-foot">
              <div className="reviewer">
                <div className="avatar" style={{ background: REVIEWS[reviewIdx].avatar }}>{REVIEWS[reviewIdx].initials}</div>
                <span>{REVIEWS[reviewIdx].name}</span>
                {REVIEWS[reviewIdx].verified && (
                  <span className="verified" title="Compra verificada">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1l2 3 3.5-.5L18 7l3 1.5-1.5 3L21 15l-2.5 1.5L18 20l-3.5-.5L12 23l-2.5-3.5L6 20l-.5-3.5L3 15l1.5-3.5L3 8l3-1L7 3.5 10.5 4z" /><path d="M8 12l3 3 5-6" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </span>
                )}
              </div>
              <div className="review-nav">
                <button onClick={() => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}><I.ChevL /></button>
                <button onClick={() => setReviewIdx((i) => (i + 1) % REVIEWS.length)}><I.ChevR /></button>
              </div>
            </div>
          </div>
        </section>

        {/* === FOOTER === */}
        <footer className="footer">
          <div className="footer-grid">
            <div>
              <div className="brand" style={{ marginBottom: 12 }}>
                <span className="brand-mark">G</span>
                <span>guardarropa</span>
              </div>
              <p style={{ color: "var(--ink-mute)", fontSize: 14, maxWidth: "32ch", lineHeight: 1.5 }}>
                Camisetas personalizadas, hechas con algodón premium e impresas con tintas seguras.
              </p>
            </div>
            <div>
              <h5>Tienda</h5>
              <ul>
                <li><a href="#">Camisetas</a></li>
                <li><a href="#">Sudaderas</a></li>
                <li><a href="#">Tote bags</a></li>
                <li><a href="#">Tarjetas de regalo</a></li>
              </ul>
            </div>
            <div>
              <h5>Ayuda</h5>
              <ul>
                <li><a href="#">Guía de tallas</a></li>
                <li><a href="#">Envíos</a></li>
                <li><a href="#">Devoluciones</a></li>
                <li><a href="#">Contacto</a></li>
              </ul>
            </div>
            <div>
              <h5>Compañía</h5>
              <ul>
                <li><a href="#">Sobre nosotros</a></li>
                <li><a href="#">Sostenibilidad</a></li>
                <li><a href="#">Prensa</a></li>
                <li><a href="#">Trabaja con nosotros</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Guardarropa. Todos los derechos reservados.</span>
            <span>Hecho con amor en algún lugar tranquilo</span>
          </div>
        </footer>
      </main>

      {/* === Cart drawer === */}
      <div className={`scrim ${cartOpen ? "open" : ""}`} onClick={() => setCartOpen(false)} />
      <aside className={`drawer ${cartOpen ? "open" : ""}`}>
        <div className="drawer-head">
          <h3>Tu carrito {cartCount > 0 && <span style={{ color: "var(--ink-mute)", fontWeight: 500 }}>({cartCount})</span>}</h3>
          <button className="icon-btn" onClick={() => setCartOpen(false)}><I.X /></button>
        </div>
        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="empty">
              <div style={{ fontSize: 40, marginBottom: 12 }}>🧺</div>
              Tu carrito está vacío. Diseña tu primera camiseta.
            </div>
          ) : cart.map((item) => {
            const itemDesign = DESIGNS.find(d => d.id === item.designId);
            return (
              <div key={item.id} className="cart-item">
                <div className="cart-thumb" style={{ background: "transparent", padding: 0 }}>
                  <Tshirt color={item.colorHex}
                    design={itemDesign ? React.createElement(itemDesign.Comp, { color: pickInk({ hex: item.colorHex }) }) : null}
                    view="front" placement={item.placement || "chest-small"} />
                </div>
                <div className="cart-meta">
                  <h4>{item.designName}</h4>
                  <div className="sub">{item.colorName} · Talla {item.size}</div>
                  <div className="qty">
                    <button onClick={() => updateQty(item.id, -1)}><I.Minus /></button>
                    <span>{item.qty}</span>
                    <button onClick={() => updateQty(item.id, +1)}><I.Plus /></button>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div className="cart-price">${(item.price * item.qty).toFixed(2)}</div>
                  <button className="cart-remove" onClick={() => removeItem(item.id)}>Quitar</button>
                </div>
              </div>
            );
          })}
        </div>
        {cart.length > 0 && (
          <div className="drawer-foot">
            <div className="total">
              <span style={{ fontSize: 13, color: "var(--ink-mute)" }}>Subtotal</span>
              <span className="v">${cartTotal.toFixed(2)}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--ink-mute)", marginBottom: 14 }}>
              {cartTotal >= 50 ? "✓ Envío gratis incluido" : `Añade $${(50 - cartTotal).toFixed(2)} más para envío gratis`}
            </div>
            <a className="cta-full" href="#" onClick={(e) => { e.preventDefault(); showToast("Procediendo al pago…"); }}>Finalizar compra</a>
          </div>
        )}
      </aside>

      {/* === Search overlay === */}
      <div className={`search-overlay ${searchOpen ? "open" : ""}`}>
        <button className="search-close" onClick={() => setSearchOpen(false)}><I.X /></button>
        <input
          autoFocus={searchOpen}
          className="search-input"
          placeholder="¿Qué buscas hoy?"
          value={searchQ}
          onChange={(e) => setSearchQ(e.target.value)}
        />
        <div className="search-suggestions">
          {["camiseta blanca", "diseños minimalistas", "frases", "talla oversize", "rosa pastel", "naturaleza"].map(q => (
            <button key={q} onClick={() => setSearchQ(q)}>{q}</button>
          ))}
        </div>
      </div>

      {/* === Account popover === */}
      {accountOpen && (
        <>
          <div className="scrim open" onClick={() => setAccountOpen(false)} />
          <div style={{
            position: "fixed", top: 80, right: 80, zIndex: 110,
            background: "#fff", borderRadius: 18, padding: 22, width: 280,
            boxShadow: "var(--shadow-lg)", border: "1px solid var(--line)"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
              <div className="avatar" style={{ width: 44, height: 44, background: "linear-gradient(135deg,#1a1a1a,#444)" }}>?</div>
              <div>
                <div style={{ fontWeight: 600, fontSize: 14 }}>Invitada</div>
                <div style={{ fontSize: 12, color: "var(--ink-mute)" }}>Inicia sesión para guardar tus diseños</div>
              </div>
            </div>
            <button className="cta-full" onClick={() => { setAccountOpen(false); showToast("Próximamente"); }}>Iniciar sesión</button>
            <div style={{ fontSize: 13, marginTop: 10, textAlign: "center" }}>
              <a href="#" style={{ color: "var(--ink-soft)" }}>Crear cuenta</a>
            </div>
          </div>
        </>
      )}

      {/* === Favorites popover === */}
      {favOpen && (
        <>
          <div className="scrim open" onClick={() => setFavOpen(false)} />
          <div style={{
            position: "fixed", top: 80, right: 120, zIndex: 110,
            background: "#fff", borderRadius: 18, padding: 22, width: 320,
            boxShadow: "var(--shadow-lg)", border: "1px solid var(--line)"
          }}>
            <h4 style={{ margin: "0 0 12px", fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 700 }}>Favoritos</h4>
            {favs.length === 0 ? (
              <div style={{ color: "var(--ink-mute)", fontSize: 14, padding: "20px 0", textAlign: "center" }}>
                Aún no tienes diseños favoritos.<br />Toca el ♡ para guardar uno.
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {favs.map((key) => {
                  const [cid, did] = key.split("-");
                  const c = COLORS.find(x => x.id === cid);
                  const d = DESIGNS.find(x => x.id === did);
                  if (!c || !d) return null;
                  return (
                    <button key={key}
                            onClick={() => { setColorId(cid); setDesignId(did); setFavOpen(false); }}
                            style={{ display: "flex", alignItems: "center", gap: 12, padding: 10, borderRadius: 12, background: "var(--bg-soft)", textAlign: "left" }}>
                      <div style={{ width: 40, height: 40, borderRadius: 10, background: c.hex }} />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13 }}>{d.name}</div>
                        <div style={{ fontSize: 12, color: "var(--ink-mute)" }}>{c.name}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </>
      )}

      {/* === Size guide modal === */}
      <div className={`modal-scrim ${sizeGuide ? "open" : ""}`} onClick={() => setSizeGuide(false)}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
          <button className="icon-btn modal-close" onClick={() => setSizeGuide(false)}><I.X /></button>
          <h3>Guía de tallas</h3>
          <p style={{ color: "var(--ink-mute)", fontSize: 14, lineHeight: 1.5 }}>
            Medidas tomadas con la prenda extendida. Si dudas entre dos tallas, te recomendamos la más grande para un fit cómodo.
          </p>
          <table>
            <thead>
              <tr><th>Talla</th><th>Pecho (cm)</th><th>Largo (cm)</th><th>Hombro (cm)</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>S</strong></td><td>48</td><td>68</td><td>43</td></tr>
              <tr><td><strong>M</strong></td><td>52</td><td>70</td><td>45</td></tr>
              <tr><td><strong>L</strong></td><td>55</td><td>72</td><td>47</td></tr>
              <tr><td><strong>XL</strong></td><td>58</td><td>74</td><td>49</td></tr>
              <tr><td><strong>XXL</strong></td><td>62</td><td>76</td><td>52</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* === Toast === */}
      <div className={`toast ${toast ? "show" : ""}`}>
        {toast && <><I.Check /> {toast}</>}
      </div>
    </>
  );
}

// Helpers
function pickInk(color) {
  // Choose contrasting ink: light shirts -> near-black, dark shirts -> white
  if (!color) return "#1a1a1a";
  const c = color.hex.replace("#", "");
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return lum > 0.55 ? "#1a1a1a" : "#f7f5f0";
}

function textLabel(designId) {
  if (designId === "text") return ["LAS COSAS", "BUENAS", "TOMAN", "TIEMPO"].join("\n");
  if (designId === "sinprisa") return "SIN PRISA";
  return "";
}

window.App = App;
