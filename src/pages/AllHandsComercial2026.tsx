import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import QRCode from "qrcode";
import {
  ArrowRight, Award, BadgeCheck, Building2, Camera, CheckCircle2, ClipboardCheck, Download, Factory, FileText, Globe2,
  GraduationCap, Handshake, HeartHandshake, Layers, Leaf, Linkedin, Mail, MapPin, Megaphone, MousePointerClick, Newspaper,
  PhoneCall, Play, QrCode, Rocket, Search, Settings2, ShoppingCart, Smartphone, Sprout, Store, Tag, Target, ThumbsUp,
  TrendingUp, TriangleAlert, Users, Video, Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { allHands, fmt, usersForecastGain, usersGrowth } from "@/lib/all-hands-2026";
import mytsLogo from "@/assets/myts-logo.svg";
import mytsMark from "@/assets/myts-mark.svg?raw";
import carrefourLogo from "@/assets/clientes/Carrefour_logo.png";
import cvaleLogo from "@/assets/clientes/C._Vale_logo.png";
import korinLogo from "@/assets/clientes/Korin_logo.png";
import takasagoLogo from "@/assets/clientes/Takasago_Logo.png";
import cpqLogo from "@/assets/clientes/casa_do_pão_de_queijo_logo.png";
import jlLogo from "@/assets/clientes/JL_alimentos_logo.png";
import catupiryLogo from "@/assets/catupiry/catupiry-logo.png";
import zelopackLogo from "@/assets/zelopack/zelopack-logo.png";
import mdsLogo from "@/assets/mds/mds-logo.png";
import avalLogo from "@/assets/logos/aval.png.asset.json";
import korinPack from "@/assets/korin/mockup-qr-embalagem.jpg";
import teamPhoto from "@/assets/allhands/all-hands-time.jpg.asset.json";
import fieldPhoto from "@/assets/allhands/campo-gravacao.jpg.asset.json";

/* All Hands · Comercial 2026 — reunião do time inteiro. Mesmo quadro 1600×900 das demais apresentações. */
const W = 1600;
const H = 900;
const P = 64;
const TOTAL = 14;
const D = allHands;

const usePrintMode = () => {
  const [print, setPrint] = useState(false);
  useLayoutEffect(() => setPrint(new URLSearchParams(window.location.search).has("print")), []);
  return print;
};

const Slide = ({ children, dark = false, decor, n }: { children: React.ReactNode; dark?: boolean; decor?: React.ReactNode; n: number }) => {
  const ref = useRef<HTMLElement>(null);
  const print = usePrintMode();
  const [scale, setScale] = useState(0);
  useLayoutEffect(() => {
    if (print || !ref.current) return;
    const el = ref.current;
    const update = () => setScale(el.clientWidth / W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [print]);
  const s = print ? 1 : scale;
  return (
    <section ref={ref} data-slide={n} className={`${dark ? "bg-primary" : "bg-background"} relative slide-frame`}
      style={print ? { width: W, height: H, overflow: "hidden", breakAfter: "page" } : { width: "min(100%, calc((100vh - 64px) * 16 / 9))", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 16 }}>
      <div className={`${dark ? "bg-primary" : "bg-background"} absolute left-0 top-0 overflow-hidden`} style={{ width: W, height: H, transform: `scale(${s})`, transformOrigin: "top left", visibility: s ? "visible" : "hidden" }}>
        {decor}
        <div className="relative flex h-full w-full flex-col" style={{ padding: P, paddingBottom: 40 }}>
          {children}
          <div className={`mt-auto flex items-center justify-between pt-4 text-[15px] font-semibold ${dark ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
            <img src={mytsLogo} alt="MyTS" className="h-[22px] w-auto" style={dark ? { filter: "brightness(0) invert(1)", opacity: 0.8 } : undefined} />
            <span>All Hands · Dez 2026 · {String(n).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const markSvg = mytsMark.replace(/fill="white"/g, 'fill="currentColor"').replace('width="173" height="179"', 'width="100%" height="100%"');
const Glyph = ({ size, tone = "accent", opacity = 1, className = "" }: { size: number; tone?: "accent" | "gold" | "light"; opacity?: number; className?: string }) => {
  const color = { accent: "hsl(var(--accent))", gold: "hsl(var(--ah-gold))", light: "hsl(var(--primary-foreground))" }[tone];
  return <div aria-hidden className={`pointer-events-none absolute ${className}`} style={{ width: size, height: size * 179 / 173, color, opacity }} dangerouslySetInnerHTML={{ __html: markSvg }} />;
};
const Grid = ({ dark = false }: { dark?: boolean }) => <div aria-hidden className={`absolute inset-0 ${dark ? "opacity-20" : "opacity-40"} grid-pattern`} />;
const LightEcho = ({ side = "right" }: { side?: "right" | "left" }) => (
  <><Grid /><Glyph size={320} opacity={0.05} className={side === "right" ? "-bottom-[70px] -right-[90px]" : "-bottom-[70px] -left-[90px]"} /></>
);
const DarkEcho = ({ pos = "-bottom-48 -right-24", size = 620 }: { pos?: string; size?: number }) => (
  <><Grid dark /><Glyph size={size} tone="light" opacity={0.05} className={pos} /><div aria-hidden className="absolute -left-40 -top-40 size-[520px] rounded-full bg-accent/20 blur-[120px]" /><div aria-hidden className="ah-bg-gold absolute -bottom-52 right-10 size-[380px] rounded-full opacity-[0.12] blur-[120px]" /></>
);

const Header = ({ label, dark = false }: { label: string; dark?: boolean }) => (
  <div className={`flex items-center gap-4 text-[17px] font-bold uppercase ${dark ? "ah-gold" : "text-accent"}`} style={{ letterSpacing: "0.16em" }}>
    <span className={`h-[3px] w-10 rounded-full ${dark ? "ah-bg-gold" : "bg-accent"}`} />{label}
  </div>
);
const Title = ({ children, dark = false, size = 50, max = 1300 }: { children: React.ReactNode; dark?: boolean; size?: number; max?: number }) => (
  <h2 className={`font-display font-bold leading-[1.08] ${dark ? "text-primary-foreground" : "text-foreground"}`} style={{ fontSize: size, marginTop: 18, maxWidth: max }}>{children}</h2>
);
const Takeaway = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <div className={`ah-border-gold flex items-center gap-4 rounded-r-xl border-l-[5px] px-6 py-4 text-[22px] leading-[1.35] ${dark ? "bg-primary-foreground/[0.07] text-primary-foreground" : "bg-secondary text-foreground"}`}>{children}</div>
);
const Fact = ({ icon: Icon, children, dark = false }: { icon: LucideIcon; children: React.ReactNode; dark?: boolean }) => (
  <li className={`flex items-start gap-3 text-[18px] leading-[1.35] ${dark ? "text-primary-foreground/85" : "text-foreground"}`}>
    <Icon size={19} className={`mt-[3px] shrink-0 ${dark ? "ah-gold" : "text-accent"}`} /><span>{children}</span>
  </li>
);
const LogoBox = ({ src, alt, h = 44, w = 150 }: { src: string; alt: string; h?: number; w?: number }) => (
  <span className="inline-flex shrink-0 items-center justify-center rounded-xl border border-border bg-white px-3 py-2" style={{ height: h + 16, minWidth: 84 }}>
    <img src={src} alt={alt} loading="eager" className="object-contain" style={{ maxHeight: h, maxWidth: w }} />
  </span>
);
const Qr = ({ value, size }: { value: string; size: number }) => {
  const { n, cells } = useMemo(() => { const q = QRCode.create(value, { errorCorrectionLevel: "M" }); return { n: q.modules.size, cells: Array.from(q.modules.data) }; }, [value]);
  return (
    <svg viewBox={`-2 -2 ${n + 4} ${n + 4}`} width={size} height={size} shapeRendering="crispEdges" role="img" aria-label={`QR Code para ${value}`}>
      <rect x={-2} y={-2} width={n + 4} height={n + 4} fill="#fff" />
      {cells.map((on, i) => on ? <rect key={i} x={i % n} y={Math.floor(i / n)} width={1} height={1} fill="hsl(var(--primary))" /> : null)}
    </svg>
  );
};

/* 1 — Capa */
const S01 = () => (
  <Slide n={1} dark decor={<><Grid dark /><div aria-hidden className="absolute -left-40 -top-40 size-[560px] rounded-full bg-accent/25 blur-[130px]" /><Glyph size={520} tone="light" opacity={0.05} className="-bottom-40 -left-24" /></>}>
    <div className="flex items-center justify-between">
      <img src={mytsLogo} alt="MyTS" className="h-[44px] w-auto" style={{ filter: "brightness(0) invert(1)" }} />
      <span className="ah-bg-gold inline-flex items-center gap-2 rounded-full px-5 py-2 text-[17px] font-bold text-primary"><Users size={18} />All Hands · Dezembro 2026</span>
    </div>
    <div className="grid flex-1 grid-cols-[1fr_660px] items-center gap-14">
      <div>
        <p className="ah-gold text-[22px] font-semibold uppercase" style={{ letterSpacing: "0.16em" }}>Retrospectiva do time comercial</p>
        <h1 className="mt-5 font-display text-[124px] font-bold leading-[0.98] text-primary-foreground">Comercial <span className="ah-gold">2026</span></h1>
        <p className="mt-7 max-w-[720px] font-display text-[40px] font-semibold leading-[1.2] text-primary-foreground/90">Como a gente evoluiu este ano.</p>
        <div className="mt-12 flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-primary-foreground/10 font-display text-[22px] font-bold text-primary-foreground">TS</span>
          <div><p className="text-[22px] font-bold text-primary-foreground">Túlio Santos</p><p className="text-[18px] text-primary-foreground/65">Supervisor Comercial</p></div>
        </div>
      </div>
      <div className="relative">
        <div className="ah-bg-gold absolute -right-4 -top-4 h-full w-full rounded-[32px] opacity-90" aria-hidden />
        <img src={teamPhoto.url} alt="Time reunido em um encontro geral" loading="eager" className="relative h-[470px] w-full rounded-[28px] object-cover shadow-elegant" />
        <div className="absolute -bottom-8 -left-10 flex items-center gap-4 rounded-2xl bg-card px-6 py-4 shadow-elegant">
          <span className="grid size-12 place-items-center rounded-xl bg-accent/10 text-accent"><Users size={26} /></span>
          <div><strong className="block font-display text-[34px] leading-none text-foreground">{fmt(D.users.jun26)}</strong><span className="text-[16px] text-muted-foreground">usuários na plataforma</span></div>
        </div>
        <div className="absolute -right-8 top-10 flex items-center gap-3 rounded-2xl bg-card px-5 py-3 shadow-elegant">
          <span className="ah-bg-gold grid size-11 place-items-center rounded-xl text-primary"><Newspaper size={22} /></span>
          <div><strong className="block font-display text-[28px] leading-none text-foreground">{D.press.articles}</strong><span className="text-[15px] text-muted-foreground">matérias na imprensa</span></div>
        </div>
      </div>
    </div>
  </Slide>
);

/* 2 — Quem a MyTS conecta */
const brands: { name: string; logo?: string; h?: number }[] = [
  { name: "Carrefour", logo: carrefourLogo, h: 92 }, { name: "Sam's Club" }, { name: "C.Vale", logo: cvaleLogo, h: 84 }, { name: "Catupiry", logo: catupiryLogo, h: 96 },
  { name: "Takasago", logo: takasagoLogo, h: 56 }, { name: "Casa do Pão de Queijo", logo: cpqLogo, h: 100 }, { name: "Korin", logo: korinLogo, h: 84 }, { name: "AVAL", logo: avalLogo.url, h: 88 },
  { name: "Zelopack", logo: zelopackLogo, h: 44 }, { name: "MDS", logo: mdsLogo, h: 92 }, { name: "JL Alimentos", logo: jlLogo, h: 92 },
];
const S02 = () => (
  <Slide n={2} dark decor={<DarkEcho />}>
    <Header dark label="Quem a MyTS conecta" />
    <Title dark size={54}>Essas marcas passam pela <span className="ah-gold">nossa plataforma.</span></Title>
    <div className="mt-9 grid flex-1 grid-cols-4 grid-rows-3 gap-5 pb-4">
      {brands.map((b) => (
        <div key={b.name} className="flex items-center justify-center rounded-2xl bg-white px-6 shadow-elegant">
          {b.logo ? <img src={b.logo} alt={b.name} loading="eager" className="object-contain" style={{ maxHeight: b.h, maxWidth: 240 }} />
            : <span className="flex items-center gap-3 font-display text-[34px] font-bold text-primary"><Store size={32} className="text-accent" />{b.name}</span>}
        </div>
      ))}
      <div className="ah-bg-gold flex flex-col items-center justify-center rounded-2xl text-primary shadow-elegant">
        <strong className="font-display text-[74px] font-bold leading-none">{fmt(D.users.jun26)}</strong>
        <span className="mt-2 text-[20px] font-bold">usuários na plataforma</span>
      </div>
    </div>
  </Slide>
);

/* 3 — A base cresceu */
const S03 = () => {
  const max = 430;
  const bars = [
    { v: D.users.dec25, l: "dez/25", tone: "bg-primary", label: fmt(D.users.dec25) },
    { v: D.users.jun26, l: "jun/26", tone: "bg-accent", label: fmt(D.users.jun26) },
    { v: D.users.forecast, l: "previsão", tone: "ah-bg-gold", label: `~${fmt(D.users.forecast)}` },
  ];
  return (
    <Slide n={3} decor={<LightEcho />}>
      <Header label="A base cresceu" />
      <Title size={54}>E vai crescer mais com <span className="text-accent">quem já está entrando.</span></Title>
      <div className="mt-8 grid flex-1 grid-cols-[1fr_440px] gap-10 pb-3">
        <div className="relative flex items-end justify-around rounded-2xl border border-border bg-card px-14 pb-8 pt-8 shadow-card">
          <div aria-hidden className="absolute inset-x-10 bottom-[84px] top-10 flex flex-col justify-between">{[0, 1, 2, 3].map((i) => <i key={i} className="block h-px w-full bg-border" />)}</div>
          {bars.map((b, i) => (
            <div key={b.l} className="relative flex w-[200px] flex-col items-center">
              <strong className="font-display text-[52px] font-bold leading-none text-foreground">{b.label}</strong>
              <div className={`${b.tone} mt-4 w-full rounded-t-2xl ${i === 2 ? "outline-dashed outline-[3px] outline-offset-4 outline-primary/30" : ""}`} style={{ height: (b.v / D.users.forecast) * max }} />
              <span className="mt-4 text-[22px] font-bold text-muted-foreground">{b.l}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-center gap-5">
          {([[TrendingUp, `+${usersGrowth}`, "usuários de dez/25 a jun/26", "bg-accent/10 text-accent"], [Rocket, `+${usersForecastGain}`, "usuários previstos com as novas contas", "ah-bg-gold text-primary"], [Building2, `+${D.users.incomingAccounts}`, "contas para entrar", "bg-primary text-primary-foreground"]] as const).map(([Icon, v, l, tone]) => (
            <div key={l} className="flex items-center gap-5 rounded-2xl border border-border bg-card p-6 shadow-card">
              <span className={`grid size-16 shrink-0 place-items-center rounded-2xl ${tone}`}><Icon size={32} /></span>
              <div><strong className="block font-display text-[50px] font-bold leading-none text-foreground">{v}</strong><span className="mt-1 block text-[19px] leading-[1.3] text-muted-foreground">{l}</span></div>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
};

/* 4 — Raio-X dos clientes */
const clients: { name: string; logo: string; h: number; sub: string; facts: [LucideIcon, string][] }[] = [
  { name: "C.Vale", logo: cvaleLogo, h: 48, sub: "Cooperativa · Palotina/PR · desde 1963", facts: [[TrendingUp, "R$ 25,2 bi de faturamento em 2025"], [Users, "11.825 funcionários e 23.294 associados"], [Globe2, "Exporta para mais de 70 países"]] },
  { name: "Catupiry", logo: catupiryLogo, h: 56, sub: "Laticínios · Lambari/MG · desde 1911", facts: [[Factory, "4 fábricas em SP, MG e GO"], [Tag, "72 produtos e faturamento bilionário"], [Globe2, "Exporta para EUA, Canadá e Japão"]] },
  { name: "Takasago", logo: takasagoLogo, h: 34, sub: "Aromas e fragrâncias · Tóquio · desde 1920", facts: [[Users, "Cerca de 4.400 funcionários em 27 países"], [Factory, "Fábrica em Vinhedo/SP desde 2011"], [MapPin, "Atende a América Latina a partir daqui"]] },
  { name: "Casa do Pão de Queijo", logo: cpqLogo, h: 56, sub: "Food service · quase 60 anos de marca", facts: [[Building2, "Parte do Grupo Trigo, dono também de Spoleto e China in Box"], [Store, "Grupo com ~700 restaurantes em 26 estados"], [TrendingUp, "R$ 2,43 bi em 2025 (grupo, com franquias)"]] },
  { name: "Zelopack", logo: zelopackLogo, h: 28, sub: "Indústria de bebidas · Taquaritinga/SP · desde 2018", facts: [[Leaf, "Sucos concentrados e prontos, isotônicos e outras bebidas"], [Factory, "Também envasa sob contrato para outras marcas"], [BadgeCheck, "Na MyTS: +60 usuários previstos"]] },
];
const ClientCard = ({ c }: { c: (typeof clients)[number] }) => (
  <article className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
    <div className="flex items-center justify-between gap-4">
      <div><h3 className="font-display text-[28px] font-bold leading-[1.1] text-foreground">{c.name}</h3><p className="mt-1 text-[16px] font-bold text-accent">{c.sub}</p></div>
      <LogoBox src={c.logo} alt={c.name} h={c.h} />
    </div>
    <ul className="mt-4 space-y-2.5 border-t border-border pt-4">{c.facts.map(([Icon, t]) => <Fact key={t} icon={Icon}>{t}</Fact>)}</ul>
  </article>
);
const S04 = () => (
  <Slide n={4} decor={<LightEcho side="left" />}>
    <Header label="Raio-X dos clientes" />
    <Title size={52}>Para quem a gente vende.</Title>
    <div className="mt-7 flex flex-1 flex-col gap-5 pb-2">
      <div className="grid grid-cols-3 gap-5">{clients.slice(0, 3).map((c) => <ClientCard key={c.name} c={c} />)}</div>
      <div className="grid grid-cols-2 gap-5">{clients.slice(3).map((c) => <ClientCard key={c.name} c={c} />)}</div>
    </div>
  </Slide>
);

/* 5 — Estudo de caso Korin */
const S05 = () => (
  <Slide n={5} dark decor={<DarkEcho pos="-bottom-56 -left-28" />}>
    <div className="flex items-center justify-between"><Header dark label="Estudo de caso · Korin" /><LogoBox src={korinLogo} alt="Korin" h={40} /></div>
    <Title dark size={54}>Do campo até a embalagem, <span className="ah-gold">com um QR Code.</span></Title>
    <div className="mt-7 grid flex-1 grid-cols-[1fr_330px_330px] gap-8 pb-2">
      <div className="flex flex-col gap-4">
        <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.06] p-5">
          <h3 className="ah-gold flex items-center gap-2 text-[16px] font-bold uppercase" style={{ letterSpacing: "0.12em" }}><Sprout size={19} />O que é</h3>
          <p className="mt-2 text-[19px] leading-[1.4] text-primary-foreground/90">A Korin é pioneira no frango sem antibióticos. Com a MyTS, cada produtor ganhou uma página: <b className="text-primary-foreground">quem é, onde produz e como produz.</b> O consumidor chega lá escaneando a embalagem.</p>
        </div>
        <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.06] p-5">
          <h3 className="ah-gold flex items-center gap-2 text-[16px] font-bold uppercase" style={{ letterSpacing: "0.12em" }}><ThumbsUp size={19} />Por que é um projeto legal</h3>
          <ul className="mt-2 space-y-1.5"><Fact dark icon={Camera}>Autoavaliação, visita, fotos e vídeo com cada produtor</Fact><Fact dark icon={ShoppingCart}>A MyTS sai da sala da qualidade e chega ao consumidor final</Fact></ul>
        </div>
        <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.06] p-5">
          <h3 className="ah-gold flex items-center gap-2 text-[16px] font-bold uppercase" style={{ letterSpacing: "0.12em" }}><Handshake size={19} />O que muda no comercial</h3>
          <ul className="mt-2 space-y-1.5"><Fact dark icon={Leaf}>Abre conversa com sustentabilidade, ESG e posicionamento, não só qualidade</Fact><Fact dark icon={QrCode}>Prova na mesa: em reunião, é só mostrar o QR Code</Fact><Fact dark icon={Megaphone}>O lançamento gerou {D.korin.launchArticles} matérias e cerca de {D.korin.launchReach} de alcance</Fact></ul>
        </div>
      </div>
      <div className="relative overflow-hidden rounded-[28px] shadow-elegant">
        <img src={korinPack} alt="Embalagem com QR Code de rastreabilidade" loading="eager" className="h-full w-full object-cover" />
        <span className="absolute bottom-4 left-4 right-4 rounded-xl bg-primary/85 px-4 py-2 text-center text-[15px] font-semibold text-primary-foreground">Imagem ilustrativa</span>
      </div>
      <div className="flex flex-col items-center justify-center rounded-[28px] bg-card p-6 text-center shadow-elegant">
        <Qr value={D.korin.url} size={250} />
        <p className="mt-3 font-display text-[26px] font-bold leading-[1.15] text-foreground">Aponte a câmera agora</p>
        <p className="mt-1 text-[17px] text-muted-foreground">myt-s.com/korin</p>
        <span className="ah-bg-gold mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[16px] font-bold text-primary"><Smartphone size={18} />Página dos produtores</span>
      </div>
    </div>
  </Slide>
);

/* 6 — Korin em números */
const Ring = ({ pct }: { pct: number }) => {
  const r = 78, c = 2 * Math.PI * r;
  return (
    <svg width={200} height={200} viewBox="0 0 200 200" aria-hidden>
      <circle cx={100} cy={100} r={r} fill="none" stroke="hsl(var(--primary-foreground) / 0.14)" strokeWidth={22} />
      <circle cx={100} cy={100} r={r} fill="none" stroke="hsl(var(--ah-gold))" strokeWidth={22} strokeLinecap="round" strokeDasharray={`${(pct / 100) * c} ${c}`} transform="rotate(-90 100 100)" />
      <text x={100} y={112} textAnchor="middle" fontSize={44} fontWeight={700} fill="hsl(var(--primary-foreground))" fontFamily="Rubik, sans-serif">{pct}%</text>
    </svg>
  );
};
const S06 = () => {
  const k = D.korin;
  const flows: [string, number][] = [["Visitas vindas do site da Korin", k.fromKorinSite], ["Visitas de quem voltou", k.returning], ["Visitas vindas do site da MyTS", k.fromMytsSite]];
  return (
    <Slide n={6} dark decor={<DarkEcho />}>
      <div className="flex items-center justify-between"><Header dark label="Korin em números" /><LogoBox src={korinLogo} alt="Korin" h={40} /></div>
      <Title dark size={54}>Quem abre as páginas da Korin.</Title>
      <div className="mt-7 grid grid-cols-3 gap-5">
        {([[Sprout, k.producers, "produtores rurais no ar"], [Users, k.fieldPeople, "pessoas no campo"], [Globe2, fmt(k.visitors), "visitantes únicos em 2026"]] as const).map(([Icon, v, l]) => (
          <div key={l} className="flex items-center gap-5 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.07] px-6 py-5">
            <span className="ah-bg-gold grid size-14 shrink-0 place-items-center rounded-xl text-primary"><Icon size={28} /></span>
            <div><strong className="ah-gold block font-display text-[60px] font-bold leading-none">{v}</strong><span className="mt-1 block text-[19px] text-primary-foreground/80">{l}</span></div>
          </div>
        ))}
      </div>
      <div className="mt-5 grid flex-1 grid-cols-[1fr_300px_300px] gap-5">
        <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.07] p-6">
          <p className="text-[15px] font-bold uppercase text-primary-foreground/60" style={{ letterSpacing: "0.14em" }}>De onde vêm e o que fazem</p>
          <div className="mt-4 space-y-4">
            {flows.map(([l, v]) => (
              <div key={l} className="grid grid-cols-[70px_1fr] items-center gap-4">
                <strong className="font-display text-[34px] font-bold leading-none text-primary-foreground">{v}</strong>
                <div><span className="text-[17px] text-primary-foreground/80">{l}</span><div className="mt-1.5 h-3 rounded-full bg-primary-foreground/10"><i className="block h-full rounded-full bg-accent-glow" style={{ width: `${(v / k.fromKorinSite) * 100}%` }} /></div></div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.07] p-5 text-center">
          <Ring pct={k.mobileShare} />
          <p className="mt-2 flex items-center gap-2 text-[20px] font-bold text-primary-foreground"><Smartphone size={21} className="ah-gold" />pelo celular</p>
        </div>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.07] p-5 text-center">
          <span className="grid size-16 place-items-center rounded-2xl bg-accent text-accent-foreground"><FileText size={32} /></span>
          <strong className="mt-4 font-display text-[72px] font-bold leading-none text-primary-foreground">{k.forms}</strong>
          <p className="mt-2 text-[20px] font-bold text-primary-foreground/85">formulários enviados</p>
        </div>
      </div>
      <div className="mb-2 mt-5"><Takeaway dark><Rocket size={26} className="ah-gold shrink-0" /><span>Próxima etapa: <b>{k.nextProducers} novos produtores de frango.</b> Autoavaliação, gravação e fotos feitas desde o começo do ano. Falta alinhar a data do lançamento.</span></Takeaway></div>
    </Slide>
  );
};

/* 7 — Serviços */
const Big = ({ v, l, dark = false }: { v: React.ReactNode; l: string; dark?: boolean }) => (
  <div className={`flex-1 rounded-xl px-4 py-4 ${dark ? "bg-primary-foreground/10" : "bg-secondary"}`}>
    <strong className={`block font-display text-[62px] font-bold leading-none ${dark ? "ah-gold" : "text-accent"}`}>{v}</strong>
    <span className={`mt-1.5 block text-[18px] leading-[1.25] ${dark ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{l}</span>
  </div>
);
const S07 = () => {
  const s = D.services;
  return (
    <Slide n={7} decor={<LightEcho />}>
      <Header label="Serviços: a parte do SaaS que é gente" />
      <Title size={50} max={1400}>O cliente não compra só o acesso. <span className="text-accent">Compra o trabalho feito.</span></Title>
      <div className="mt-7 grid flex-1 grid-cols-3 gap-5">
        <article className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between"><h3 className="font-display text-[32px] font-bold text-foreground">AVAL</h3><LogoBox src={avalLogo.url} alt="AVAL" h={46} /></div>
          <p className="mt-2 text-[20px] font-bold leading-[1.25] text-accent">Avaliação online dos produtores caipiras</p>
          <p className="mt-4 flex items-start gap-3 text-[21px] leading-[1.4] text-foreground"><MapPin size={21} className="mt-1 shrink-0 text-accent" />Produtor de qualquer lugar do país é avaliado sem esperar visita</p>
          <div className="mt-auto flex gap-3 pt-4"><Big v={s.aval.members} l="associados avaliados" /><Big v={s.aval.selfAssessments} l="autoavaliações em 2026" /></div>
        </article>
        <article className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
          <div className="flex items-center justify-between"><h3 className="font-display text-[32px] font-bold text-foreground">C.Vale</h3><LogoBox src={cvaleLogo} alt="C.Vale" h={46} /></div>
          <p className="mt-2 text-[20px] font-bold leading-[1.25] text-accent">Auditoria com auditor parceiro e local</p>
          <ul className="mt-3 space-y-2"><Fact icon={CheckCircle2}>Mais rápido, mais perto e com mais agenda</Fact><Fact icon={HeartHandshake}>A empresa paga menos e o auditor ganha mais que no modelo das certificadoras</Fact></ul>
          <div className="mt-auto flex gap-3 pt-4"><Big v={s.cvale.managed} l="geridos" /><Big v={s.cvale.audited} l="auditados" /><Big v={s.cvale.selfAssessed} l="autoavaliados" /></div>
        </article>
        <article className="relative flex flex-col overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground shadow-elegant">
          <Glyph size={220} tone="light" opacity={0.06} className="-right-12 -top-10" />
          <div className="flex items-center justify-between"><h3 className="font-display text-[30px] font-bold leading-[1.1]">Jornada da Autonomia</h3><LogoBox src={carrefourLogo} alt="Carrefour" h={46} /></div>
          <p className="ah-gold mt-2 text-[20px] font-bold">Com o Carrefour Brasil</p>
          <ul className="mt-3 space-y-2"><Fact dark icon={ArrowRight}>Depois: outras categorias, tiers e bandeiras como o Sam's Club</Fact></ul>
          <div className="mt-3 flex flex-wrap gap-2">{["Autoavaliação", "Plano de ação", "Trilhas de capacitação"].map((t) => <span key={t} className="rounded-full border border-primary-foreground/25 bg-primary-foreground/10 px-3 py-1.5 text-[16px] font-semibold">{t}</span>)}</div>
          <div className="mt-auto flex gap-3 pt-4"><Big dark v={s.jornada.tier1Suppliers} l="fornecedores tier 1 de FLV na 1ª etapa" /></div>
        </article>
      </div>
      <div className="mb-2 mt-5"><Takeaway><Layers size={26} className="shrink-0 text-accent" /><span><b>Plataforma mais trabalho feito:</b> é isso que aumenta o tamanho de cada contrato.</span></Takeaway></div>
    </Slide>
  );
};

/* 8 — Raio-X dos projetos */
const projects: { name: string; logo: string; sub: string; facts: [LucideIcon, string][]; myts?: string; dark?: boolean }[] = [
  { name: "C.Vale", logo: cvaleLogo, sub: "Uma das maiores cooperativas do Brasil", facts: [[TrendingUp, "R$ 25,2 bi faturados em 2025"], [Users, "23.294 associados e 11.825 funcionários"], [Sprout, "Recebeu 6,5 milhões de toneladas em 2025"], [Globe2, "Exporta para mais de 70 países"]] },
  { name: "AVAL", logo: avalLogo.url, sub: "Associação Brasileira da Avicultura Alternativa", facts: [[MapPin, "Fundada em 2001, sede em Ipeúna/SP"], [Leaf, "Reúne produtores de aves e ovos caipiras: ave solta, ração natural e bem-estar"], [Award, "Selo AVAL orienta o consumidor contra o \"caipira fake\""]], myts: "13 associados e 90 autoavaliações" },
  { name: "Carrefour Brasil", logo: carrefourLogo, sub: "Jornada da Autonomia", dark: true, facts: [[TrendingUp, "Maior varejista do país: R$ 123,6 bi em 2025"], [Store, "Mais de 720 lojas em todos os estados"], [Users, "Mais de 130 mil colaboradores"], [ShoppingCart, "Atacadão, Sam's Club e Carrefour"]], myts: "130 fornecedores tier 1 na 1ª etapa" },
];
const S08 = () => (
  <Slide n={8} decor={<LightEcho side="left" />}>
    <Header label="Raio-X dos projetos" />
    <Title size={52}>Quem está do outro lado de cada projeto.</Title>
    <div className="mt-7 grid flex-1 grid-cols-3 gap-5">
      {projects.map((p) => (
        <article key={p.name} className={`relative flex flex-col overflow-hidden rounded-2xl p-6 ${p.dark ? "bg-primary text-primary-foreground shadow-elegant" : "border border-border bg-card shadow-card"}`}>
          <div className="flex items-start justify-between gap-4">
            <div><h3 className={`font-display text-[32px] font-bold leading-[1.1] ${p.dark ? "" : "text-foreground"}`}>{p.name}</h3><p className={`mt-1.5 text-[18px] font-bold leading-[1.25] ${p.dark ? "ah-gold" : "text-accent"}`}>{p.sub}</p></div>
            <LogoBox src={p.logo} alt={p.name} h={52} w={120} />
          </div>
          <ul className={`mt-4 space-y-3 border-t pt-4 ${p.dark ? "border-primary-foreground/15" : "border-border"}`}>{p.facts.map(([Icon, t]) => <Fact key={t} dark={p.dark} icon={Icon}>{t}</Fact>)}</ul>
          {p.myts && <p className={`mt-auto flex items-center gap-3 rounded-xl px-4 py-3 text-[18px] font-bold ${p.dark ? "ah-bg-gold text-primary" : "bg-accent/10 text-accent"}`}><BadgeCheck size={21} className="shrink-0" /><span>Na MyTS: {p.myts}</span></p>}
        </article>
      ))}
    </div>
    <div className="mb-2 mt-5"><Takeaway><Target size={26} className="shrink-0 text-accent" /><span><b>Projetos assim viram vitrine:</b> cada um abre a porta para o próximo cliente.</span></Takeaway></div>
  </Slide>
);

/* 9 — Jornada da Autonomia · conteúdo */
const themes = ["Aquisição de fornecedores", "BPF", "Emergências químicas", "Embalagens de defensivos agrícolas", "Cuidados com o meio ambiente", "Uso responsável da água", "Conservação do solo", "Código florestal", "Armazenamento adequado", "Gestão de resíduos", "Introdução Dematte", "Rastreabilidade", "Código de Conduta e Ética", "Comunicação e treinamento de colaboradores", "Trabalho forçado", "Canal de denúncias", "Combate à discriminação"];
const S09 = () => (
  <Slide n={9} decor={<LightEcho />}>
    <Header label="Jornada da Autonomia · conteúdo" />
    <Title size={54}>Este ano a gente foi a <span className="text-accent">campo gravar.</span></Title>
    <div className="mt-7 grid flex-1 grid-cols-[600px_1fr] gap-10 pb-2">
      <div className="relative overflow-hidden rounded-[28px] shadow-elegant">
        <img src={fieldPhoto.url} alt="Equipe gravando um produtor rural no campo" loading="eager" className="h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/10 to-transparent" />
        <span className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-destructive px-4 py-1.5 text-[15px] font-bold uppercase text-destructive-foreground" style={{ letterSpacing: "0.1em" }}><i className="size-2.5 rounded-full bg-destructive-foreground" />Rec</span>
        <span className="absolute left-1/2 top-1/2 grid size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-card/95 text-primary shadow-elegant"><Play size={42} className="ml-1.5" fill="currentColor" /></span>
        <div className="absolute inset-x-6 bottom-6 flex items-end justify-between text-primary-foreground">
          <div><strong className="ah-gold block font-display text-[84px] font-bold leading-none">{D.content.themes}</strong><span className="text-[22px] font-bold">temas para os fornecedores</span></div>
          <span className="flex items-center gap-2 text-[15px] text-primary-foreground/75"><Video size={18} />Imagem ilustrativa</span>
        </div>
      </div>
      <div className="flex flex-col">
        <p className="text-[15px] font-bold uppercase text-muted-foreground" style={{ letterSpacing: "0.14em" }}>Quem abriu as portas para a gente</p>
        <div className="mt-3 flex flex-wrap gap-2.5">
          {["Natura", "Embrapa", "Lucatto", "Korin"].map((t) => <span key={t} className="rounded-full bg-primary px-5 py-2 text-[20px] font-bold text-primary-foreground">{t}</span>)}
          <span className="rounded-full border border-primary/25 bg-secondary px-5 py-2 text-[20px] font-semibold text-foreground">e outras empresas e palestrantes</span>
        </div>
        <p className="mt-7 text-[15px] font-bold uppercase text-muted-foreground" style={{ letterSpacing: "0.14em" }}>{D.content.themes} temas para os fornecedores</p>
        <div className="mt-3 flex flex-wrap gap-x-2.5 gap-y-3">
          {themes.map((t, i) => (
            <span key={t} className="flex items-center gap-2.5 rounded-xl border border-border bg-card py-2 pl-2 pr-4 text-[19px] font-semibold text-foreground shadow-card">
              <b className={`grid size-8 place-items-center rounded-lg text-[14px] ${i % 3 === 0 ? "bg-accent text-accent-foreground" : i % 3 === 1 ? "ah-bg-gold text-primary" : "bg-primary text-primary-foreground"}`}>{String(i + 1).padStart(2, "0")}</b>{t}
            </span>
          ))}
        </div>
      </div>
    </div>
  </Slide>
);

/* 10 — Imprensa */
const clippings = [
  ["Valor Econômico", "mai/26", "Carrefour quer atrair produtor à rastreabilidade"],
  ["O Globo · coluna Míriam Leitão", "mai/26", "Barreira da UE, cota da China e flexibilização ambiental desafiam exportação de carnes brasileiras"],
  ["CNN Brasil", "mar/26", "Acordo Mercosul-UE expõe fragilidade do custo Brasil"],
  ["Broadcast Estadão / UOL", "mai/26", "Integração de dados e reforço documental podem acelerar adequação à UE"],
  ["Super Hiper", "out/26", "Carrefour Brasil amplia programa de autonomia para fornecedores do Sam's Club"],
  ["Economia SP", "out/26", "Plataforma de fornecedores prepara entrada nos EUA em 2027"],
];
const S10 = () => (
  <Slide n={10} decor={<LightEcho side="left" />}>
    <Header label="Imprensa 2026" />
    <Title size={54}>A MyTS virou <span className="text-accent">fonte.</span></Title>
    <div className="mt-6 grid grid-cols-3 gap-4">
      {clippings.map(([o, d, h], i) => (
        <article key={h} className="relative flex h-[186px] flex-col rounded-xl border border-border bg-card p-6 shadow-card" style={{ transform: `rotate(${[-0.6, 0.4, -0.3, 0.5, -0.4, 0.6][i]}deg)` }}>
          <i aria-hidden className="ah-bg-gold absolute inset-y-4 left-0 w-1.5 rounded-r-full" />
          <div className="flex items-center justify-between gap-3 text-[14px] font-bold uppercase text-accent" style={{ letterSpacing: "0.08em" }}><span className="flex items-center gap-2"><Newspaper size={16} />{o}</span><span className="shrink-0 text-muted-foreground">{d}</span></div>
          <h3 className="mt-3 font-display text-[24px] font-bold leading-[1.22] text-foreground">{h}</h3>
        </article>
      ))}
    </div>
    <p className="mt-5 text-[18px] leading-[1.45] text-muted-foreground"><b className="text-foreground">Também saímos em:</b> Canal Rural, Agrolink, BeefPoint, Le Monde Diplomatique, Revista Fórum, TI Inside, SuperVarejo, SA Mais Varejo, GiroNews, Foodbiz, AgFeed, Diário do Comércio, Revista Paraná, Portal do Agronegócio e dezenas de portais regionais.</p>
    <div className="mb-2 mt-auto grid grid-cols-4 overflow-hidden rounded-2xl bg-primary shadow-elegant">
      {([[D.press.articles, "matérias"], [D.press.outlets, "veículos"], [D.press.reach, "de alcance estimado"], [D.press.mediaValue, "em espaço de mídia, se fosse pago"]] as const).map(([v, l], i) => (
        <div key={l} className={`px-7 py-5 ${i ? "border-l border-primary-foreground/15" : ""}`}>
          <strong className="ah-gold block font-display text-[54px] font-bold leading-none">{v}</strong>
          <span className="mt-1.5 block text-[18px] text-primary-foreground/80">{l}</span>
        </div>
      ))}
    </div>
  </Slide>
);

/* 11 — Canais próprios */
const Channel = ({ icon: Icon, name, value, children, mock }: { icon: LucideIcon; name: string; value: string; children: React.ReactNode; mock: React.ReactNode }) => (
  <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card">
    <div className="h-[210px] border-b border-border bg-secondary p-5">{mock}</div>
    <div className="flex flex-1 flex-col p-6">
      <p className="flex items-center gap-2 text-[16px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}><Icon size={19} />{name}{D.channels.estimated && <span className="ml-auto rounded-full bg-[#FDF4E2] px-3 py-1 text-[13px] normal-case text-[#774E23]" style={{ letterSpacing: 0 }}>Estimativa · a confirmar</span>}</p>
      <strong className="mt-3 font-display text-[96px] font-bold leading-none text-foreground">{value}</strong>
      <p className="mt-4 text-[23px] leading-[1.35] text-muted-foreground">{children}</p>
    </div>
  </article>
);
const S11 = () => {
  const c = D.channels;
  return (
    <Slide n={11} decor={<LightEcho />}>
      <Header label="Canais próprios" />
      <Title size={52} max={1400}>Antes de vender, a gente precisa <span className="text-accent">ser lembrado.</span></Title>
      <div className="mt-6 grid flex-1 grid-cols-3 gap-5">
        <Channel icon={Linkedin} name="LinkedIn" value={fmt(c.linkedinImpressions)} mock={
          <div className="h-full rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-lg bg-primary"><img src={mytsLogo} alt="" className="w-7" style={{ filter: "brightness(0) invert(1)" }} /></span><div><b className="block text-[16px] leading-tight text-foreground">MyTS</b><span className="text-[13px] text-muted-foreground">{fmt(c.linkedinFollowers)} seguidores</span></div></div>
            <i className="mt-3 block h-2.5 w-full rounded-full bg-secondary" /><i className="mt-2 block h-2.5 w-4/5 rounded-full bg-secondary" />
            <div className="mt-3 flex gap-4 text-[13px] font-semibold text-muted-foreground"><span className="flex items-center gap-1"><ThumbsUp size={14} />Gostei</span><span>Comentar</span><span>Compartilhar</span></div>
          </div>
        }>impressões no ano e <b className="text-foreground">{fmt(c.linkedinFollowers)} seguidores</b> na página</Channel>
        <Channel icon={MousePointerClick} name="Google Ads" value={fmt(c.adsClicks)} mock={
          <div className="h-full rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-[14px] text-muted-foreground"><Search size={15} />gestão de fornecedores</div>
            <p className="mt-3 text-[12px] font-bold text-foreground">Patrocinado · myt-s.com</p>
            <p className="text-[18px] font-bold leading-tight text-accent">MyTS · Gestão de Fornecedores</p>
            <i className="mt-2 block h-2 w-full rounded-full bg-secondary" /><i className="mt-1.5 block h-2 w-3/5 rounded-full bg-secondary" />
          </div>
        }>cliques nas 3 principais campanhas, com <b className="text-foreground">CTR de até {c.adsCtr}</b></Channel>
        <Channel icon={Mail} name="E-mail" value={`+${fmt(c.emails)}`} mock={
          <div className="h-full space-y-2 rounded-xl border border-border bg-card p-4">
            {[["Campanha", "bg-accent"], ["Automático", "ah-bg-gold"], ["Campanha", "bg-accent"]].map(([t, tone], i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg bg-secondary px-3 py-2"><Mail size={16} className="text-muted-foreground" /><i className="h-2 flex-1 rounded-full bg-border" /><span className={`${tone} rounded-full px-2.5 py-0.5 text-[12px] font-bold ${tone === "ah-bg-gold" ? "text-primary" : "text-accent-foreground"}`}>{t}</span></div>
            ))}
          </div>
        }>envios só nas campanhas registradas no RD em 2026, além de <b className="text-foreground">mais de {c.autoEmails} e-mails automáticos</b></Channel>
      </div>
      <div className="mb-2 mt-5"><Takeaway><PhoneCall size={26} className="shrink-0 text-accent" /><span>Quando o SDR liga, a pessoa do outro lado <b>já ouviu falar da MyTS.</b> Isso encurta caminho.</span></Takeaway></div>
    </Slide>
  );
};

/* 12 — Como o comercial funciona hoje */
const roles: [LucideIcon, string, string, string][] = [
  [PhoneCall, "1 · SDR", "Abre a porta", "Campanhas, listas e segmentação. Faz o primeiro contato e marca a reunião."],
  [Handshake, "2 · Closer", "Conduz e fecha", "Acompanha cada negociação, evolui a proposta e fecha o contrato."],
  [HeartHandshake, "3 · CS", "Cuida do cliente", "Implanta, acompanha o uso e garante que o cliente fique e cresça."],
];
const S12 = () => (
  <Slide n={12} decor={<LightEcho side="left" />}>
    <Header label="Como o comercial funciona hoje" />
    <Title size={52} max={1400}>Um time de SaaS, com <span className="text-accent">cada um no seu papel.</span></Title>
    <div className="mt-7 grid grid-cols-[1fr_56px_1fr_56px_1fr] items-stretch">
      {roles.map(([Icon, step, t, d], i) => (
        <div key={step} className="contents">
          <article className="relative rounded-2xl border border-border bg-card p-6 shadow-card">
            <i aria-hidden className={`absolute inset-x-0 top-0 h-2 rounded-t-2xl ${["bg-accent", "ah-bg-gold", "bg-primary"][i]}`} />
            <div className="flex items-center gap-4"><span className={`grid size-16 place-items-center rounded-2xl ${["bg-accent text-accent-foreground", "ah-bg-gold text-primary", "bg-primary text-primary-foreground"][i]}`}><Icon size={32} /></span><p className="text-[17px] font-bold uppercase text-muted-foreground" style={{ letterSpacing: "0.14em" }}>{step}</p></div>
            <h3 className="mt-4 font-display text-[38px] font-bold leading-[1.1] text-foreground">{t}</h3>
            <p className="mt-2 text-[20px] leading-[1.4] text-muted-foreground">{d}</p>
          </article>
          {i < 2 && <span className="grid place-items-center text-accent"><ArrowRight size={40} strokeWidth={2.5} /></span>}
        </div>
      ))}
    </div>
    <div className="mb-2 mt-5 grid flex-1 grid-cols-2 gap-5">
      <article className="flex gap-6 rounded-2xl bg-primary p-6 text-primary-foreground shadow-elegant">
        <div className="w-[280px] shrink-0"><h3 className="ah-gold flex items-center gap-3 font-display text-[30px] font-bold"><Workflow size={28} />CRM refeito</h3><p className="mt-2 text-[19px] leading-[1.4] text-primary-foreground/85">Funis novos, automações e integrações. Mais inteligente e organizado.</p></div>
        <div className="grid flex-1 grid-cols-3 gap-2.5">
          {[["Contato", 3], ["Reunião", 2], ["Proposta", 2]].map(([t, q], c) => (
            <div key={t} className="rounded-xl bg-primary-foreground/[0.08] p-2.5">
              <p className="text-[14px] font-bold text-primary-foreground/80">{t}</p>
              {Array.from({ length: q as number }).map((_, j) => <div key={j} className="mt-2 rounded-lg bg-card p-2"><i className={`block h-1.5 w-3/5 rounded-full ${["bg-accent", "ah-bg-gold", "bg-success"][c]}`} /><i className="mt-1.5 block h-1.5 w-full rounded-full bg-border" /></div>)}
            </div>
          ))}
        </div>
      </article>
      <article className="flex gap-6 rounded-2xl bg-primary p-6 text-primary-foreground shadow-elegant">
        <div className="w-[280px] shrink-0"><h3 className="ah-gold flex items-center gap-3 font-display text-[30px] font-bold"><GraduationCap size={28} />Time treinado</h3><p className="mt-2 text-[19px] leading-[1.4] text-primary-foreground/85">Treinamento, rotina e métricas. Rumo ao padrão ouro.</p></div>
        <div className="flex flex-1 flex-col justify-center gap-3">
          {[[GraduationCap, "Treinamento"], [ClipboardCheck, "Rotina"], [TrendingUp, "Métricas"]].map(([Icon, t]) => { const I = Icon as LucideIcon; return (
            <div key={t as string} className="flex items-center gap-3 rounded-xl bg-primary-foreground/[0.08] px-4 py-3"><I size={22} className="ah-gold" /><b className="text-[19px]">{t as string}</b><CheckCircle2 size={22} className="ml-auto text-accent-glow" /></div>
          ); })}
        </div>
      </article>
    </div>
  </Slide>
);

/* 13 — Pronto para 2027 */
const spokes: [LucideIcon, string, string][] = [
  [Users, "Time", "SDR, closer e CS, com papéis claros"],
  [Megaphone, "Canais", "LinkedIn, Google Ads, e-mail, imprensa e site"],
  [Settings2, "Sistemas", "RD CRM, RD Marketing, discador e Clarity"],
  [Target, "Segmentos e listas", `FSSC, BRC, IFS, ISO 9001 e base de usuários: ${fmt(D.plan2027.accounts)} contas`],
  [Award, "Cases-vitrine", "Korin, C.Vale, AVAL e Jornada com o Carrefour"],
  [Tag, "Ofertas", "Free, Plus, PRO e Enterprise, mais os serviços"],
];
const S13 = () => {
  const CW = 1472, CH = 600, cardW = 440, cardH = 150, ys = [10, 225, 440];
  return (
    <Slide n={13} dark decor={<DarkEcho pos="-top-40 -right-32" size={520} />}>
      <Header dark label="Pronto para 2027" />
      <Title dark size={52}>Tudo pronto, girando em volta do <span className="ah-gold">produto novo.</span></Title>
      <div className="relative mt-6" style={{ width: CW, height: CH }}>
        <svg aria-hidden className="absolute inset-0" width={CW} height={CH}>
          <circle cx={CW / 2} cy={CH / 2} r={250} fill="none" stroke="hsl(var(--ah-gold) / 0.25)" strokeWidth={2} strokeDasharray="4 10" />
          {ys.flatMap((y) => [[cardW, y + cardH / 2], [CW - cardW, y + cardH / 2]]).map(([x, y], i) => <line key={i} x1={x} y1={y} x2={CW / 2} y2={CH / 2} stroke="hsl(var(--ah-gold) / 0.6)" strokeWidth={2.5} strokeDasharray="8 8" />)}
        </svg>
        {spokes.map(([Icon, t, d], i) => (
          <div key={t} className="absolute flex items-center gap-4 rounded-2xl border border-primary-foreground/20 bg-[hsl(222_55%_20%)] p-5 shadow-elegant" style={{ width: cardW, height: cardH, top: ys[i % 3], left: i < 3 ? 0 : CW - cardW }}>
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-primary-foreground/10"><Icon size={28} className="ah-gold" /></span>
            <div><h3 className="font-display text-[26px] font-bold leading-[1.1] text-primary-foreground">{t}</h3><p className="mt-1.5 text-[17px] leading-[1.3] text-primary-foreground/75">{d}</p></div>
          </div>
        ))}
        <div className="ah-bg-gold absolute left-1/2 top-1/2 flex size-[340px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center text-primary" style={{ boxShadow: "0 0 0 18px hsl(var(--ah-gold) / 0.18), 0 30px 80px -20px hsl(var(--ah-gold) / 0.6)" }}>
          <p className="font-display text-[34px] font-bold leading-none">MyTS 360</p>
          <p className="font-display text-[112px] font-bold leading-[1.02]">v2.0</p>
          <p className="flex items-center gap-2 rounded-full bg-primary px-4 py-1.5 text-[18px] font-bold text-primary-foreground"><Rocket size={18} className="ah-gold" />Meta 2027: {D.plan2027.clientsTarget} clientes</p>
        </div>
      </div>
    </Slide>
  );
};

/* 14 — Retrospectiva */
const Answer = ({ n, value }: { n: number; value?: string }) => (
  <div className="flex items-center gap-4 border-b border-border py-6">
    <b className="grid size-9 shrink-0 place-items-center rounded-full bg-secondary text-[16px] text-muted-foreground">{n}</b>
    <div contentEditable suppressContentEditableWarning data-placeholder="Resposta do time" className="ah-answer min-h-[32px] flex-1 text-[24px] font-semibold leading-[1.3] text-foreground outline-none">{value}</div>
  </div>
);
const S14 = () => (
  <Slide n={14} decor={<LightEcho />}>
    <div className="flex items-center justify-between"><Header label="Retrospectiva MyTS 2026" /><span className="no-print flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-[16px] font-semibold text-accent"><MousePointerClick size={18} />Clique nas linhas para escrever as respostas</span></div>
    <Title size={64}>Agora é <span className="text-accent">com vocês.</span></Title>
    <div className="mb-2 mt-7 grid flex-1 grid-cols-2 gap-6">
      <article className="relative rounded-2xl border border-border bg-card p-8 shadow-card">
        <i aria-hidden className="absolute inset-x-0 top-0 h-2 rounded-t-2xl bg-success" />
        <h3 className="flex items-center gap-3 font-display text-[34px] font-bold text-foreground"><span className="grid size-12 place-items-center rounded-xl bg-success/15 text-success"><ThumbsUp size={26} /></span>Nossos maiores acertos</h3>
        <div className="mt-4"><Answer n={1} value="A equipe reestruturada: SDR, Closer e CS" />{[2, 3, 4].map((n) => <Answer key={n} n={n} />)}</div>
      </article>
      <article className="relative rounded-2xl border border-border bg-card p-8 shadow-card">
        <i aria-hidden className="ah-bg-gold absolute inset-x-0 top-0 h-2 rounded-t-2xl" />
        <h3 className="flex items-center gap-3 font-display text-[34px] font-bold text-foreground"><span className="ah-bg-gold grid size-12 place-items-center rounded-xl text-primary"><TriangleAlert size={26} /></span>Onde a gente errou</h3>
        <div className="mt-4">{[1, 2, 3, 4].map((n) => <Answer key={n} n={n} />)}</div>
      </article>
    </div>
  </Slide>
);

const AllHandsComercial2026 = () => {
  const print = usePrintMode();
  return (
    <main className="flex min-h-screen flex-col items-center bg-primary" style={{ padding: print ? 0 : "32px 16px", gap: print ? 0 : 32, overflowX: "hidden", ["--ah-gold" as string]: "43 92% 56%" }}>
      <Helmet><title>All Hands · Comercial 2026 · MyTS</title><meta name="description" content="All Hands de dezembro de 2026: como o time comercial da MyTS evoluiu no ano." /></Helmet>
      <style>{`html,body,#root{margin:0;padding:0;background:hsl(var(--primary))}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:1600px 900px landscape;margin:0}.ah-gold{color:hsl(var(--ah-gold))}.ah-bg-gold{background-color:hsl(var(--ah-gold))}.ah-border-gold{border-color:hsl(var(--ah-gold))}.ah-answer:empty::before{content:attr(data-placeholder);color:hsl(var(--muted-foreground) / 0.45);font-weight:400}@media print{.no-print{display:none!important}.ah-answer:empty::before{content:""}.slide-frame{border-radius:0!important;break-after:page;page-break-after:always}}`}</style>
      {!print && <Button onClick={() => window.open(`${window.location.pathname}?print`, "_blank")} className="no-print fixed right-6 top-6 z-50 h-12 rounded-full bg-accent px-6 text-accent-foreground shadow-cta"><Download />Baixar PDF</Button>}
      {[S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14].map((C, i) => <C key={i} />)}
    </main>
  );
};

export default AllHandsComercial2026;
