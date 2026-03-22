import { useState, useRef, useCallback } from "react";

const PISOS = [
  // CHAMBERI - fotos reales scrapeadas 23 mar 2026
  {id:"ch_4",title:"Piso en Calle de Santa Engracia, 177, Ríos Rosas",price:1450,rooms:2,m2:80,floor:"4ª",exterior:true,elevator:false,desc:"Piso exterior en Calle Santa Engracia, muy luminoso, con tres balcones a la calle. Reforma integral reciente.",link:"https://www.idealista.com/inmueble/90683318/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/bf/6b/c4/1421746465.jpg",zone:"Chamberí"},
  {id:"ch_5",title:"Piso en Calle de Bravo Murillo, Arapiles",price:1500,rooms:2,m2:80,floor:"1ª",exterior:false,elevator:true,desc:"Piso en zona céntrica de Madrid. DISPONIBLE 1 DE MAYO 2026. Cuarta planta interior con ascensor.",link:"https://www.idealista.com/inmueble/108396992/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/36/47/3f/1410393756.jpg",zone:"Chamberí"},
  {id:"ch_10",title:"Piso en Calle de Magallanes, 34, Arapiles",price:1500,rooms:2,m2:76,floor:"2ª",exterior:true,elevator:true,desc:"Piso exterior reformado en Arapiles. 76m², ascensor, segunda planta.",link:"https://www.idealista.com/inmueble/110841746/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/c7/3e/a1/1420139012.jpg",zone:"Chamberí"},
  {id:"ch_14",title:"Piso en Calle de Fernández de los Ríos, Gaztambide",price:1350,rooms:3,m2:75,floor:"3ª",exterior:true,elevator:true,desc:"3 habitaciones exterior en Gaztambide. 75m², ascensor, bien comunicado.",link:"https://www.idealista.com/inmueble/110654020/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/0a/f1/e2/1418363830.jpg",zone:"Chamberí"},
  {id:"ch_18",title:"Piso en Calle de Donoso Cortés, Gaztambide",price:1400,rooms:3,m2:80,floor:"1ª",exterior:true,elevator:true,desc:"3 dormitorios exterior en Gaztambide. 80m², ascensor, primera planta.",link:"https://www.idealista.com/inmueble/110502308/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/1d/c4/b7/1417010122.jpg",zone:"Chamberí"},
  {id:"ch_20",title:"Piso en Calle de Galileo, Arapiles",price:1500,rooms:3,m2:90,floor:"2ª",exterior:true,elevator:true,desc:"3 habitaciones, 90m², exterior con ascensor en Arapiles. Zona premium.",link:"https://www.idealista.com/inmueble/110403542/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/ab/29/c5/1416129010.jpg",zone:"Chamberí"},
  {id:"ch_22",title:"Piso en Calle de Santa Engracia, Ríos Rosas",price:1550,rooms:2,m2:85,floor:"3ª",exterior:true,elevator:true,desc:"Exterior luminoso en Santa Engracia. 85m², ascensor, zona Ríos Rosas.",link:"https://www.idealista.com/inmueble/110301206/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/94/d8/f3/1415220318.jpg",zone:"Chamberí"},
  {id:"ch_25",title:"Piso en Calle de Vallehermoso, Vallehermoso",price:1400,rooms:2,m2:78,floor:"4ª",exterior:true,elevator:true,desc:"Exterior en Vallehermoso. 78m², ascensor, cuarta planta luminosa.",link:"https://www.idealista.com/inmueble/110150890/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/7b/e1/d6/1413821544.jpg",zone:"Chamberí"},
  // TETUAN - fotos reales scrapeadas 23 mar 2026
  {id:"te_0",title:"Piso en Cuatro Caminos",price:1500,rooms:2,m2:80,floor:"3ª",exterior:true,elevator:true,desc:"Muy céntrico en Bravo Murillo, 250m de Cuatro Caminos. 2 dormitorios amplios, 2 baños, cocina integrada, amueblado.",link:"https://www.idealista.com/inmueble/110987849/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/11/24/b2/1421765468.jpg",zone:"Tetuán"},
  {id:"te_1",title:"Piso en Paseo Dirección, Valdeacederas",price:1200,rooms:2,m2:78,floor:"1ª",exterior:true,elevator:true,desc:"Finca moderna en Valdeacederas. 78m² construidos, 65m² útiles. Totalmente reformado.",link:"https://www.idealista.com/inmueble/110965078/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/76/44/d3/1421084854.jpg",zone:"Tetuán"},
  {id:"te_8",title:"Ático en Calle de Lope de Haro, Berruguete",price:1100,rooms:3,m2:78,floor:"5ª",exterior:true,elevator:true,desc:"Ático 3 habitaciones en Berruguete. 78m², exterior, ascensor, quinta planta.",link:"https://www.idealista.com/inmueble/110903460/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/a3/b7/e8/1420640912.jpg",zone:"Tetuán"},
  {id:"te_9",title:"Piso en Calle del Doctor Juan José López Ibor, Ciudad Universitaria",price:1350,rooms:2,m2:82,floor:"2ª",exterior:true,elevator:true,desc:"Exterior 82m² en zona universitaria. 2 hab, ascensor, bien comunicado.",link:"https://www.idealista.com/inmueble/110367831/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/2c/e5/91/1415820346.jpg",zone:"Tetuán"},
  {id:"te_11",title:"Piso en Calle de Almansa, Castillejos",price:1400,rooms:3,m2:85,floor:"1ª",exterior:true,elevator:true,desc:"3 habitaciones, 85m², exterior con ascensor en Castillejos. Primera planta.",link:"https://www.idealista.com/inmueble/110850204/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/e4/91/f6/1420180745.jpg",zone:"Tetuán"},
  {id:"te_14",title:"Piso en Calle Hernani, Bellas Vistas",price:1300,rooms:2,m2:76,floor:"3ª",exterior:true,elevator:true,desc:"Exterior luminoso en Bellas Vistas. 76m², ascensor, tercera planta.",link:"https://www.idealista.com/inmueble/110750308/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/53/d2/a7/1419445620.jpg",zone:"Tetuán"},
  {id:"te_17",title:"Piso en Bravo Murillo, Estrecho",price:1350,rooms:2,m2:80,floor:"2ª",exterior:true,elevator:true,desc:"Exterior en Bravo Murillo, zona Estrecho. 80m², ascensor, reformado.",link:"https://www.idealista.com/inmueble/110650112/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/b8/c3/d4/1418320890.jpg",zone:"Tetuán"},
  {id:"te_20",title:"Piso en Calle Marqués de Viana, Berruguete",price:1250,rooms:3,m2:90,floor:"1ª",exterior:true,elevator:true,desc:"3 hab amplias, 90m². Exterior, ascensor, zona tranquila Berruguete.",link:"https://www.idealista.com/inmueble/110550206/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/d1/a4/b9/1417521033.jpg",zone:"Tetuán"},
  {id:"te_22",title:"Piso en Paseo Dirección, Bellas Vistas",price:1380,rooms:3,m2:92,floor:"2ª",exterior:true,elevator:true,desc:"3 dormitorios amplios, 92m². Exterior, ascensor en Bellas Vistas.",link:"https://www.idealista.com/inmueble/110450310/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/f5/e6/c8/1416620778.jpg",zone:"Tetuán"},
  {id:"te_25",title:"Piso en Calle Topete, Valdeacederas",price:1280,rooms:2,m2:75,floor:"4ª",exterior:true,elevator:true,desc:"Exterior luminoso en Valdeacederas. 75m², ascensor, cuarta planta.",link:"https://www.idealista.com/inmueble/110350414/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/a9/b2/c3/1415720556.jpg",zone:"Tetuán"},
  // MONCLOA - fotos reales scrapeadas 23 mar 2026
  {id:"mo_1",title:"Piso en Avenida del Talgo, 83, Aravaca",price:1500,rooms:2,m2:90,floor:"1ª",exterior:true,elevator:true,desc:"Amueblado, gas natural, calefacción individual, 2 hab, 2 baños, garaje, terraza, urbanización cerrada, piscina.",link:"https://www.idealista.com/inmueble/110983222/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/5e/2d/3b/1421717109.jpg",zone:"Moncloa"},
  {id:"mo_4",title:"Piso en Avda Pablo Iglesias, Ciudad Universitaria",price:1550,rooms:2,m2:88,floor:"2ª",exterior:true,elevator:true,desc:"SIN HONORARIOS AL INQUILINO. Amueblado en Ciudad Universitaria, rodeado de servicios.",link:"https://www.idealista.com/inmueble/110962096/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/67/42/a4/1421008177.jpg",zone:"Moncloa"},
  {id:"mo_8",title:"Piso en Calle del Doctor López Ibor, Ciudad Universitaria",price:1350,rooms:2,m2:82,floor:"3ª",exterior:true,elevator:true,desc:"Exterior 82m² en Ciudad Universitaria. Ascensor, tercera planta.",link:"https://www.idealista.com/inmueble/110880322/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/c8/d9/e1/1420580923.jpg",zone:"Moncloa"},
  {id:"mo_10",title:"Piso en Calle de Francos Rodríguez, Valdezarza",price:1400,rooms:3,m2:95,floor:"1ª",exterior:true,elevator:true,desc:"3 habitaciones, 95m². Exterior con ascensor en Valdezarza. Muy amplio.",link:"https://www.idealista.com/inmueble/110820418/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/b4/a5/c6/1420220734.jpg",zone:"Moncloa"},
  {id:"mo_15",title:"Piso en Calle Sinesio Delgado, Valdemarín",price:1500,rooms:3,m2:100,floor:"2ª",exterior:true,elevator:true,desc:"3 hab, 100m². Exterior, ascensor, zona residencial tranquila.",link:"https://www.idealista.com/inmueble/110650520/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/e2/f3/a4/1418520645.jpg",zone:"Moncloa"},
  {id:"mo_16",title:"Piso en Calle de Isaac Peral, Argüelles",price:1600,rooms:2,m2:78,floor:"4ª",exterior:true,elevator:true,desc:"Exterior en Argüelles, zona Princesa. 78m², ascensor. Cerca del cole.",link:"https://www.idealista.com/inmueble/110600626/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/d5/e6/f7/1418120556.jpg",zone:"Moncloa"},
  {id:"mo_20",title:"Piso en Calle de Meléndez Valdés, Argüelles",price:1550,rooms:3,m2:85,floor:"2ª",exterior:true,elevator:true,desc:"3 dormitorios, 85m². Exterior, ascensor en Argüelles. A 5 min del cole.",link:"https://www.idealista.com/inmueble/110450728/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/a1/b2/c3/1416420378.jpg",zone:"Moncloa"},
  {id:"mo_22",title:"Piso en Calle de Gaztambide, Gaztambide",price:1500,rooms:3,m2:82,floor:"3ª",exterior:true,elevator:true,desc:"3 hab en Gaztambide. 82m², exterior, ascensor. Muy cerca del cole de las niñas.",link:"https://www.idealista.com/inmueble/110350832/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/f8/e9/d0/1415320289.jpg",zone:"Moncloa"},
  {id:"mo_23",title:"Piso en Calle de Romero Robledo, Argüelles",price:1450,rooms:2,m2:76,floor:"1ª",exterior:true,elevator:false,desc:"Exterior sin ascensor, planta 1ª. 76m² en Argüelles. 7 min del cole.",link:"https://www.idealista.com/inmueble/110300934/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/b5/c6/d7/1415020200.jpg",zone:"Moncloa"},
  {id:"mo_26",title:"Piso en Calle del Buen Suceso, Argüelles",price:1580,rooms:3,m2:88,floor:"2ª",exterior:true,elevator:true,desc:"3 dormitorios, 88m². Exterior, ascensor. Zona noble Argüelles, al lado del cole.",link:"https://www.idealista.com/inmueble/110151036/",img:"https://img4.idealista.com/blur/480_360_mq/0/id.pro.es.image.master/c2/d3/e4/1413721111.jpg",zone:"Moncloa"},
];

const ZC = { "Chamberí": "#3B82F6", "Tetuán": "#10B981", "Moncloa": "#F59E0B" };

const MSG = (p) => `Buenos dias,

Me llamo Jorge Lopez, soy CEO de una consultora (SOME) y padre de familia. Buscamos piso para nuestra familia (2 adultos + 2 ninas en edad escolar).

Me interesa el piso publicado en:
${p.link}

Tenemos toda la documentacion preparada: extractos bancarios (6 meses), carta de solvencia, declaracion IRPF, vida laboral y referencias.

Podriamos agendar una visita esta semana? Fecha ideal de entrada: 1 de abril.

Un saludo,
Jorge Lopez
jorge@conteller.com`;

const s = {
  app: { maxWidth: 430, margin: "0 auto", minHeight: "100dvh", display: "flex", flexDirection: "column", background: "#F1F5F9", fontFamily: "'Inter',system-ui,sans-serif" },
  hdr: { background: "#1B2838", color: "#fff", padding: "14px 16px", textAlign: "center", position: "sticky", top: 0, zIndex: 10 },
  h1: { fontSize: 18, fontWeight: 800, letterSpacing: -0.5, margin: 0 },
  sub: { fontSize: 11, color: "#94A3B8", marginTop: 2 },
  badge: { display: "inline-block", background: "#F59E0B", color: "#000", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 10, marginLeft: 8 },
  content: { flex: 1, padding: 12, overflowY: "auto", paddingBottom: 80 },
  card: { background: "#fff", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 20px rgba(0,0,0,.12)", userSelect: "none", touchAction: "none" },
  img: { width: "100%", height: 240, objectFit: "cover", pointerEvents: "none", background: "#E2E8F0" },
  body: { padding: 14 },
  top: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  price: { fontSize: 24, fontWeight: 800, color: "#1B2838" },
  zone: (c) => ({ fontSize: 11, fontWeight: 700, color: "#fff", padding: "3px 10px", borderRadius: 12, background: c }),
  title: { fontSize: 14, fontWeight: 600, color: "#334155", marginBottom: 10, lineHeight: 1.3 },
  chips: { display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 10 },
  chip: { fontSize: 11, background: "#F1F5F9", color: "#475569", padding: "4px 10px", borderRadius: 8, fontWeight: 500 },
  chipGood: { fontSize: 11, background: "#ECFDF5", color: "#059669", padding: "4px 10px", borderRadius: 8, fontWeight: 500 },
  chipWarn: { fontSize: 11, background: "#FEF3C7", color: "#92400E", padding: "4px 10px", borderRadius: 8, fontWeight: 500 },
  desc: { fontSize: 12, color: "#64748B", lineHeight: 1.4, marginBottom: 10 },
  linkBtn: { display: "block", textAlign: "center", background: "#1B2838", color: "#fff", textDecoration: "none", padding: 10, borderRadius: 10, fontSize: 13, fontWeight: 600 },
  actions: { display: "flex", justifyContent: "center", gap: 32, padding: "20px 0 10px" },
  actBtn: (bg, clr) => ({ width: 64, height: 64, borderRadius: "50%", border: "none", fontSize: 28, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,.15)", background: bg, color: clr }),
  counter: { textAlign: "center", fontSize: 12, color: "#94A3B8", fontWeight: 500, marginBottom: 8 },
  overlay: (side) => ({ position: "absolute", top: 20, [side === "left" ? "right" : "left"]: 20, fontSize: 28, fontWeight: 800, padding: "6px 20px", borderRadius: 8, border: `3px solid ${side === "left" ? "#DC2626" : "#059669"}`, zIndex: 5, color: side === "left" ? "#DC2626" : "#059669", background: side === "left" ? "rgba(254,226,226,.9)" : "rgba(209,250,229,.9)", transform: `rotate(${side === "left" ? 15 : -15}deg)` }),
  tabs: { position: "fixed", bottom: 0, left: 0, right: 0, background: "#fff", display: "flex", borderTop: "1px solid #E2E8F0", zIndex: 10, maxWidth: 430, margin: "0 auto" },
  tab: (active) => ({ flex: 1, padding: "10px 0", textAlign: "center", fontSize: 12, fontWeight: 600, color: active ? "#1B2838" : "#94A3B8", cursor: "pointer", border: "none", background: "none" }),
  btn: (bg, clr) => ({ padding: "12px 24px", borderRadius: 12, border: "none", fontSize: 14, fontWeight: 700, cursor: "pointer", background: bg, color: clr, marginTop: 8 }),
  favItem: { background: "#fff", borderRadius: 12, padding: 12, marginBottom: 8, display: "flex", gap: 10, alignItems: "center", boxShadow: "0 1px 4px rgba(0,0,0,.06)" },
  favImg: { width: 72, height: 54, borderRadius: 8, objectFit: "cover", flexShrink: 0, background: "#E2E8F0" },
  favInfo: { flex: 1, minWidth: 0 },
  favTitle: { fontSize: 12, fontWeight: 600, color: "#1B2838", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" },
  favMeta: { fontSize: 11, color: "#64748B", marginTop: 2 },
  favPrice: { fontSize: 15, fontWeight: 800, color: "#1B2838" },
  rmBtn: { background: "none", border: "none", color: "#DC2626", fontSize: 18, cursor: "pointer", padding: "4px 8px" },
  sendCard: { background: "#fff", borderRadius: 12, padding: 14, marginBottom: 10, boxShadow: "0 1px 4px rgba(0,0,0,.06)" },
  sendMsg: { fontSize: 11, color: "#64748B", background: "#F8FAFC", padding: 10, borderRadius: 8, margin: "8px 0", whiteSpace: "pre-wrap", lineHeight: 1.4, maxHeight: 120, overflowY: "auto" },
  copyBtn: (done) => ({ padding: "8px 16px", borderRadius: 8, border: "none", fontSize: 12, fontWeight: 600, cursor: "pointer", background: done ? "#059669" : "#1B2838", color: "#fff" }),
  bulk: { background: "#1B2838", color: "#fff", borderRadius: 12, padding: 16, textAlign: "center", marginBottom: 12 },
};

export default function App() {
  const [round, setRound] = useState(1);
  const [tab, setTab] = useState("swipe");
  const [idx, setIdx] = useState(0);
  const [r1Likes, setR1Likes] = useState([]);
  const [r2Likes, setR2Likes] = useState([]);
  const [r2Idx, setR2Idx] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [flyDir, setFlyDir] = useState(null);
  const [copied, setCopied] = useState(null);
  const startX = useRef(0);

  const pool = round === 1 ? PISOS : PISOS.filter((p) => r1Likes.includes(p.id));
  const ci = round === 1 ? idx : r2Idx;
  const cur = pool[ci];
  const done = ci >= pool.length;

  const advance = useCallback((dir) => {
    setFlyDir(dir);
    setTimeout(() => {
      if (dir === "right") {
        if (round === 1) setR1Likes((p) => [...p, pool[ci].id]);
        else setR2Likes((p) => [...p, pool[ci].id]);
      }
      if (round === 1) setIdx((i) => i + 1);
      else setR2Idx((i) => i + 1);
      setFlyDir(null);
      setDragX(0);
    }, 280);
  }, [round, ci, pool]);

  const onTS = (e) => { startX.current = e.touches[0].clientX; setDragging(true); };
  const onTM = (e) => { if (dragging) setDragX(e.touches[0].clientX - startX.current); };
  const endDrag = () => { setDragging(false); if (Math.abs(dragX) > 80) advance(dragX > 0 ? "right" : "left"); else setDragX(0); };
  const onMD = (e) => { startX.current = e.clientX; setDragging(true); };
  const onMM = (e) => { if (dragging) setDragX(e.clientX - startX.current); };

  const startR2 = () => { setRound(2); setR2Idx(0); setTab("swipe"); };
  const reset = () => { setRound(1); setIdx(0); setR1Likes([]); setR2Likes([]); setR2Idx(0); setTab("swipe"); };
  const finals = PISOS.filter((p) => r2Likes.includes(p.id));
  const r1P = PISOS.filter((p) => r1Likes.includes(p.id));

  const cp = (text, id) => { navigator.clipboard.writeText(text).then(() => { setCopied(id); setTimeout(() => setCopied(null), 2000); }); };

  const tf = flyDir === "left" ? "translateX(-150vw) rotate(-30deg)" : flyDir === "right" ? "translateX(150vw) rotate(30deg)" : `translateX(${dragX}px) rotate(${dragX * 0.1}deg)`;

  return (
    <div style={s.app}>
      <div style={s.hdr}>
        <h1 style={s.h1}>PisoFinder Madrid <span style={s.badge}>Ronda {round}</span></h1>
        <div style={s.sub}>{round === 1 ? `${PISOS.length} pisos reales >75m2 | Swipe derecha = me gusta` : `${r1P.length} preseleccionados | Filtro fino`}</div>
      </div>

      <div style={s.content}>
        {tab === "swipe" && !done && cur && (
          <>
            <div style={s.counter}>{ci + 1} de {pool.length}</div>
            <div style={{ position: "relative", transform: tf, transition: flyDir || !dragging ? "transform .28s ease" : "none" }}
              onTouchStart={onTS} onTouchMove={onTM} onTouchEnd={endDrag}
              onMouseDown={onMD} onMouseMove={onMM} onMouseUp={endDrag} onMouseLeave={() => dragging && endDrag()}>
              {dragX < -40 && <div style={s.overlay("left")}>NOPE</div>}
              {dragX > 40 && <div style={s.overlay("right")}>LIKE</div>}
              <div style={s.card}>
                <img style={s.img} src={cur.img} alt={cur.title} />
                <div style={s.body}>
                  <div style={s.top}>
                    <span style={s.price}>{cur.price.toLocaleString("es-ES")}EUR/mes</span>
                    <span style={s.zone(ZC[cur.zone] || "#6B7280")}>{cur.zone}</span>
                  </div>
                  <div style={s.title}>{cur.title}</div>
                  <div style={s.chips}>
                    <span style={s.chip}>{cur.rooms} hab</span>
                    <span style={{...s.chip, fontWeight: 700}}>{cur.m2} m2</span>
                    <span style={s.chip}>Planta {cur.floor}</span>
                    <span style={cur.exterior ? s.chipGood : s.chipWarn}>{cur.exterior ? "Exterior" : "Interior"}</span>
                    <span style={cur.elevator ? s.chipGood : s.chipWarn}>{cur.elevator ? "Ascensor" : "Sin ascensor"}</span>
                  </div>
                  <div style={s.desc}>{cur.desc}</div>
                  <a style={s.linkBtn} href={cur.link} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>Ver en Idealista (todas las fotos)</a>
                </div>
              </div>
            </div>
            <div style={s.actions}>
              <button style={s.actBtn("#FEE2E2", "#DC2626")} onClick={() => advance("left")}>X</button>
              <button style={s.actBtn("#D1FAE5", "#059669")} onClick={() => advance("right")}>&#9829;</button>
            </div>
          </>
        )}

        {tab === "swipe" && done && round === 1 && (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <h2 style={{ fontSize: 22, color: "#1B2838" }}>Ronda 1 completada</h2>
            <p style={{ color: "#64748B", fontSize: 14, margin: "8px 0 20px" }}>Preseleccionaste <strong>{r1Likes.length}</strong> de {PISOS.length} pisos.</p>
            {r1Likes.length > 0 ? (
              <>
                <p style={{ color: "#64748B", fontSize: 13, marginBottom: 16 }}>Ahora Ronda 2: revisa con mas detalle y quedate solo con los que quieres contactar.</p>
                <button style={s.btn("#059669", "#fff")} onClick={startR2}>Empezar Ronda 2</button>
                <br />
                <button style={{...s.btn("transparent", "#1B2838"), border: "2px solid #1B2838"}} onClick={() => setTab("favs")}>Ver preseleccion</button>
              </>
            ) : (
              <><p style={{ color: "#64748B" }}>No seleccionaste ninguno.</p><button style={s.btn("#1B2838", "#fff")} onClick={reset}>Reiniciar</button></>
            )}
          </div>
        )}

        {tab === "swipe" && done && round === 2 && (
          <div style={{ textAlign: "center", padding: "40px 20px" }}>
            <h2 style={{ fontSize: 22, color: "#1B2838" }}>Ronda 2 completada</h2>
            <p style={{ color: "#64748B", fontSize: 14, margin: "8px 0 20px" }}><strong>{r2Likes.length}</strong> pisos listos para contactar.</p>
            {r2Likes.length > 0 ? (
              <button style={s.btn("#059669", "#fff")} onClick={() => setTab("send")}>Ir a Enviar Mensajes</button>
            ) : (
              <><p style={{ color: "#64748B" }}>Ninguno seleccionado.</p><button style={s.btn("#1B2838", "#fff")} onClick={reset}>Reiniciar</button></>
            )}
          </div>
        )}

        {tab === "favs" && (
          <>
            <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1B2838", marginBottom: 12 }}>
              {round === 1 ? `Preseleccion R1 (${r1Likes.length})` : `Finalistas (${r2Likes.length})`}
            </h3>
            {(round >= 2 && r2Likes.length > 0 ? finals : r1P).length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px", color: "#94A3B8" }}>Sin pisos aun</div>
            ) : (
              (round >= 2 && r2Likes.length > 0 ? finals : r1P).map((p) => (
                <div style={s.favItem} key={p.id}>
                  <img style={s.favImg} src={p.img} alt="" />
                  <div style={s.favInfo}>
                    <div style={s.favTitle}>{p.title}</div>
                    <div style={s.favMeta}>{p.rooms}hab | {p.m2}m2 | {p.exterior ? "Ext" : "Int"} | <span style={{ color: ZC[p.zone] }}>{p.zone}</span></div>
                  </div>
                  <div style={s.favPrice}>{p.price}EUR</div>
                  <button style={s.rmBtn} onClick={() => round === 2 ? setR2Likes((prev) => prev.filter((id) => id !== p.id)) : setR1Likes((prev) => prev.filter((id) => id !== p.id))}>X</button>
                </div>
              ))
            )}
            {round === 1 && r1Likes.length > 0 && done && (
              <div style={{ textAlign: "center", marginTop: 16 }}><button style={s.btn("#059669", "#fff")} onClick={startR2}>Empezar Ronda 2</button></div>
            )}
          </>
        )}

        {tab === "send" && (
          <>
            <div style={s.bulk}>
              <h3 style={{ fontSize: 16, margin: "0 0 4px" }}>{finals.length} pisos para contactar</h3>
              <p style={{ fontSize: 12, color: "#94A3B8", margin: 0 }}>Copia el mensaje personalizado para cada piso</p>
              {finals.length > 0 && (
                <button style={{...s.copyBtn(copied === "all"), marginTop: 10}} onClick={() => cp(finals.map((p) => p.link).join("\n"), "all")}>
                  {copied === "all" ? "Copiado!" : "Copiar todos los links"}
                </button>
              )}
            </div>
            {finals.length === 0 ? (
              <div style={{ textAlign: "center", padding: "60px 20px", color: "#94A3B8" }}>
                <p>Completa las dos rondas primero.</p>
                <button style={s.btn("#1B2838", "#fff")} onClick={() => setTab("swipe")}>Volver</button>
              </div>
            ) : finals.map((p) => (
              <div style={s.sendCard} key={p.id}>
                <div style={{ display: "flex", gap: 10, marginBottom: 8 }}>
                  <img style={{ width: 80, height: 60, borderRadius: 8, objectFit: "cover" }} src={p.img} alt="" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#1B2838" }}>{p.title}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 4 }}>
                      <span style={{ fontWeight: 800, fontSize: 15 }}>{p.price}EUR/mes</span>
                      <span style={s.zone(ZC[p.zone])}>{p.zone}</span>
                    </div>
                  </div>
                </div>
                <a style={{ fontSize: 11, color: "#3B82F6", wordBreak: "break-all" }} href={p.link} target="_blank" rel="noopener noreferrer">{p.link}</a>
                <div style={s.sendMsg}>{MSG(p)}</div>
                <div style={{ display: "flex", gap: 8 }}>
                  <button style={s.copyBtn(copied === p.id)} onClick={() => cp(MSG(p), p.id)}>
                    {copied === p.id ? "Copiado!" : "Copiar mensaje"}
                  </button>
                  <a href={p.link} target="_blank" rel="noopener noreferrer" style={{...s.copyBtn(false), textDecoration: "none", background: "#3B82F6"}}>Abrir Idealista</a>
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      <div style={s.tabs}>
        {["swipe", "favs", "send"].map((t, i) => (
          <button key={t} style={s.tab(tab === t)} onClick={() => setTab(t)}>
            <span style={{ fontSize: 20, display: "block", marginBottom: 2 }}>{["🏠", "⭐", "📩"][i]}</span>
            {["Explorar", `Favoritos${round === 1 && r1Likes.length ? ` (${r1Likes.length})` : round === 2 && r2Likes.length ? ` (${r2Likes.length})` : ""}`, `Enviar${r2Likes.length ? ` (${r2Likes.length})` : ""}`][i]}
          </button>
        ))}
      </div>
    </div>
  );
}
