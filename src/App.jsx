import { useState, useEffect, useRef } from "react";
import {
  Scissors, Star, MapPin, Clock, Phone, Instagram,
  ChevronDown, Sparkles, Heart, Calendar, Award
} from "lucide-react";

// ═══════════════════════════════════════════════
// DATOS DEL NEGOCIO — editá estos valores
// ═══════════════════════════════════════════════
const NEGOCIO = {
  nombre: "Lino",
  tag: "Peluquería & Barbería Unisex",
  eslogan: "Tu mejor versión, en cada visita.",
  descripcion:
    "Cortes, diseño de barba, peinados y mucho más. Atendemos a todos con pasión, técnica y amor por el detalle.",
  direccion: "Magariños Cervantes 1359, CABA",
  telefono: "011 4975-9614",
  calendly: "https://calendly.com/peluqueria-lino",
  horario: "Mar–Sáb: 9:00 – 20:00",
  instagram: "peluquerialino",
};

const SERVICIOS = [
  {
    emoji: "✂️",
    nombre: "Corte de Cabello",
    desc: "Para hombres, mujeres y niños. Tijera y técnica profesional con acabado impecable.",
  },
  {
    emoji: "🪒",
    nombre: "Fade & Degradé",
    desc: "Degradé perfecto y prolijo. Definición total con el sello de nuestros barberos.",
  },
  {
    emoji: "🧔",
    nombre: "Barba Completa",
    desc: "Diseño, perfilado con navaja e hidratación. Tu barba, siempre en punto.",
  },
  {
    emoji: "✨",
    nombre: "Experiencia Full",
    desc: "Corte + barba + tratamiento especial. La experiencia completa de Peluquería Lino.",
  },
];

const RESENAS = [
  {
    nombre: "Matías G.",
    texto:
      "El mejor fade que me hicieron en la vida. Volví cuatro veces este mes, no hay más que decir.",
    stars: 5,
  },
  {
    nombre: "Valentina R.",
    texto:
      "El local es hermoso y el trato es increíble. Quedé re contenta con mi corte.",
    stars: 5,
  },
  {
    nombre: "Diego F.",
    texto:
      "La barba quedó perfecta. Se nota la dedicación en cada detalle. Muy recomendado.",
    stars: 5,
  },
];

// Estrellas aleatorias fijas (seed visual)
const STARS = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: ((i * 37 + 13) % 97),
  y: ((i * 53 + 7) % 95),
  size: (i % 3) + 1,
  delay: (i * 0.4) % 5,
  dur: 3 + (i % 3),
}));

// ═══════════════════════════════════════════════
// ESTILOS GLOBALES
// ═══════════════════════════════════════════════
const CSS = `
  @keyframes twinkle {
    0%,100% { opacity:.12; transform:scale(1); }
    50%      { opacity:.65; transform:scale(1.4); }
  }
  @keyframes floatSci {
    0%,100% { transform:translateY(0px) rotate(0deg); }
    50%     { transform:translateY(-18px) rotate(6deg); }
  }
  @keyframes shimmerGlow {
    0%,100% { box-shadow:0 0 28px rgba(168,85,247,.5), 0 0 60px rgba(168,85,247,.2); }
    50%     { box-shadow:0 0 55px rgba(168,85,247,.9), 0 0 100px rgba(168,85,247,.35); }
  }
  @keyframes fadeInUp {
    from { opacity:0; transform:translateY(44px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes bobChev {
    0%,100% { transform:translateX(-50%) translateY(0); }
    50%     { transform:translateX(-50%) translateY(12px); }
  }
  @keyframes gradShift {
    0%   { background-position:0% 50%; }
    50%  { background-position:100% 50%; }
    100% { background-position:0% 50%; }
  }

  .afu  { animation: fadeInUp .85s cubic-bezier(.22,1,.36,1) forwards; }
  .d1   { animation-delay:.05s;  opacity:0; }
  .d2   { animation-delay:.2s;   opacity:0; }
  .d3   { animation-delay:.35s;  opacity:0; }
  .d4   { animation-delay:.5s;   opacity:0; }
  .d5   { animation-delay:.65s;  opacity:0; }
  .d6   { animation-delay:.8s;   opacity:0; }

  .float-sci  { animation: floatSci 4.5s ease-in-out infinite; }
  .float-sci2 { animation: floatSci 5.5s ease-in-out infinite; animation-delay:1.5s; }
  .btn-glow   { animation: shimmerGlow 2.8s ease-in-out infinite; }
  .bob-chev   { animation: bobChev 2s ease-in-out infinite; position:absolute; bottom:2.5rem; left:50%; }

  .wavy-text {
    background-image: linear-gradient(135deg,#c084fc,#a855f7,#7c3aed,#a855f7,#c084fc);
    background-size: 300% 300%;
    animation: gradShift 5s ease infinite;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  .sec-fade   { opacity:0; transform:translateY(36px); transition:opacity .9s ease, transform .9s ease; }
  .sec-fade.v { opacity:1; transform:translateY(0); }

  .card-magic {
    transition: transform .35s cubic-bezier(.34,1.56,.64,1), box-shadow .35s ease, border-color .35s ease;
    cursor: default;
  }
  .card-magic:hover {
    transform: translateY(-12px) scale(1.04);
    box-shadow: 0 24px 55px rgba(168,85,247,.22);
    border-color: rgba(168,85,247,.5) !important;
  }

  .rev-card { transition: transform .3s ease, box-shadow .3s ease; cursor:default; }
  .rev-card:hover { transform: translateY(-8px); box-shadow:0 16px 40px rgba(168,85,247,.15); }

  .nav-a {
    color: rgba(233,213,255,.65);
    text-decoration: none;
    font-size: 13px;
    font-weight: 600;
    transition: color .2s;
  }
  .nav-a:hover { color:#e9d5ff; }

  .gal-item { transition: transform .3s ease, box-shadow .3s ease; cursor:pointer; }
  .gal-item:hover { transform:scale(1.04); box-shadow:0 12px 40px rgba(168,85,247,.25); }

  .btn-sec {
    display:inline-flex; align-items:center; gap:8px;
    border:1px solid rgba(168,85,247,.4);
    color:rgba(233,213,255,.8);
    font-weight:600; font-size:16px;
    padding:18px 40px; border-radius:50px;
    text-decoration:none;
    background:rgba(168,85,247,.06);
    transition:all .25s;
  }
  .btn-sec:hover { border-color:rgba(168,85,247,.85); color:#e9d5ff; }

  .footer-link { color:#a855f7; font-weight:800; font-size:13px; text-decoration:none; letter-spacing:.1em; text-transform:uppercase; }
  .footer-link:hover { text-decoration:underline; }

  * { box-sizing:border-box; }
  html { scroll-behavior:smooth; }
`;

// ═══════════════════════════════════════════════
// HOOK: Intersection Observer
// ═══════════════════════════════════════════════
function useVisible() {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVis(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, vis];
}

// ═══════════════════════════════════════════════
// COMPONENTE PRINCIPAL
// ═══════════════════════════════════════════════
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [s1ref, s1v] = useVisible();
  const [s2ref, s2v] = useVisible();
  const [s3ref, s3v] = useVisible();
  const [s4ref, s4v] = useVisible();

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 55);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  // Colores base
  const V   = "#a855f7";
  const VD  = "#7c3aed";
  const LAV = "#e9d5ff";
  const BG  = "linear-gradient(160deg,#0e0520 0%,#1a0840 35%,#200d4a 65%,#0e0520 100%)";

  return (
    <>
      <style>{CSS}</style>
      <div style={{ background: BG, color: LAV, fontFamily: "'Inter',sans-serif", minHeight: "100vh", overflowX: "hidden" }}>

        {/* ── NAVBAR ── */}
        <nav style={{
          position: "fixed", top: 0, width: "100%", zIndex: 100,
          background: scrolled ? "rgba(14,5,32,.9)" : "transparent",
          backdropFilter: scrolled ? "blur(18px)" : "none",
          borderBottom: scrolled ? "1px solid rgba(168,85,247,.15)" : "none",
          transition: "all .4s ease",
          padding: "1rem 0",
        }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, background: `linear-gradient(135deg,${VD},${V})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
                ✂️
              </div>
              <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 900, color: "#fff", letterSpacing: "0.05em" }}>
                Peluquería Lino
              </span>
            </div>
            {/* Links */}
            <div style={{ display: "flex", gap: "2rem" }}>
              {["Servicios","Galería","Reseñas","Contacto"].map(s => (
                <a key={s} href={`#${s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}`} className="nav-a">{s}</a>
              ))}
            </div>
            {/* CTA */}
            <a href={NEGOCIO.calendly} target="_blank" rel="noopener noreferrer"
              style={{ background: `linear-gradient(135deg,${VD},${V})`, color: "#fff", fontWeight: 800, fontSize: 13, padding: "10px 24px", borderRadius: 50, textDecoration: "none", letterSpacing: "0.05em", boxShadow: "0 4px 20px rgba(168,85,247,.4)", transition: "transform .2s, box-shadow .2s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.06)"; e.currentTarget.style.boxShadow = "0 6px 30px rgba(168,85,247,.65)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)";   e.currentTarget.style.boxShadow = "0 4px 20px rgba(168,85,247,.4)"; }}>
              ✦ Reservar Turno
            </a>
          </div>
        </nav>

        {/* ── HERO ── */}
        <section style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>

          {/* Estrellas SVG */}
          <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
            {STARS.map(s => (
              <circle key={s.id} cx={`${s.x}%`} cy={`${s.y}%`} r={s.size} fill="#e9d5ff"
                style={{ animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite` }} />
            ))}
          </svg>

          {/* Orbes de luz */}
          <div style={{ position: "absolute", top: "12%", left: "6%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle,rgba(124,58,237,.25) 0%,transparent 70%)", filter: "blur(48px)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", bottom: "8%", right: "5%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle,rgba(192,132,252,.2) 0%,transparent 70%)", filter: "blur(48px)", pointerEvents: "none" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 700, height: 700, borderRadius: "50%", background: "radial-gradient(circle,rgba(109,40,217,.1) 0%,transparent 65%)", filter: "blur(70px)", pointerEvents: "none" }} />

          {/* Tijeras flotantes */}
          <div className="float-sci"  style={{ position: "absolute", top: "15%", right: "8%",  opacity: .1, pointerEvents: "none" }}><Scissors size={160} color="#c084fc" /></div>
          <div className="float-sci2" style={{ position: "absolute", bottom: "18%", left: "6%", opacity: .07, pointerEvents: "none" }}><Scissors size={100} color={V} /></div>

          {/* Contenido hero */}
          <div style={{ position: "relative", zIndex: 10, textAlign: "center", padding: "0 1.5rem", maxWidth: 880, marginTop: 80 }}>

            <div className="afu d1">
              <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(168,85,247,.12)", border: "1px solid rgba(168,85,247,.3)", borderRadius: 50, padding: "8px 22px", fontSize: 12, fontWeight: 700, letterSpacing: "0.3em", textTransform: "uppercase", color: "#c084fc" }}>
                ✦ Unisex · CABA · Desde 2010 ✦
              </span>
            </div>

            <div className="afu d2" style={{ marginTop: "1.5rem" }}>
              <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(52px,10vw,108px)", fontWeight: 900, lineHeight: 1, color: "#fff", letterSpacing: "-0.01em" }}>
                Peluquería
              </h1>
              <h1 className="wavy-text" style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(52px,10vw,108px)", fontWeight: 900, lineHeight: 1, letterSpacing: "-0.01em", marginTop: "0.1em" }}>
                &amp; Barbería
              </h1>
              <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(32px,6vw,68px)", fontWeight: 700, fontStyle: "italic", lineHeight: 1.2, color: "rgba(233,213,255,.7)", marginTop: "0.25em" }}>
                Lino ✦
              </h1>
            </div>

            <div className="afu d3" style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 14, margin: "1.6rem 0 1rem" }}>
              <div style={{ height: 1, width: 50, background: `linear-gradient(to right,transparent,${VD})` }} />
              <em style={{ color: "rgba(233,213,255,.55)", fontSize: 17, fontStyle: "italic" }}>"{NEGOCIO.eslogan}"</em>
              <div style={{ height: 1, width: 50, background: `linear-gradient(to left,transparent,${VD})` }} />
            </div>

            <p className="afu d4" style={{ color: "rgba(233,213,255,.42)", fontSize: 15, maxWidth: 460, margin: "0 auto 3rem", lineHeight: 1.75 }}>
              {NEGOCIO.descripcion}
            </p>

            <div className="afu d5" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={NEGOCIO.calendly} target="_blank" rel="noopener noreferrer" className="btn-glow"
                style={{ display: "inline-flex", alignItems: "center", gap: 10, background: `linear-gradient(135deg,${VD},${V},${VD})`, backgroundSize: "200%", color: "#fff", fontWeight: 900, fontSize: 16, padding: "18px 40px", borderRadius: 50, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", transition: "transform .2s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.07)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
                <Calendar size={20} /> Reservar Turno
              </a>
              <a href="#servicios" className="btn-sec">Ver Servicios ↓</a>
            </div>

            <div className="afu d6" style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "3.5rem", fontSize: 13, color: "rgba(233,213,255,.3)", flexWrap: "wrap" }}>
              {[
                { Icon: Clock, text: NEGOCIO.horario },
                { Icon: MapPin, text: NEGOCIO.direccion },
                { Icon: Phone, text: NEGOCIO.telefono },
              ].map(({ Icon, text }, i) => (
                <span key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Icon size={13} color={V} /> {text}
                </span>
              ))}
            </div>
          </div>

          <div className="bob-chev"><ChevronDown size={30} color="rgba(168,85,247,.4)" /></div>
        </section>

        {/* ── SERVICIOS ── */}
        <section id="servicios" ref={s1ref} className={`sec-fade${s1v ? " v" : ""}`}
          style={{ padding: "7rem 1.5rem", position: "relative" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <p style={{ color: V, fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 800, marginBottom: 12 }}>✦ Lo que ofrecemos ✦</p>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(30px,5vw,52px)", fontWeight: 900, color: "#fff" }}>
                Nuestros <span style={{ color: V, fontStyle: "italic" }}>Servicios</span>
              </h2>
              <div style={{ width: 60, height: 2, background: `linear-gradient(to right,transparent,${V},transparent)`, margin: "1.5rem auto 0" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: "1.5rem" }}>
              {SERVICIOS.map(({ emoji, nombre, desc }, i) => (
                <div key={i} className="card-magic"
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(168,85,247,.18)", borderRadius: 24, padding: "2.5rem 2rem", textAlign: "center", backdropFilter: "blur(12px)", boxShadow: "0 4px 30px rgba(0,0,0,.3)" }}>
                  <div style={{ fontSize: 46, marginBottom: "1.2rem" }}>{emoji}</div>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 12 }}>{nombre}</h3>
                  <p style={{ color: "rgba(233,213,255,.5)", fontSize: 14, lineHeight: 1.7 }}>{desc}</p>
                  <div style={{ width: 32, height: 2, background: V, margin: "1.5rem auto 0", borderRadius: 99 }} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── GALERÍA ── */}
        <section id="galeria" ref={s2ref} className={`sec-fade${s2v ? " v" : ""}`}
          style={{ padding: "7rem 1.5rem" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <p style={{ color: V, fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 800, marginBottom: 12 }}>✦ Nuestro trabajo ✦</p>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(30px,5vw,52px)", fontWeight: 900, color: "#fff" }}>
                Galería de <span style={{ color: V, fontStyle: "italic" }}>Trabajos</span>
              </h2>
              <div style={{ width: 60, height: 2, background: `linear-gradient(to right,transparent,${V},transparent)`, margin: "1.5rem auto 0" }} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem" }}>
              {[
                { gridColumn: "1 / span 2", gridRow: "1 / span 2", minHeight: 300 },
                { gridColumn: "auto",       gridRow: "auto",        minHeight: 135 },
                { gridColumn: "auto",       gridRow: "auto",        minHeight: 135 },
                { gridColumn: "auto",       gridRow: "auto",        minHeight: 135 },
                { gridColumn: "auto",       gridRow: "auto",        minHeight: 135 },
              ].map((item, i) => (
                <div key={i} className="gal-item"
                  style={{ ...item, background: `linear-gradient(${130 + i * 22}deg,rgba(109,40,217,.15),rgba(168,85,247,.07),rgba(192,132,252,.04))`, border: "1px solid rgba(168,85,247,.14)", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", backdropFilter: "blur(8px)" }}>
                  <div style={{ textAlign: "center", opacity: .22 }}>
                    <div style={{ fontSize: i === 0 ? 44 : 28, marginBottom: 6 }}>✂️</div>
                    <div style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.2em", color: "#c084fc" }}>
                      {i === 0 ? "Foto del local" : "Tu trabajo"}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p style={{ textAlign: "center", color: "rgba(233,213,255,.28)", fontSize: 13, marginTop: "1.5rem" }}>
              Seguinos en{" "}
              <a href={`https://instagram.com/${NEGOCIO.instagram}`} target="_blank" rel="noopener noreferrer"
                style={{ color: V, textDecoration: "none" }}>
                @{NEGOCIO.instagram}
              </a>{" "}para ver los últimos trabajos ✨
            </p>
          </div>
        </section>

        {/* ── RESEÑAS ── */}
        <section id="resenas" ref={s3ref} className={`sec-fade${s3v ? " v" : ""}`}
          style={{ padding: "7rem 1.5rem" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "4rem" }}>
              <p style={{ color: V, fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 800, marginBottom: 12 }}>✦ Lo que dicen ✦</p>
              <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(30px,5vw,52px)", fontWeight: 900, color: "#fff" }}>
                Clientes que <span style={{ color: V, fontStyle: "italic" }}>confían en Lino</span>
              </h2>
              <div style={{ width: 60, height: 2, background: `linear-gradient(to right,transparent,${V},transparent)`, margin: "1.5rem auto 0" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: "1.5rem" }}>
              {RESENAS.map(({ nombre, texto, stars }, i) => (
                <div key={i} className="rev-card"
                  style={{ background: "rgba(255,255,255,.04)", border: "1px solid rgba(168,85,247,.18)", borderRadius: 24, padding: "2.2rem", backdropFilter: "blur(12px)" }}>
                  <div style={{ display: "flex", gap: 4, marginBottom: "1.2rem" }}>
                    {[...Array(stars)].map((_, j) => <Star key={j} size={15} fill={V} color={V} />)}
                  </div>
                  <p style={{ color: "rgba(233,213,255,.6)", fontSize: 14, lineHeight: 1.75, fontStyle: "italic", marginBottom: "1.5rem" }}>"{texto}"</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 34, height: 34, background: `linear-gradient(135deg,${VD},${V})`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 800, color: "#fff" }}>
                      {nombre[0]}
                    </div>
                    <span style={{ color: "#c084fc", fontWeight: 700, fontSize: 14 }}>{nombre}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA + CONTACTO ── */}
        <section id="contacto" ref={s4ref} className={`sec-fade${s4v ? " v" : ""}`}
          style={{ padding: "7rem 1.5rem", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(ellipse 80% 60% at 50% 50%,rgba(109,40,217,.18) 0%,transparent 70%)", pointerEvents: "none" }} />

          <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative" }}>
            <div style={{ fontSize: 52, marginBottom: "1.5rem" }}>💜</div>
            <p style={{ color: V, fontSize: 11, letterSpacing: "0.4em", textTransform: "uppercase", fontWeight: 800, marginBottom: 16 }}>✦ ¿Lista/o para el cambio? ✦</p>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(34px,6vw,58px)", fontWeight: 900, color: "#fff", lineHeight: 1.15, marginBottom: "1.2rem" }}>
              Agendá tu turno<br />
              <span style={{ color: V, fontStyle: "italic" }}>cuando quieras</span>
            </h2>
            <p style={{ color: "rgba(233,213,255,.45)", fontSize: 16, lineHeight: 1.7, marginBottom: "3rem" }}>
              Reservá en segundos, sin llamadas ni esperas.<br />
              Elegí el día y horario que mejor te quede.
            </p>

            <a href={NEGOCIO.calendly} target="_blank" rel="noopener noreferrer" className="btn-glow"
              style={{ display: "inline-flex", alignItems: "center", gap: 12, background: `linear-gradient(135deg,${VD},${V},${VD})`, backgroundSize: "200%", color: "#fff", fontWeight: 900, fontSize: 18, padding: "22px 56px", borderRadius: 50, textDecoration: "none", letterSpacing: "0.1em", textTransform: "uppercase", transition: "transform .2s", marginBottom: "5rem" }}
              onMouseEnter={e => e.currentTarget.style.transform = "scale(1.07)"}
              onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}>
              <Calendar size={22} /> Reservar Ahora
            </a>

            {/* Info contacto */}
            <div style={{ borderTop: "1px solid rgba(168,85,247,.15)", paddingTop: "4rem", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: "2.5rem" }}>
              {[
                { emoji: "📍", label: "Dirección", val: NEGOCIO.direccion, href: null },
                { emoji: "🕐", label: "Horario",   val: NEGOCIO.horario,   href: null },
                { emoji: "📱", label: "Instagram", val: `@${NEGOCIO.instagram}`, href: `https://instagram.com/${NEGOCIO.instagram}` },
              ].map(({ emoji, label, val, href }) => (
                <div key={label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
                  <div style={{ fontSize: 30 }}>{emoji}</div>
                  <span style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.15em", color: "rgba(233,213,255,.28)", fontWeight: 700 }}>{label}</span>
                  {href
                    ? <a href={href} target="_blank" rel="noopener noreferrer" style={{ color: V, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>{val}</a>
                    : <span style={{ color: "rgba(233,213,255,.68)", fontWeight: 500, fontSize: 14, lineHeight: 1.4, textAlign: "center" }}>{val}</span>
                  }
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ borderTop: "1px solid rgba(168,85,247,.1)", padding: "2rem 1.5rem", background: "rgba(0,0,0,.3)" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
            <span style={{ fontFamily: "'Playfair Display',serif", fontSize: 18, fontWeight: 900, color: "rgba(233,213,255,.8)" }}>
              ✂️ Peluquería &amp; Barbería Lino
            </span>
            <span style={{ color: "rgba(233,213,255,.2)", fontSize: 12 }}>
              © 2025 · Magariños Cervantes 1359, CABA
            </span>
            <a href={NEGOCIO.calendly} target="_blank" rel="noopener noreferrer" className="footer-link">
              Reservar ✦
            </a>
          </div>
        </footer>

      </div>
    </>
  );
}
