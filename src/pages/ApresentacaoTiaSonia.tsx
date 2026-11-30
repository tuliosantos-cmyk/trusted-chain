import { useLayoutEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  AlertTriangle, ArrowRight, BellRing, CheckCircle2, ClipboardCheck, Clock, Download, Factory, FileCheck2, FileText, FolderOpen,
  GitBranch, Globe2, GraduationCap, Handshake, History, KeyRound, Link2, Lock, Mail, MessageSquareText, Phone, RefreshCw,
  Send, ShieldCheck, Store, Timer, Truck, UserCheck, Users, Workflow, Wrench, Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import mytsLogo from "@/assets/myts-logo.svg";
import mytsMark from "@/assets/myts-mark.svg?raw";
import clientLogo from "@/assets/tiasonia/tiasonia-logo.png";

/* MyTS 2.0 para a Tia Sônia — mesmo sistema visual das propostas e do Material Comercial MyTS. */
const W = 1600;
const H = 900;
const P = 64;
const TOTAL = 7;
const CLIENT = "Tia Sônia";

type Note = { kind: string; text: string };

const usePrintMode = () => {
  const [print, setPrint] = useState(false);
  useLayoutEffect(() => setPrint(new URLSearchParams(window.location.search).has("print")), []);
  return print;
};

const Slide = ({ children, dark = false, decor, n, notes }: { children: React.ReactNode; dark?: boolean; decor?: React.ReactNode; n: number; notes?: Note[] }) => {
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
  const width = "min(100%, calc((100vh - 64px) * 16 / 9))";
  return (
    <>
      <section ref={ref} data-slide={n} className={`${dark ? "bg-primary" : "bg-background"} relative slide-frame`}
        style={print ? { width: W, height: H, overflow: "hidden", breakAfter: "page" } : { width, aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 16 }}>
        <div className={`${dark ? "bg-primary" : "bg-background"} absolute left-0 top-0 overflow-hidden`} style={{ width: W, height: H, transform: `scale(${s})`, transformOrigin: "top left", visibility: s ? "visible" : "hidden" }}>
          {decor}
          <div className="relative flex h-full w-full flex-col" style={{ padding: P, paddingBottom: 40 }}>
            {children}
            <div className={`mt-auto flex items-center justify-between pt-4 text-[15px] font-semibold ${dark ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
              <img src={mytsLogo} alt="MyTS" className="h-[22px] w-auto" style={dark ? { filter: "brightness(0) invert(1)", opacity: 0.8 } : undefined} />
              <span>MyTS 2.0 · {CLIENT} · {String(n).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}</span>
            </div>
          </div>
        </div>
      </section>
      {!print && notes && (
        <aside className="no-print -mt-4 space-y-2 rounded-xl border border-primary-foreground/15 bg-primary-foreground/[0.06] px-6 py-4" style={{ width }}>
          <p className="flex items-center gap-2 text-[12px] font-bold uppercase text-accent-glow" style={{ letterSpacing: "0.14em" }}><MessageSquareText size={15} />Apoio de fala · não sai no PDF</p>
          {notes.map((nt) => <p key={nt.kind} className="text-[15px] leading-[1.5] text-primary-foreground/85"><b className="text-primary-foreground">{nt.kind}:</b> {nt.text}</p>)}
        </aside>
      )}
    </>
  );
};

const markSvg = mytsMark.replace(/fill="white"/g, 'fill="currentColor"').replace('width="173" height="179"', 'width="100%" height="100%"');
const Glyph = ({ size, tone = "accent", opacity = 1, className = "" }: { size: number; tone?: "accent" | "glow" | "light"; opacity?: number; className?: string }) => {
  const color = { accent: "hsl(var(--accent))", glow: "hsl(var(--accent-glow))", light: "hsl(var(--primary-foreground))" }[tone];
  return <div aria-hidden className={`pointer-events-none absolute ${className}`} style={{ width: size, height: size * 179 / 173, color, opacity }} dangerouslySetInnerHTML={{ __html: markSvg }} />;
};
const Grid = ({ dark = false }: { dark?: boolean }) => <div aria-hidden className={`absolute inset-0 ${dark ? "opacity-20" : "opacity-40"} grid-pattern`} />;
const LightEcho = ({ side = "right" }: { side?: "right" | "left" }) => (
  <><Grid /><Glyph size={320} opacity={0.05} className={side === "right" ? "-bottom-[70px] -right-[90px]" : "-bottom-[70px] -left-[90px]"} /></>
);
const DarkEcho = ({ pos = "-bottom-48 -right-24", size = 620 }: { pos?: string; size?: number }) => (
  <><Grid dark /><Glyph size={size} tone="light" opacity={0.06} className={pos} /><div aria-hidden className="absolute -left-40 -top-40 size-[520px] rounded-full bg-accent/20 blur-[120px]" /></>
);

const Header = ({ n, label, dark = false }: { n: string; label: string; dark?: boolean }) => (
  <div className={`flex items-center gap-4 text-[17px] font-bold uppercase ${dark ? "text-accent-glow" : "text-accent"}`} style={{ letterSpacing: "0.16em" }}>
    <span>{n}</span><span className={`h-px w-14 ${dark ? "bg-accent-glow/60" : "bg-accent/50"}`} />{label}
  </div>
);
const Title = ({ children, dark = false, size = 50, max = 1300 }: { children: React.ReactNode; dark?: boolean; size?: number; max?: number }) => (
  <h2 className={`font-display font-bold leading-[1.08] ${dark ? "text-primary-foreground" : "text-foreground"}`} style={{ fontSize: size, marginTop: 20, maxWidth: max }}>{children}</h2>
);
const Pill = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <span className={`inline-flex w-fit items-center rounded-full border px-5 py-2 text-[17px] font-semibold ${dark ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground" : "border-accent/25 bg-accent/10 text-accent"}`}>{children}</span>
);
const Window = ({ children, title }: { children: React.ReactNode; title: string }) => (
  <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-elegant">
    <div className="flex h-12 items-center gap-2 border-b border-border bg-secondary px-5">
      <i className="size-2.5 rounded-full bg-destructive/70" /><i className="size-2.5 rounded-full bg-accent/70" /><i className="size-2.5 rounded-full bg-success/70" />
      <span className="ml-3 text-[16px] text-muted-foreground">{title}</span>
    </div>
    {children}
  </div>
);
/** Selo do cliente — só como identificação. */
const ClientSeal = ({ size = 56 }: { size?: number }) => (
  <span className="inline-flex items-center justify-center rounded-full border-2 border-accent/30 bg-card shadow-card" style={{ height: size, padding: `0 ${size * 0.4}px` }}>
    <img src={clientLogo} alt={CLIENT} loading="eager" className="w-auto object-contain" style={{ height: size * 0.62 }} />
  </span>
);
const Point = ({ icon: Icon, t, d }: { icon: LucideIcon; t: React.ReactNode; d: React.ReactNode }) => (
  <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 shadow-card">
    <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent"><Icon size={24} /></span>
    <div><h3 className="text-[21px] font-bold leading-[1.25] text-foreground">{t}</h3><p className="mt-1 text-[17px] leading-[1.4] text-muted-foreground">{d}</p></div>
  </div>
);
const Fict = () => <p className="mt-3 text-[13px] text-muted-foreground">Tela ilustrativa · dados fictícios</p>;

/* 1 — Capa */
const S01 = () => (
  <Slide n={1} dark decor={<><Grid dark /><div aria-hidden className="absolute -left-40 -top-40 size-[560px] rounded-full bg-accent/25 blur-[130px]" /><Glyph size={520} tone="light" opacity={0.05} className="-bottom-40 -left-24" /></>}>
    <div className="flex items-center justify-between"><img src={mytsLogo} alt="MyTS" className="h-[44px] w-auto" style={{ filter: "brightness(0) invert(1)" }} /><Pill dark>Apresentação · {CLIENT}</Pill></div>
    <div className="grid flex-1 grid-cols-[1fr_540px] items-center gap-12">
      <div>
        <p className="text-[22px] font-semibold uppercase text-accent-glow" style={{ letterSpacing: "0.16em" }}>Gestão da cadeia de fornecedores</p>
        <h1 className="mt-5 font-display text-[112px] font-bold leading-none text-primary-foreground">MyTS <span className="text-accent-glow">2.0</span></h1>
        <p className="mt-7 max-w-[820px] font-display text-[38px] font-semibold leading-[1.2] text-primary-foreground">O sistema de vocês cuida da fábrica. <span className="text-accent-glow">A MyTS cuida de quem abastece ela.</span></p>
        <div className="mt-10 flex items-center gap-5">
          <ClientSeal size={76} />
          <span className="mx-2 h-12 w-px bg-primary-foreground/20" />
          <div><p className="text-[15px] font-bold uppercase text-primary-foreground/60" style={{ letterSpacing: "0.14em" }}>Por</p><p className="text-[21px] text-primary-foreground"><b>Túlio dos Santos</b> · Supervisor Comercial</p></div>
        </div>
      </div>
      <div className="relative mx-auto size-[500px]">
        <div aria-hidden className="absolute inset-0 rounded-full border border-dashed border-accent-glow/40" />
        <div aria-hidden className="absolute inset-[92px] rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.04]" />
        <div className="absolute left-1/2 top-1/2 flex size-[190px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-card text-center shadow-elegant">
          <Factory size={46} className="text-accent" />
          <p className="mt-2 font-display text-[21px] font-bold text-foreground">A fábrica</p>
          <p className="text-[14px] text-muted-foreground">sistema interno</p>
        </div>
        {([[Truck, "Fornecedores", "left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"], [Wrench, "Prestadores", "left-[2%] top-[76%] -translate-y-1/2"], [Store, "Clientes", "right-[2%] top-[76%] -translate-y-1/2"]] as const).map(([Icon, t, pos]) => (
          <div key={t} className={`absolute ${pos} flex items-center gap-3 rounded-full bg-accent px-5 py-3 text-accent-foreground shadow-cta`}><Icon size={22} /><span className="text-[19px] font-bold">{t}</span></div>
        ))}
        <p className="absolute -bottom-12 left-0 right-0 text-center text-[17px] font-semibold text-accent-glow">A cadeia de fora · onde a MyTS trabalha</p>
      </div>
    </div>
  </Slide>
);

/* 2 — A pergunta certa */
const S02 = () => (
  <Slide n={2} decor={<LightEcho />} notes={[{ kind: "Fala", text: "“O sistema de vocês hoje: o fornecedor entra nele, ou é a Qualidade que cobra e sobe o documento?”" }]}>
    <Header n="01" label="A pergunta certa" />
    <Title size={56}>A informação existe. <span className="text-accent">O problema é fazer ela fluir.</span></Title>
    <div className="grid flex-1 grid-cols-3 items-center gap-6">
      {([
        ["22%", "do tempo de Compras vai para trabalho manual.", "Ivalua, 2023", Clock,
          <div key="v" className="h-3 overflow-hidden rounded-full bg-secondary"><div className="h-full w-[22%] rounded-full bg-accent" /></div>],
        ["17 h", "por semana em cadastro e perguntas repetidas.", "Graphite Connect, 2026", RefreshCw,
          <div key="v" className="grid grid-cols-5 gap-1.5">{Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-3 overflow-hidden rounded-full bg-secondary"><div className="h-full rounded-full bg-accent" style={{ width: i < 2 ? "100%" : i === 2 ? "12%" : "0%" }} /></div>)}</div>],
        ["~85%", "dos incidentes começam fora da fábrica, no 2º a 4º nível da cadeia.", "Sphera, via Dun & Bradstreet", AlertTriangle,
          <div key="v" className="flex items-center gap-1.5 text-[13px] font-bold">{["Fábrica", "1º", "2º", "3º", "4º"].map((t, i) => <span key={t} className={`flex-1 rounded-full py-1 text-center ${i >= 2 ? "bg-destructive/15 text-destructive" : "bg-secondary text-muted-foreground"}`}>{t}</span>)}</div>],
      ] as const).map(([v, d, src, Icon, viz]) => (
        <div key={v} className="flex h-[400px] flex-col rounded-2xl border border-border bg-card p-8 shadow-card">
          <span className="grid size-14 place-items-center rounded-lg bg-accent/10 text-accent"><Icon size={28} /></span>
          <p className="mt-6 font-display text-[92px] font-bold leading-none text-accent">{v}</p>
          <p className="mt-4 text-[23px] font-semibold leading-[1.3] text-foreground">{d}</p>
          <div className="mt-auto">{viz}<p className="mt-4 text-[15px] text-muted-foreground">Fonte: {src}</p></div>
        </div>
      ))}
    </div>
  </Slide>
);

/* 3 — Onde a MyTS entra */
const S03 = () => (
  <Slide n={3} dark decor={<DarkEcho />} notes={[
    { kind: "Fala", text: "Os dois sistemas convivem. A MyTS não substitui o que já funciona." },
    { kind: "Se surgir “já temos sistema”", text: "“Ótimo. A MyTS não pede pra trocar nada. Ela tira da Qualidade o trabalho de cobrar o fornecedor, que hoje fica fora do sistema de vocês.” Antes de defender, vale descobrir qual sistema eles usam." },
  ]}>
    <Header n="02" label="Onde a MyTS entra" dark />
    <Title dark size={48}>Seu fornecedor não precisa ser cobrado. <span className="text-accent-glow">Ele já sabe o que está pendente.</span></Title>
    <div className="flex flex-1 flex-col justify-center">
      <div className="grid grid-cols-[1fr_72px_1fr] items-stretch">
        <div className="rounded-2xl border border-primary-foreground/15 bg-primary-foreground/[0.06] p-7">
          <div className="flex items-center gap-4"><span className="grid size-14 place-items-center rounded-lg bg-primary-foreground/10 text-primary-foreground"><Factory size={28} /></span><div><p className="text-[14px] font-bold uppercase text-primary-foreground/60" style={{ letterSpacing: "0.14em" }}>O sistema interno</p><h3 className="font-display text-[30px] font-bold text-primary-foreground">SGQ</h3></div></div>
          {["Processos dentro da fábrica", "A Qualidade alimenta", "A cobrança é manual"].map((t) => <p key={t} className="mt-4 flex h-[76px] items-center rounded-lg border border-primary-foreground/10 px-5 text-[21px] text-primary-foreground/80">{t}</p>)}
        </div>
        <div className="flex flex-col items-center justify-center gap-3"><span className="h-16 w-px bg-primary-foreground/20" /><span className="grid size-14 place-items-center rounded-full bg-accent text-[26px] font-bold text-accent-foreground">+</span><span className="h-16 w-px bg-primary-foreground/20" /></div>
        <div className="rounded-2xl bg-card p-7 shadow-elegant">
          <div className="flex items-center gap-4"><span className="grid size-14 place-items-center rounded-lg bg-accent text-accent-foreground"><Globe2 size={28} /></span><div><p className="text-[14px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}>A cadeia de fora</p><h3 className="font-display text-[30px] font-bold text-foreground">MyTS 2.0</h3></div></div>
          {["Fornecedores, prestadores e clientes", "O fornecedor envia, renova e responde direto", "Fluxos e alertas automáticos, com prazo em cada etapa"].map((t) => <p key={t} className="mt-4 flex h-[76px] items-center gap-3 rounded-lg bg-accent/10 px-5 text-[21px] font-semibold leading-[1.25] text-foreground"><CheckCircle2 size={23} className="shrink-0 text-success" />{t}</p>)}
        </div>
      </div>
      <p className="mx-auto mt-6 flex w-fit items-center gap-3 rounded-full bg-accent/20 px-7 py-3 text-[20px] font-semibold text-primary-foreground"><Handshake size={23} className="text-accent-glow" />Os dois convivem: a MyTS cobre o que o sistema interno não alcança.</p>
    </div>
  </Slide>
);

/* 4 — Documentos */
const S04 = () => (
  <Slide n={4} decor={<LightEcho side="left" />}>
    <Header n="03" label="Meus Documentos" />
    <Title size={48}>Documentos sob controle, <span className="text-accent">dentro e fora.</span></Title>
    <div className="grid flex-1 grid-cols-[1fr_680px] items-center gap-10">
      <div className="space-y-4">
        <Point icon={FolderOpen} t="Tudo organizado e rastreável" d="Pastas, versões, histórico de revisões e controle de cópias." />
        <Point icon={Workflow} t="O fluxo do documento, com as etapas de vocês" d="Envio, aprovação, renovação e aviso." />
        <Point icon={Lock} t="Link seguro com PIN e prazo de validade" d="Para mandar certificados (IBD, laudos, fichas técnicas) ao varejo e ao importador, sem anexo solto no e-mail." />
      </div>
      <div className="relative pb-16">
        <Window title="MyTS · Meus Documentos">
          <div className="p-6">
            <div className="flex items-center gap-2 text-[15px] text-muted-foreground"><FolderOpen size={17} className="text-accent" />Qualidade <span>/</span> Certificados <span>/</span> <b className="text-foreground">Orgânicos</b></div>
            <div className="mt-3">
              {([["Certificado IBD Orgânico", "v3", "Vigente", "success"], ["Laudo de análise · lote 0412", "v1", "Em aprovação", "accent"], ["Ficha técnica · granola", "v5", "Vigente", "success"], ["Certificado de fornecedor", "v2", "Renovar em 20 dias", "destructive"]] as const).map(([n, v, s, tone]) => (
                <div key={n} className="grid grid-cols-[1fr_50px_170px] items-center gap-3 border-b border-border py-3">
                  <p className="flex items-center gap-3 text-[17px] font-semibold text-foreground"><FileText size={19} className="shrink-0 text-accent" />{n}</p>
                  <span className="rounded bg-secondary py-0.5 text-center text-[13px] font-bold text-muted-foreground">{v}</span>
                  <span className={`justify-self-end rounded-full px-3 py-1 text-[13px] font-bold ${tone === "success" ? "bg-success/10 text-success" : tone === "destructive" ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"}`}>{s}</span>
                </div>
              ))}
            </div>
            <p className="mt-3 flex items-center gap-2 text-[14px] text-muted-foreground"><History size={15} />Histórico de revisões e cópias controladas em cada arquivo</p>
            <Fict />
          </div>
        </Window>
        <div className="absolute -left-10 bottom-0 w-[400px] rounded-2xl bg-primary p-5 shadow-elegant">
          <p className="flex items-center gap-2 text-[13px] font-bold uppercase text-accent-glow" style={{ letterSpacing: "0.14em" }}><Link2 size={16} />Link seguro para o importador</p>
          <div className="mt-3 flex items-center gap-4">
            <div className="flex gap-1.5">{["4", "7", "2", "9"].map((d, i) => <span key={i} className="grid h-11 w-9 place-items-center rounded-md bg-card font-display text-[22px] font-bold text-foreground">{d}</span>)}</div>
            <div className="text-[15px] leading-[1.4] text-primary-foreground/80"><p className="flex items-center gap-1.5"><KeyRound size={15} className="text-accent-glow" />PIN de acesso</p><p className="flex items-center gap-1.5"><Timer size={15} className="text-accent-glow" />Válido por 7 dias</p></div>
          </div>
        </div>
      </div>
    </div>
  </Slide>
);

/* 5 — Automação */
const NW = 180;
const NH = 72;
const FlowNode = ({ x, y, icon: Icon, t, s, tone = "card" }: { x: number; y: number; icon: LucideIcon; t: string; s: string; tone?: "card" | "ok" | "warn" | "ask" | "dark" }) => {
  const box = { card: "border-border bg-card", ok: "border-success/40 bg-success/10", warn: "border-destructive/40 bg-destructive/10", ask: "border-2 border-dashed border-accent bg-accent/5", dark: "border-primary bg-primary" }[tone];
  const ico = { card: "bg-accent/10 text-accent", ok: "bg-success/15 text-success", warn: "bg-destructive/15 text-destructive", ask: "bg-accent/10 text-accent", dark: "bg-primary-foreground/10 text-accent-glow" }[tone];
  return (
    <div className={`absolute flex items-center gap-2.5 rounded-lg border px-3 shadow-card ${box}`} style={{ left: x, top: y, width: NW, height: NH }}>
      <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${ico}`}><Icon size={19} /></span>
      <div className="min-w-0"><p className={`text-[16px] font-bold leading-tight ${tone === "dark" ? "text-primary-foreground" : "text-foreground"}`}>{t}</p><p className={`text-[12px] leading-tight ${tone === "dark" ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{s}</p></div>
    </div>
  );
};
const FlowTag = ({ x, y, children, tone }: { x: number; y: number; children: React.ReactNode; tone: "ok" | "warn" | "muted" }) => (
  <span className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12px] font-bold ${tone === "ok" ? "bg-success text-white" : tone === "warn" ? "bg-destructive text-white" : "bg-secondary text-muted-foreground"}`} style={{ left: x, top: y }}>{children}</span>
);
const S05 = () => (
  <Slide n={5} decor={<LightEcho />} notes={[{ kind: "Demo", text: "O fluxo do IQF." }]}>
    <Header n="04" label="Meus Processos" />
    <Title size={48}>Automação: vocês desenham, <span className="text-accent">o sistema executa.</span></Title>
    <div className="grid flex-1 grid-cols-[430px_1fr] items-center gap-10">
      <div className="space-y-3.5">
        <Point icon={ClipboardCheck} t="Etapas com responsável" d="Formulário, avaliação e aprovação, cada uma com o seu responsável." />
        <Point icon={GitBranch} t="Condicionais" d="A resposta define o caminho. Por exemplo: nota abaixo da meta abre um plano de ação." />
        <Point icon={BellRing} t="Quando → somente se → então" d="Notifica, lembra antes do prazo e alerta quando venceu." />
        <Point icon={History} t="Tudo registrado" d="Versões, modelos prontos e o registro de cada automação executada." />
      </div>
      <Window title="MyTS · Automação · Avaliação de fornecedor">
        <div className="flex items-center justify-between border-b border-border bg-secondary/60 px-6 py-2.5">
          <div className="flex gap-5 text-[14px] font-bold text-muted-foreground"><span className="text-accent">Etapas <i className="ml-1 rounded-full bg-accent/10 px-2 not-italic">8</i></span><span>Automações <i className="ml-1 rounded-full bg-secondary px-2 not-italic">4</i></span></div>
          <div className="flex rounded-full border border-border bg-card p-0.5 text-[13px] font-bold text-muted-foreground">{["Editor", "Diagrama", "Pré-visualizar"].map((t) => <span key={t} className={`rounded-full px-3 py-1 ${t === "Diagrama" ? "bg-primary text-primary-foreground" : ""}`}>{t}</span>)}</div>
        </div>
        <div className="px-6 pb-4 pt-5">
          <div className="relative mx-auto" style={{ width: 880, height: 392 }}>
            <svg aria-hidden className="absolute inset-0" width={880} height={392} fill="none" stroke="hsl(var(--accent))" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <defs><marker id="ts-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="hsl(var(--accent))" stroke="none" /></marker><marker id="ts-arrow-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="hsl(var(--destructive))" stroke="none" /></marker></defs>
              <path d="M180 46 H226" markerEnd="url(#ts-arrow)" />
              <path d="M410 46 H456" markerEnd="url(#ts-arrow)" />
              <path d="M640 46 H696" markerEnd="url(#ts-arrow)" />
              <path d="M790 82 V156" markerEnd="url(#ts-arrow)" />
              <path d="M790 232 V306" markerEnd="url(#ts-arrow)" />
              <g stroke="hsl(var(--destructive))" strokeDasharray="7 6">
                <path d="M550 82 V156" markerEnd="url(#ts-arrow-red)" />
                <path d="M460 196 H414" markerEnd="url(#ts-arrow-red)" />
                <path d="M320 160 V86" markerEnd="url(#ts-arrow-red)" />
              </g>
            </svg>
            <FlowNode x={0} y={10} icon={FileText} t="Abertura" s="Formulário · início" />
            <FlowNode x={230} y={10} icon={ClipboardCheck} t="Revisão" s="SLA de 3 dias" />
            <FlowNode x={460} y={10} icon={GitBranch} t="Nota ≥ meta?" s="Condicional" tone="ask" />
            <FlowNode x={700} y={10} icon={UserCheck} t="Aprovação" s="SLA de 2 dias" />
            <FlowNode x={460} y={160} icon={AlertTriangle} t="RNC" s="Aberta sozinha" tone="warn" />
            <FlowNode x={230} y={160} icon={Wrench} t="Plano de ação" s="SLA de 10 dias" tone="warn" />
            <FlowNode x={700} y={160} icon={CheckCircle2} t="Concluído" s="Histórico registrado" tone="ok" />
            <FlowNode x={700} y={310} icon={BellRing} t="Notificação" s="E-mail e plataforma" tone="dark" />
            <FlowTag x={668} y={46} tone="ok">Sim</FlowTag>
            <FlowTag x={550} y={120} tone="warn">Não</FlowTag>
            <FlowTag x={320} y={122} tone="muted">volta para revisão</FlowTag>
            <div className="absolute left-0 rounded-lg bg-primary p-3.5" style={{ top: 300, width: 640 }}>
              <p className="flex items-center gap-2 text-[12px] font-bold uppercase text-accent-glow" style={{ letterSpacing: "0.14em" }}><Zap size={14} />Regra de automação</p>
              <div className="mt-2 grid grid-cols-3 gap-2.5">
                {[["Quando", "faltam 2 dias para o SLA"], ["Somente se", "a etapa está pendente"], ["Então", "lembra o responsável"]].map(([k, v]) => (
                  <div key={k} className="rounded-md bg-primary-foreground/10 px-3 py-1.5"><p className="text-[11px] font-bold uppercase text-accent-glow" style={{ letterSpacing: "0.1em" }}>{k}</p><p className="text-[14px] font-semibold leading-[1.25] text-primary-foreground">{v}</p></div>
                ))}
              </div>
            </div>
          </div>
          <Fict />
        </div>
      </Window>
    </div>
  </Slide>
);

/* 6 — Fornecedores */
const S06 = () => (
  <Slide n={6} decor={<LightEcho side="left" />} notes={[{ kind: "Gancho", text: "Fábrica 5x maior, novos fornecedores da Ultra B, exportação. É mais volume com a mesma equipe." }]}>
    <Header n="05" label="Meus Fornecedores" />
    <Title size={46}>Fornecedor, <span className="text-accent">do desenvolvimento ao monitoramento.</span></Title>
    <div className="flex flex-1 flex-col justify-center gap-5">
      <div className="grid grid-cols-[1fr_32px_1fr_32px_1fr] items-stretch">
        {([[GraduationCap, "Desenvolver", "Treinamentos e requisitos"], null, [ShieldCheck, "Qualificar", "Homologação"], null, [BellRing, "Monitorar", "Validades"]] as const).map((it, i) => { const Icon = it?.[0]; return it && Icon ? (
          <div key={it[1]} className="flex items-center gap-4 rounded-2xl border border-border bg-card px-6 py-4 shadow-card">
            <span className="grid size-14 shrink-0 place-items-center rounded-full bg-accent text-accent-foreground"><Icon size={27} /></span>
            <div><p className="text-[13px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}>Etapa {i / 2 + 1}</p><h3 className="font-display text-[26px] font-bold leading-tight text-foreground">{it[1]}</h3><p className="text-[17px] text-muted-foreground">{it[2]}</p></div>
          </div>
        ) : <ArrowRight key={i} size={24} className="m-auto text-accent" />; })}
      </div>
      <div className="grid grid-cols-[440px_1fr] items-stretch gap-6">
        <div className="rounded-2xl bg-primary p-6">
          <Pill dark>Por produto ou categoria</Pill>
          <p className="mt-3 text-[19px] leading-[1.4] text-primary-foreground">Aveia, castanha e coco <b className="text-accent-glow">não seguem a mesma régua.</b></p>
          <div className="mt-4 space-y-2.5">
            {[["Aveia", 5], ["Castanha", 8], ["Coco", 6]].map(([t, q]) => (
              <div key={t} className="grid grid-cols-[100px_1fr_110px] items-center gap-3 text-[16px]">
                <b className="text-primary-foreground">{t}</b>
                <div className="flex gap-1">{Array.from({ length: 8 }).map((_, i) => <i key={i} className={`h-2.5 flex-1 rounded-full ${i < (q as number) ? "bg-accent-glow" : "bg-primary-foreground/15"}`} />)}</div>
                <span className="text-right text-primary-foreground/70">{q} requisitos</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-primary-foreground/50">Exemplo ilustrativo</p>
        </div>
        <Window title="MyTS · Meus Fornecedores · painel de validades">
          <div className="p-5">
            <div className="grid grid-cols-4 gap-3">
              {([["12", "vencem em 30 dias", Clock, "bg-accent/10 text-accent"], ["3", "já venceram", AlertTriangle, "bg-destructive/10 text-destructive"], ["7", "em renovação", RefreshCw, "bg-success/10 text-success"], ["2", "com prazo atrasado", Timer, "bg-secondary text-foreground"]] as const).map(([v, l, Icon, tone]) => (
                <div key={l} className={`rounded-lg px-4 py-4 ${tone}`}>
                  <Icon size={22} />
                  <strong className="mt-2 block font-display text-[44px] leading-none">{v}</strong>
                  <span className="mt-2 block text-[15px] font-semibold leading-[1.25] text-foreground">{l}</span>
                </div>
              ))}
            </div>
            <Fict />
          </div>
        </Window>
      </div>
    </div>
  </Slide>
);

/* 7 — Próximo passo */
const S07 = () => (
  <Slide n={7} dark decor={<><Grid dark /><div aria-hidden className="absolute -left-40 -top-40 size-[520px] rounded-full bg-accent/20 blur-[120px]" /><Glyph size={760} tone="light" opacity={0.05} className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" /></>}>
    <div className="flex items-center justify-between"><img src={mytsLogo} alt="MyTS" className="h-[44px] w-auto" style={{ filter: "brightness(0) invert(1)" }} /><Pill dark><Handshake size={18} className="mr-2" />Próximo passo</Pill></div>
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <ClientSeal size={96} />
      <h2 className="mt-8 max-w-[1200px] font-display text-[62px] font-bold leading-[1.08] text-primary-foreground">Um piloto com um fluxo real<br /><span className="text-accent-glow">da {CLIENT}.</span></h2>
      <p className="mt-6 max-w-[900px] text-[24px] leading-[1.45] text-primary-foreground/80">A gente mede o ponto de partida e compara depois, <b className="text-primary-foreground">com os números de vocês.</b></p>
      <div className="mt-10 flex gap-4">
        <a href="mailto:tulio.santos@myt-s.com" className="flex items-center gap-3 rounded-xl bg-accent px-6 py-4 text-[21px] font-bold text-accent-foreground"><Mail size={23} />tulio.santos@myt-s.com</a>
        <a href="https://wa.me/5514991286962" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-6 py-4 text-[21px] font-bold text-primary-foreground"><Phone size={23} />(14) 99128-6962</a>
        <a href="https://myt-s.com" className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-6 py-4 text-[21px] font-bold text-primary-foreground"><Globe2 size={23} />myt-s.com</a>
      </div>
      <p className="mt-5 text-[18px] text-primary-foreground/60">Túlio dos Santos · Supervisor Comercial</p>
    </div>
  </Slide>
);

const ApresentacaoTiaSonia = () => {
  const print = usePrintMode();
  return (
    <main className="flex min-h-screen flex-col items-center bg-primary" style={{ padding: print ? 0 : "32px 16px", gap: print ? 0 : 32, overflowX: "hidden" }}>
      <Helmet><title>MyTS 2.0 · Tia Sônia</title><meta name="description" content="Apresentação da MyTS 2.0 para a Tia Sônia: gestão da cadeia de fornecedores." /></Helmet>
      <style>{`html,body,#root{margin:0;padding:0;background:hsl(var(--primary))}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:1600px 900px landscape;margin:0}@media print{.no-print{display:none!important}.slide-frame{border-radius:0!important;break-after:page;page-break-after:always}}`}</style>
      {!print && <Button onClick={() => window.open(`${window.location.pathname}?print`, "_blank")} className="no-print fixed right-6 top-6 z-50 h-12 rounded-full bg-accent px-6 text-accent-foreground shadow-cta"><Download />Baixar PDF</Button>}
      {[S01, S02, S03, S04, S05, S06, S07].map((C, i) => <C key={i} />)}
    </main>
  );
};

export default ApresentacaoTiaSonia;
