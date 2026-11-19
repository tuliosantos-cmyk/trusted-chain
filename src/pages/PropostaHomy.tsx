import { useLayoutEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  AlertTriangle, BellRing, CalendarCheck, CheckCircle2, ClipboardCheck, Clock, Download, FileSpreadsheet, FileText,
  Globe2, GraduationCap, Handshake, History, Layers, Mail, MapPin, MessageCircle, Phone, Rocket, Send, ShieldCheck,
  Sparkles, TrendingUp, Users, Workflow, Bot, Database, Plug, Building2, Scale, Search, PenLine, UserCheck, Archive, FlaskConical,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { commercialClients } from "@/lib/commercial-proof";
import mytsLogo from "@/assets/myts-logo.svg";
import mytsMark from "@/assets/myts-mark.svg?raw";
import labImg from "@/assets/catupiry/laticinio-qualidade.jpg";
import homyLogo from "@/assets/homy/homy-logo.svg";

/* Proposta Homy Química — mesmo sistema visual da Proposta Catupiry / Material Comercial MyTS. */
const W = 1600;
const H = 900;
const P = 64;
const TOTAL = 16;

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
    <section ref={ref} className={`${dark ? "bg-primary" : "bg-background"} relative slide-frame`}
      style={print ? { width: W, height: H, overflow: "hidden", breakAfter: "page" } : { width: "min(100%, calc((100vh - 64px) * 16 / 9))", aspectRatio: "16 / 9", overflow: "hidden", borderRadius: 16 }}>
      <div className={`${dark ? "bg-primary" : "bg-background"} absolute left-0 top-0 overflow-hidden`} style={{ width: W, height: H, transform: `scale(${s})`, transformOrigin: "top left", visibility: s ? "visible" : "hidden" }}>
        {decor}
        <div className="relative flex h-full w-full flex-col" style={{ padding: P, paddingBottom: 40 }}>
          {children}
          <div className={`mt-auto flex items-center justify-between pt-4 text-[15px] font-semibold ${dark ? "text-primary-foreground/60" : "text-muted-foreground"}`}>
            <img src={mytsLogo} alt="MyTS" className="h-[22px] w-auto" style={dark ? { filter: "brightness(0) invert(1)", opacity: 0.8 } : undefined} />
            <span>Proposta Homy Química · {String(n).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
    </section>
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
const Title = ({ children, dark = false, size = 52, max = 1240 }: { children: React.ReactNode; dark?: boolean; size?: number; max?: number }) => (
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
/** Informação ainda a confirmar com o cliente. */
const Tbc = ({ children }: { children: React.ReactNode }) => <span className="rounded bg-destructive/10 px-1.5 font-bold text-destructive">{children}</span>;
/** Selo com a logo oficial da Homy — só como identificação do cliente. */
const ClientSeal = ({ size = 56 }: { size?: number }) => (
  <span className="inline-flex items-center justify-center rounded-full border-2 border-accent/30 bg-card px-5 shadow-card" style={{ height: size }}>
    <img src={homyLogo} alt="Homy Química" loading="eager" className="w-auto object-contain" style={{ height: size * 0.55 }} />
  </span>
);

const Card = ({ icon: Icon, t, d }: { icon: LucideIcon; t: string; d: string }) => (
  <div className="flex items-start gap-4 rounded-lg border border-border bg-card p-5 shadow-card">
    <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent"><Icon size={24} /></span>
    <div><h3 className="text-[21px] font-bold text-foreground">{t}</h3><p className="mt-1 text-[17px] leading-[1.4] text-muted-foreground">{d}</p></div>
  </div>
);
const Check = ({ b, d }: { b: string; d?: string }) => (
  <p className="mt-3 flex items-start gap-3 text-[18px]"><CheckCircle2 size={21} className="mt-0.5 shrink-0 text-success" /><span><b className="text-foreground">{b}</b>{d && <span className="text-muted-foreground"> {d}</span>}</span></p>
);

/* ---------- Slides ---------- */
const S01 = () => (
  <Slide n={1} dark decor={<><Grid dark /><div aria-hidden className="absolute -left-40 -top-40 size-[560px] rounded-full bg-accent/25 blur-[130px]" /><Glyph size={560} tone="glow" opacity={0.5} className="-right-[90px] top-[140px]" /></>}>
    <div className="flex items-center justify-between"><img src={mytsLogo} alt="MyTS" className="h-[44px] w-auto" style={{ filter: "brightness(0) invert(1)" }} /><Pill dark>Versão 1.0 · 19/11/2026</Pill></div>
    <div className="flex flex-1 flex-col justify-center">
      <p className="text-[22px] font-semibold uppercase text-accent-glow" style={{ letterSpacing: "0.16em" }}>Proposta comercial e técnica</p>
      <h1 className="mt-6 max-w-[1020px] font-display text-[70px] font-bold leading-[1.03] text-primary-foreground">Licenças, fornecedores e documentos <span className="text-accent-glow">em um só lugar.</span></h1>
      <div className="mt-10 flex items-center gap-5">
        <ClientSeal size={72} />
        <div><p className="text-[16px] font-bold uppercase text-primary-foreground/60" style={{ letterSpacing: "0.14em" }}>Preparada para</p><p className="font-display text-[30px] font-bold text-primary-foreground">Homy Química</p></div>
        <span className="mx-4 h-12 w-px bg-primary-foreground/20" />
        <div><p className="text-[16px] font-bold uppercase text-primary-foreground/60" style={{ letterSpacing: "0.14em" }}>Por</p><p className="text-[22px] text-primary-foreground"><b>André Tanzi</b> · Diretor Comercial · andre.tanzi@myt-s.com</p></div>
      </div>
    </div>
  </Slide>
);

const S02 = () => (
  <Slide n={2} decor={<LightEcho side="left" />}>
    <Header n="00" label="A proposta em 1 minuto" />
    <div className="grid flex-1 grid-cols-[540px_1fr] items-center gap-14">
      <div>
        <Title size={50}>A proposta inteira, <span className="text-accent">em um minuto.</span></Title>
        <p className="mt-6 max-w-[480px] text-[21px] leading-[1.5] text-foreground/75">Se a diretoria ler apenas uma página, é esta. Os detalhes de cada ponto vêm nos próximos slides.</p>
      </div>
      <div className="space-y-4">
        {([
          [Layers, "O quê", "Fornecedores, licenças e a lista mestra da Qualidade em um lugar só, com aviso antes de vencer.", null],
          [Users, "Para quem", "Mais de 500 fornecedores — matéria-prima, embalagem, consumo e serviço — que acessam a MyTS sem custo. Até 15 usuários da equipe Homy.", null],
          [Sparkles, "Investimento", "R$ 2.590,00/mês", "+ R$ 3.500,00 de implantação (pagamento único). Os módulos também podem ser contratados separadamente (slide 13)."],
        ] as const).map(([Icon, label, main, sub]) => (
          <div key={label} className="flex items-center gap-5 rounded-lg border border-border bg-card px-6 py-4 shadow-card">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent"><Icon size={24} /></span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}>{label}</p>
              <p className="mt-0.5 text-[21px] font-semibold leading-[1.3] text-foreground">{main}</p>
              {sub && <p className="mt-1 text-[17px] leading-[1.35] text-muted-foreground">{sub}</p>}
            </div>
            <CheckCircle2 size={24} className="shrink-0 text-success" />
          </div>
        ))}
      </div>
    </div>
  </Slide>
);

const S03 = () => (
  <Slide n={3} decor={<LightEcho />}>
    <Header n="—" label="Para a equipe da Homy" />
    <div className="mt-2 grid flex-1 grid-cols-[1fr_470px] items-center gap-14">
      <div>
        <Title size={44}>Na indústria química, uma licença vencida não é só uma pendência. <span className="text-accent">É uma operação parada.</span></Title>
        <div className="mt-7 max-w-[860px] space-y-4 text-[20px] leading-[1.5] text-foreground/75">
          <p>Hoje fornecedores, licenças e documentos internos dependem de planilha preenchida à mão. <b className="text-foreground">Com a reforma tributária, isso piora:</b> para garantir o crédito, a Homy vai precisar acompanhar também os fornecedores de consumo e de serviço.</p>
          <p>Esta proposta organiza tudo em um lugar só. O fornecedor acessa a MyTS, vê o que está pendente e envia o que falta sem ninguém precisar cobrar. <b className="text-accent">A equipe da Homy só valida.</b></p>
          <p>Antes da formalização, podemos fazer uma conversa rápida para ajustar os detalhes técnicos.</p>
        </div>
      </div>
      <div className="rounded-lg border border-border bg-card p-8 shadow-card">
        <p className="text-[15px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}>Seus contatos na MyTS</p>
        {[
          ["Comercial", "André Tanzi", "Diretor Comercial", "andre.tanzi@myt-s.com", "(14) 99637-0596"],
          ["Implantação e suporte", "Felipe Dantas ou Guilherme Aliaga", "", "suporte@myt-s.com", "(14) 99671-7173"],
        ].map(([a, n, r, e, p]) => (
          <div key={a} className="mt-6 border-t border-border pt-5">
            <Pill>{a}</Pill>
            <p className="mt-3 font-display text-[23px] font-bold text-foreground">{n}</p>
            {r && <p className="text-[16px] text-muted-foreground">{r}</p>}
            <p className="mt-3 flex items-center gap-2 text-[17px] text-foreground"><Mail size={17} className="text-accent" />{e}</p>
            <p className="mt-1 flex items-center gap-2 text-[17px] text-foreground"><Phone size={17} className="text-accent" />{p}</p>
          </div>
        ))}
      </div>
    </div>
  </Slide>
);

const S04 = () => (
  <Slide n={4} dark decor={<DarkEcho />}>
    <Header n="—" label="Sumário" dark />
    <div className="grid flex-1 grid-cols-[500px_1fr] items-center gap-16">
      <Title dark size={62}>Uma proposta,<br /><span className="text-accent-glow">oito passos.</span></Title>
      <div className="grid gap-2.5">
        {["O que entendemos da Homy", "O que muda com a MyTS", "Escopo desta proposta", "Como funciona no dia a dia", "O que vem em 2027", "Quem é a MyTS", "Investimento e implantação", "Condições gerais"].map((t, i) => (
          <div key={t} className="flex items-center gap-6 rounded-lg border border-primary-foreground/10 bg-primary-foreground/[0.06] px-6 py-3">
            <span className="w-12 font-display text-[26px] font-bold text-accent-glow">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-[24px] font-semibold text-primary-foreground">{t}</span>
          </div>
        ))}
      </div>
    </div>
  </Slide>
);

const S05 = () => (
  <Slide n={5} decor={<LightEcho />}>
    <Header n="01" label="O que entendemos da Homy" />
    <Title size={48}>Muita licença. Muito fornecedor. <span className="text-accent">Tudo na planilha.</span></Title>
    <div className="grid flex-1 grid-cols-[1fr_560px] items-center gap-12">
      <div className="grid grid-cols-2 gap-4">
        <Card icon={FlaskConical} t="Licenças de alta complexidade" d="Químico exige licença. Cada uma com seu órgão, seu prazo e seu jeito de renovar." />
        <Card icon={FileSpreadsheet} t="Controle feito à mão" d="Fornecedores e certidões numa planilha que alguém precisa lembrar de atualizar." />
        <Card icon={Scale} t="A reforma aumenta a lista" d="Com crédito em quase tudo, consumo e serviço também precisam estar em dia com o governo." />
        <Card icon={FileText} t="Lista mestra fora do lugar" d="POPs, procedimentos e revisões em planilha, sem histórico na hora da auditoria." />
      </div>
      <div className="flex flex-col justify-center">
        <Window title="Caixa de entrada · Qualidade">
          {[["Suprimentos", "Certidão de débitos do fornecedor X: ainda vale?", true], ["Qualidade", "POP 014: qual é a versão vigente?", false], ["Regulatório", "Licença PF vence quando?", true], ["Suprimentos", "FW: planilha_fornecedores_final_v7.xlsx", false], ["Auditoria", "Onde está o histórico de revisão deste procedimento?", true]].map(([f, s, u]) => (
            <div key={String(s)} className="flex items-center gap-3 border-b border-border px-5 py-3.5 text-[16px]">
              <Mail size={17} className="shrink-0 text-muted-foreground" /><b className="w-[110px] shrink-0 text-foreground">{String(f)}</b>
              <span className="flex-1 truncate text-muted-foreground">{String(s)}</span>{u && <AlertTriangle size={17} className="shrink-0 text-destructive" />}
            </div>
          ))}
        </Window>
        <div className="mt-6 rounded-lg bg-primary px-6 py-5 shadow-elegant">
          <p className="font-display text-[23px] font-bold leading-[1.25] text-primary-foreground">Isso não é falha da equipe. <span className="text-accent-glow">É o modelo.</span></p>
        </div>
      </div>
    </div>
  </Slide>
);

const S06 = () => (
  <Slide n={6} decor={<LightEcho side="left" />}>
    <Header n="02" label="O que muda com a MyTS" />
    <Title size={48} max={1300}>Tudo em dia, <span className="text-accent">sem ninguém correr atrás.</span></Title>
    <div className="flex flex-1 flex-col justify-center gap-4">
      <div className="grid grid-cols-3 gap-4">
        <Card icon={BellRing} t="Ninguém precisa cobrar" d="O fornecedor vê as próprias pendências e envia o que falta." />
        <Card icon={CalendarCheck} t="Vencimento sem surpresa" d="Vocês definem a antecedência. A MyTS avisa a cada 3 dias até o documento chegar." />
        <Card icon={AlertTriangle} t="Atraso não passa batido" d="Se o prazo estourar, a equipe Homy é avisada na hora." />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <Card icon={History} t="Lista mestra com histórico" d="Criação, revisão e aprovação com registro de quem fez o quê e quando." />
        <Card icon={ShieldCheck} t="Licenças internas também" d="As licenças da própria Homy, como a da Polícia Federal, entram com o mesmo alerta." />
      </div>
      <div className="flex items-center gap-6 rounded-lg border border-accent/25 bg-accent/10 px-7 py-4">
        <span className="flex shrink-0 items-center gap-3 rounded-lg bg-card px-4 py-2.5 text-[15px] text-foreground shadow-card"><BellRing size={18} className="text-accent" /><b>MyTS</b> · Certidão de débitos vence em 30 dias. <u className="font-bold text-accent">Enviar agora</u></span>
        <p className="font-display text-[21px] font-bold text-foreground">Seu fornecedor não precisa que você cobre. <span className="text-accent">Ele já sabe o que está pendente.</span></p>
      </div>
    </div>
  </Slide>
);

const S07 = () => (
  <Slide n={7} decor={<LightEcho />}>
    <Header n="03" label="Escopo desta proposta" />
    <Title size={46}>O que a Homy <span className="text-accent">está contratando.</span></Title>
    <div className="grid flex-1 grid-cols-2 items-center gap-8">
      <div className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-5 shadow-card"><Pill>Meus Fornecedores</Pill><Check b="Homologação e monitoramento de +500 fornecedores." d="Matéria-prima, embalagem, consumo e serviço. Requisitos por categoria, prazos e alertas por documento." /></div>
        <div className="rounded-lg border border-border bg-card p-5 shadow-card"><Pill>Meus Documentos</Pill><Check b="Gestão eletrônica de documentos (GED)." d="Lista mestra, fluxo de criação, revisão e aprovação, controle de versões e vencimento de licenças." /></div>
        <div className="rounded-lg border border-border bg-card p-5 shadow-card"><Pill>Meus Processos</Pill><Check b="Homologação, RNC e automações." d="Etapas para a equipe interna e para o fornecedor." /></div>
      </div>
      <div className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-5 shadow-card">
          <Pill>Serviços especializados</Pill>
          <Check b="Implantação guiada" />
          <Check b="Onboarding dos fornecedores" d="Convite, treinamento inicial e acompanhamento até o primeiro envio." />
          <Check b="Suporte aos fornecedores" />
        </div>
        <div className="rounded-lg bg-primary p-6">
          <Pill dark>Acessos</Pill>
          <p className="mt-4 flex gap-2 text-[18px] text-primary-foreground"><CheckCircle2 size={20} className="shrink-0 text-accent-glow" />15 usuários da equipe Homy, sendo 1 incluso</p>
          <p className="mt-2 flex gap-2 text-[18px] text-primary-foreground"><CheckCircle2 size={20} className="shrink-0 text-accent-glow" />Acesso gratuito para todos os fornecedores</p>
        </div>
      </div>
    </div>
  </Slide>
);

const S08 = () => (
  <Slide n={8} decor={<LightEcho side="left" />}>
    <Header n="04" label="Como o fornecedor participa" />
    <Title size={46}>O fornecedor faz a parte dele, <span className="text-accent">com apoio.</span></Title>
    <div className="grid flex-1 grid-cols-[1fr_600px] items-center gap-12">
      <div className="space-y-3">
        {(["Recebe o convite e cria a conta, sem custo.", "Vê exatamente o que a Homy pede.", "Envia certidões, licenças e documentos e acompanha o status.", "A MyTS avisa antes de algum documento vencer.", "A Homy valida."] as const).map((t, i) => (
          <div key={t} className="flex items-center gap-5 rounded-lg border border-border bg-card px-6 py-3.5 shadow-card">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent font-display text-[19px] font-bold text-accent-foreground">{i + 1}</span>
            <span className="text-[20px] font-semibold text-foreground">{t}</span>
          </div>
        ))}
        <div className="flex items-center gap-4 rounded-lg border border-accent/25 bg-accent/10 px-6 py-4">
          <MessageCircle size={24} className="shrink-0 text-accent" />
          <p className="text-[18px] leading-[1.4] text-foreground"><b>Fornecedor com dificuldade?</b> O suporte da MyTS atende direto por WhatsApp e e-mail.</p>
        </div>
      </div>
      <Window title="MyTS · Meus Fornecedores">
        <div className="border-b border-border bg-secondary/60 px-6 py-3">
          <span className="flex w-fit items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-4 py-1.5 text-[14px] font-bold text-accent"><Layers size={15} />Categoria: todas<i className="ml-1 text-[11px]">▾</i></span>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-3 gap-3">{[["512", "fornecedores"], ["15", "usuários Homy"], ["23", "vencem em 30 dias"]].map(([v, l], i) => <div key={l} className={`rounded-lg px-4 py-3 ${i === 1 ? "bg-accent/10" : "bg-secondary"}`}><strong className="block text-[30px] leading-none text-foreground">{v}</strong><span className="mt-2 block text-[14px] text-muted-foreground">{l}</span></div>)}</div>
          <div className="mt-4">
            {([["Solventes do Vale", "Matéria-prima", 100, "Em dia", "success"], ["Embalagens Paulista", "Embalagem", 70, "Pendente", "accent"], ["Transportes Rota", "Serviço", 40, "Certidão vencida", "destructive"], ["Papelaria Central", "Consumo", 100, "Em dia", "success"]] as const).map(([n, c, v, s, tone]) => (
              <div key={n} className="grid grid-cols-[1fr_120px_150px] items-center gap-3 border-b border-border py-3">
                <div><p className="text-[16px] font-bold text-foreground">{n}</p><p className="text-[13px] text-muted-foreground">{c}</p></div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary"><div className={`h-full ${tone === "success" ? "bg-success" : tone === "destructive" ? "bg-destructive" : "bg-accent"}`} style={{ width: `${v}%` }} /></div>
                <span className={`justify-self-end rounded-full px-3 py-1 text-[13px] font-bold ${tone === "success" ? "bg-success/10 text-success" : tone === "destructive" ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"}`}>{s}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-muted-foreground">Tela ilustrativa · nomes fictícios</p>
        </div>
      </Window>
    </div>
  </Slide>
);

const S09 = () => (
  <Slide n={9} decor={<LightEcho />}>
    <Header n="04" label="Como a Qualidade usa o Meus Documentos" />
    <Title size={46}>A lista mestra, <span className="text-accent">pronta para a auditoria.</span></Title>
    <div className="grid flex-1 grid-cols-[1fr_580px] items-center gap-12">
      <div className="grid grid-cols-2 gap-4">
        <Card icon={Workflow} t="Fluxo do jeito da Homy" d="O padrão é criação → revisão → aprovação. Vocês mudam etapas e pessoas." />
        <Card icon={PenLine} t="Revisão com devolutiva" d="O revisor devolve ao criador apontando o que alterar. Tudo fica registrado." />
        <Card icon={UserCheck} t="Parceiro externo no fluxo" d="Uma empresa parceira pode revisar um documento, com usuário e senha próprios." />
        <Card icon={Archive} t="Versões à mão" d="Justificativas de cada revisão e versões anteriores disponíveis para a auditoria." />
        <div className="col-span-2"><Card icon={Mail} t="Aviso por e-mail, sempre" d="Todo alerta da MyTS também chega por e-mail." /></div>
      </div>
      <Window title="MyTS · Meus Documentos · POP 014">
        <div className="p-6">
          <div className="flex items-center justify-between"><div><p className="text-[18px] font-bold text-foreground">POP 014 · Recebimento de matéria-prima</p><p className="text-[14px] text-muted-foreground">Lista mestra · Qualidade</p></div><span className="rounded-full bg-accent/10 px-3 py-1 text-[13px] font-bold text-accent">Rev. 04 em revisão</span></div>
          <div className="mt-6 flex items-center justify-between">
            {[["Criação", "Denise", "done"], ["Revisão", "Parceiro externo", "now"], ["Aprovação", "Gerência", "next"]].map(([s, w, st], i) => (
              <div key={s} className="flex flex-1 items-center">
                <div className="flex flex-col items-center text-center">
                  <span className={`grid size-12 place-items-center rounded-full ${st === "done" ? "bg-success text-primary-foreground" : st === "now" ? "bg-accent text-accent-foreground" : "bg-secondary text-muted-foreground"}`}>{st === "done" ? <CheckCircle2 size={22} /> : i + 1}</span>
                  <p className="mt-2 text-[15px] font-bold text-foreground">{s}</p><p className="text-[12px] text-muted-foreground">{w}</p>
                </div>
                {i < 2 && <div className="mx-2 h-0.5 flex-1 bg-border" />}
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-lg border border-accent/25 bg-accent/5 p-4 text-[15px]"><b className="text-foreground">Devolutiva do revisor:</b> <span className="text-muted-foreground">ajustar item 5.2 — incluir conferência do laudo.</span></div>
          <div className="mt-4 space-y-2">{[["Rev. 03", "Atualização de responsáveis", "12/03/2026"], ["Rev. 02", "Novo fornecedor homologado", "04/09/2025"]].map(([r, j, d]) => <div key={r} className="flex items-center gap-3 rounded-lg bg-secondary px-4 py-2.5 text-[14px]"><History size={15} className="text-accent" /><b className="text-foreground">{r}</b><span className="flex-1 text-muted-foreground">{j}</span><span className="text-muted-foreground">{d}</span></div>)}</div>
        </div>
      </Window>
    </div>
  </Slide>
);

const S10 = () => (
  <Slide n={10} dark decor={<DarkEcho />}>
    <Header n="05" label="O que vem em 2027" dark />
    <Title dark size={52}>A partir de março, <span className="text-accent-glow">menos trabalho manual.</span></Title>
    <div className="flex flex-1 flex-col justify-center gap-8">
      <div className="grid grid-cols-3 gap-6">
        {([[Bot, "Validação por IA", "A IA confere o documento enviado pelo fornecedor. Vocês decidem se ligam ou não."], [Search, "Busca em bases públicas", "Certidões consultadas direto nas bases abertas, como Ministério da Fazenda e Ministério da Agricultura."], [Plug, "Integração com ERP", "Carga de fornecedores e informações via API, para ERPs com integração aberta."]] as const).map(([Icon, t, d]) => (
          <div key={t} className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.06] p-8">
            <span className="grid size-16 place-items-center rounded-xl bg-accent text-accent-foreground"><Icon size={30} /></span>
            <h3 className="mt-6 font-display text-[28px] font-bold text-primary-foreground">{t}</h3>
            <p className="mt-3 text-[19px] leading-[1.5] text-primary-foreground/75">{d}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto rounded-full border border-primary-foreground/15 px-6 py-2.5 text-[17px] text-primary-foreground/80">Recursos opcionais, contratados à parte. Valores definidos no lançamento.</p>
    </div>
  </Slide>
);

const S11 = () => (
  <Slide n={11} decor={<LightEcho />}>
    <Header n="06" label="Quem é a MyTS" />
    <div className="mt-2 grid flex-1 grid-cols-[1fr_540px] items-center gap-14">
      <div>
        <Title size={52}>My Trusted Source.<br /><span className="text-accent">Nascemos na indústria de alimentos.</span></Title>
        <p className="mt-5 max-w-[760px] text-[20px] leading-[1.5] text-foreground/75">A MyTS nasceu para resolver o que planilha e e-mail nunca deram conta: <b className="text-foreground">provar, todos os dias, que cada fornecedor está em dia.</b> Hoje, muitas empresas químicas já operam na MyTS.</p>
        <div className="mt-6 flex flex-wrap gap-3">{([[Building2, "+2.500 empresas ativas"], [MapPin, "Botucatu (BR) e Charlotte (EUA)"], [Globe2, "Presença em +20 países"], [GraduationCap, "Implantação guiada por especialistas"]] as const).map(([Icon, t]) => <span key={t} className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[16px] font-semibold text-foreground"><Icon size={18} className="text-accent" />{t}</span>)}</div>
        <p className="mt-7 text-[15px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}>Quem confia na MyTS</p>
        <div className="mt-4 grid grid-cols-6 gap-3">{commercialClients.slice(0, 6).map((c) => <div key={c.name} className="flex h-[72px] items-center justify-center rounded-lg border border-border bg-card px-3"><img src={c.src} alt={c.name} loading="eager" className="max-h-[44px] max-w-full object-contain" /></div>)}</div>
      </div>
      <div className="relative">
        <img src={labImg} alt="Especialista avaliando amostra em laboratório de qualidade" loading="eager" width={1280} height={960} className="h-[400px] w-full rounded-3xl object-cover" />
        <div className="absolute -bottom-12 -left-10 right-10 rounded-lg border-l-4 border-accent bg-card px-6 py-5 shadow-elegant">
          <p className="font-display text-[19px] font-semibold leading-[1.35] text-foreground">“Em duas semanas, já tínhamos todos os fornecedores cadastrados e as solicitações em andamento. O preço não foi uma questão, porque consegui mostrar para a diretoria o controle funcionando em poucos dias.”</p>
          <p className="mt-2 text-[15px] text-muted-foreground"><b className="text-foreground">Daiane</b> · Gerente de Compras, MMFoods</p>
        </div>
      </div>
    </div>
  </Slide>
);

const S12 = () => {
  const rows = [["Meus Fornecedores: homologação e monitoramento (até 600 fornecedores)", "R$ 1.200,00"], ["Meus Documentos: GED, lista mestra e licenças", "R$ 590,00"], ["Meus Processos: homologação, RNC e automações", "R$ 600,00"], ["14 acessos adicionais (15 no total, 1 incluso)", "R$ 420,00"], ["Condição para escopo completo", "− R$ 220,00"]];
  return (
    <Slide n={12} decor={<LightEcho />}>
      <Header n="07" label="Investimento · escopo completo" />
      <Title>Investimento.</Title>
      <div className="grid flex-1 grid-cols-[1fr_440px] items-center gap-8">
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-card">
          <div className="grid grid-cols-[1fr_200px] bg-primary px-7 py-3 text-[14px] font-bold uppercase text-primary-foreground" style={{ letterSpacing: "0.14em" }}><span>Item</span><span className="text-right">Valor mensal</span></div>
          {rows.map(([i, v], k) => <div key={i} className={`grid grid-cols-[1fr_200px] border-b border-border px-7 py-3 text-[19px] ${k === 4 ? "text-success" : "text-foreground"}`}><span>{i}</span><span className="text-right font-bold">{v}</span></div>)}
          <div className="grid grid-cols-[1fr_200px] items-center bg-accent/10 px-7 py-3.5"><b className="font-display text-[22px] text-foreground">Mensalidade</b><b className="text-right font-display text-[30px] text-accent">R$ 2.590,00</b></div>
          <div className="px-7 py-3 text-[16px] text-muted-foreground">Acesso gratuito para todos os fornecedores, sem custo adicional por fornecedor.</div>
        </div>
        <div className="space-y-4">
          <div className="rounded-lg bg-primary p-6"><p className="text-[15px] font-bold uppercase text-accent-glow" style={{ letterSpacing: "0.14em" }}>Implantação · pagamento único</p><p className="mt-2 font-display text-[48px] font-bold text-primary-foreground">R$ 3.500,00</p><p className="text-[15px] leading-[1.4] text-primary-foreground/75">Setup dos processos, estrutura de requisitos e onboarding dos fornecedores.</p></div>
          <div className="rounded-lg border border-border bg-card p-5 shadow-card"><Clock className="text-accent" /><p className="mt-2 text-[14px] text-muted-foreground">Validade da proposta</p><p className="font-display text-[24px] font-bold text-foreground">até 31/01/2027</p></div>
          <p className="text-[16px] leading-[1.5] text-muted-foreground">Para começar em janeiro, <b className="text-foreground">podemos ajustar as condições do primeiro trimestre.</b></p>
        </div>
      </div>
    </Slide>
  );
};

const S13 = () => (
  <Slide n={13} decor={<LightEcho side="left" />}>
    <Header n="07" label="Investimento · escopos separados" />
    <Title>Se preferir começar <span className="text-accent">por uma frente.</span></Title>
    <div className="flex flex-1 flex-col justify-center gap-6">
      <div className="grid grid-cols-2 gap-8">
        {([[FileText, "Qualidade", "Meus Documentos + Meus Processos", "8 usuários (1 incluso)", "R$ 1.400,00"], [Users, "Fornecedores", "Meus Fornecedores (até 600 fornecedores)", "7 usuários (1 incluso)", "R$ 1.380,00"]] as const).map(([Icon, t, m, u, v]) => (
          <div key={t} className="rounded-2xl border border-border bg-card p-8 shadow-card">
            <div className="flex items-center gap-4"><span className="grid size-14 place-items-center rounded-xl bg-accent/10 text-accent"><Icon size={28} /></span><h3 className="font-display text-[32px] font-bold text-foreground">{t}</h3></div>
            <Check b={m} /><Check b={u} />
            <div className="mt-6 flex items-end justify-between border-t border-border pt-5">
              <div><p className="text-[14px] text-muted-foreground">Mensalidade</p><p className="font-display text-[40px] font-bold text-accent">{v}<span className="text-[18px] text-muted-foreground">/mês</span></p></div>
              <div className="text-right"><p className="text-[14px] text-muted-foreground">Implantação</p><p className="font-display text-[24px] font-bold text-foreground">R$ 2.100,00</p></div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-4 rounded-lg bg-primary px-7 py-5">
        <Sparkles size={26} className="shrink-0 text-accent-glow" />
        <p className="text-[21px] text-primary-foreground">Contratando as duas frentes juntas, a Homy economiza <b className="text-accent-glow">R$ 190,00 por mês</b> e <b className="text-accent-glow">R$ 700,00 na implantação.</b></p>
      </div>
    </div>
  </Slide>
);

const S14 = () => (
  <Slide n={14} dark decor={<DarkEcho pos="-bottom-56 -right-32" size={520} />}>
    <Header n="07" label="Implantação" dark />
    <Title dark>Do aceite à operação, <span className="text-accent-glow">em 5 etapas.</span></Title>
    <div className="flex flex-1 flex-col justify-center gap-5">
      <div className="relative w-full">
        <div aria-hidden className="absolute left-[120px] right-[120px] top-[40px] h-1 rounded-full bg-gradient-accent" />
        <div className="grid grid-cols-5 gap-5">
        {([[Rocket, "Kickoff", "Objetivo, escopo, quem decide o quê e a cadência."], [Layers, "Setup", "Requisitos por categoria de fornecedor, fluxos da lista mestra e prazos de alerta."], [GraduationCap, "Treinamento", "Qualidade e Suprimentos aprendem a solicitar, revisar, aprovar e tratar pendências."], [Send, "Ativação", "Fornecedores convidados, treinados e enviando documentos."], [TrendingUp, "Operação assistida", "Ajustamos a jornada com base no uso real."]] as const).map(([Icon, t, d], i) => (
          <div key={t} className="flex flex-col items-center text-center">
            <span className={`relative grid size-[84px] place-items-center rounded-full ring-8 ring-primary ${i === 4 ? "bg-accent text-accent-foreground" : "bg-card text-accent"}`}><Icon size={34} /></span>
            <p className="mt-4 text-[14px] font-bold text-accent-glow" style={{ letterSpacing: "0.16em" }}>ETAPA {i + 1}</p>
            <h3 className="mt-1 font-display text-[24px] font-bold text-primary-foreground">{t}</h3>
            <p className="mt-2 rounded-lg border border-primary-foreground/10 bg-primary-foreground/[0.06] px-4 py-3 text-[16px] leading-[1.4] text-primary-foreground/75">{d}</p>
          </div>
        ))}
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-4 rounded-lg border border-primary-foreground/15 bg-primary-foreground/[0.06] px-6 py-4">
          <ClipboardCheck size={24} className="shrink-0 text-accent-glow" />
          <p className="text-[17px] leading-[1.4] text-primary-foreground/85"><b className="text-primary-foreground">O que precisamos da Homy:</b> um ponto focal, a lista de fornecedores com contato, os requisitos que vocês já cobram hoje e a lista mestra atual.</p>
        </div>
        <div className="flex items-center gap-4 rounded-lg bg-accent/20 px-6 py-4">
          <Database size={24} className="shrink-0 text-accent-glow" />
          <p className="text-[17px] leading-[1.4] text-primary-foreground/85"><b className="text-primary-foreground">+ 6h de consultoria</b> com um especialista MyTS para estruturar a base documental: tipologia, nomenclatura e o que entra como POP ou procedimento.</p>
        </div>
      </div>
    </div>
  </Slide>
);

const S15 = () => (
  <Slide n={15} decor={<LightEcho />}>
    <Header n="08" label="Condições gerais" />
    <Title>Condições gerais.</Title>
    <div className="grid flex-1 grid-cols-[580px_1fr] items-center gap-10">
      <div className="space-y-4">
        <div className="rounded-lg border border-border bg-card p-6 shadow-card">
          <div className="flex items-center gap-4">
            <span className="grid h-16 w-14 place-items-center rounded-lg bg-accent/10 text-accent"><FileText size={30} /></span>
            <div><Pill>CT04</Pill><h3 className="mt-2 font-display text-[21px] font-bold text-foreground">Termo de Aceite e Condições de Uso da MyTS</h3></div>
          </div>
          <p className="mt-4 text-[17px] leading-[1.5] text-muted-foreground">As cláusulas de pagamento, acesso, proteção de dados e uso estão no CT04, que faz parte desta proposta.</p>
          <div className="mt-4 flex flex-wrap gap-2">{["Pagamento", "Acesso", "Proteção de dados", "Uso"].map((t) => <span key={t} className="rounded-full bg-secondary px-3 py-1 text-[14px] font-bold text-foreground">{t}</span>)}</div>
        </div>
        <div className="rounded-lg border border-border bg-card p-6 shadow-card">
          <Pill>Suporte e dados</Pill>
          <p className="mt-3 text-[17px] leading-[1.5] text-muted-foreground">Suporte de segunda a sexta, em horário comercial, para a Homy e para os fornecedores, sem custo. Tabela de SLA enviada junto com o CT04.</p>
          <p className="mt-2 flex items-center gap-2 text-[17px] font-semibold text-foreground"><ShieldCheck size={19} className="text-accent" />Dados e documentos 100% em nuvem (AWS), com backup.</p>
        </div>
      </div>
      <div>
        <h3 className="font-display text-[26px] font-bold text-foreground">Logo após o aceite, a MyTS envia:</h3>
        <div className="mt-5 space-y-4">
          {["Cronograma de treinamento da equipe", "Estrutura dos requisitos na MyTS", "Próximos passos para o acesso dos fornecedores"].map((t, i) => (
            <div key={t} className="flex items-center gap-5 rounded-lg border border-border bg-card px-6 py-5 shadow-card">
              <span className="grid size-12 place-items-center rounded-full bg-accent font-display text-[20px] font-bold text-accent-foreground">{i + 1}</span>
              <span className="text-[21px] font-semibold text-foreground">{t}</span>
              <CheckCircle2 size={26} className="ml-auto text-success" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </Slide>
);

const S16 = () => (
  <Slide n={16} dark decor={<><Grid dark /><Glyph size={760} tone="light" opacity={0.05} className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" /></>}>
    <div className="flex items-center justify-between"><img src={mytsLogo} alt="MyTS" className="h-[44px] w-auto" style={{ filter: "brightness(0) invert(1)" }} /><Pill dark><Handshake size={18} className="mr-2" />Próximo passo</Pill></div>
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <ClientSeal size={96} />
      <h2 className="mt-8 max-w-[1200px] font-display text-[56px] font-bold leading-[1.08] text-primary-foreground">Licenças, fornecedores e documentos em um só lugar.<br /><span className="text-accent-glow">Fornecedor em dia e lista mestra pronta para a auditoria.</span></h2>
      <div className="mt-10 flex gap-4">
        <a href="mailto:andre.tanzi@myt-s.com" className="flex items-center gap-3 rounded-xl bg-accent px-6 py-4 text-[21px] font-bold text-accent-foreground"><Mail size={23} />andre.tanzi@myt-s.com</a>
        <span className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-6 py-4 text-[21px] font-bold text-primary-foreground"><Phone size={23} />(14) 99637-0596</span>
        <a href="https://myt-s.com" className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-6 py-4 text-[21px] font-bold text-primary-foreground"><Globe2 size={23} />myt-s.com</a>
      </div>
    </div>
  </Slide>
);

const PropostaHomy = () => {
  const print = usePrintMode();
  return (
    <main className="flex min-h-screen flex-col items-center bg-primary" style={{ padding: print ? 0 : "32px 0", gap: print ? 0 : 32, overflowX: "hidden" }}>
      <Helmet><title>Proposta Homy Química · MyTS</title><meta name="description" content="Proposta comercial e técnica MyTS para a Homy Química." /></Helmet>
      <style>{`html,body,#root{margin:0;padding:0;background:hsl(var(--primary))}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:1600px 900px landscape;margin:0}@media print{.no-print{display:none!important}.slide-frame{border-radius:0!important;break-after:page;page-break-after:always}}`}</style>
      {!print && <Button onClick={() => window.open(`${window.location.pathname}?print`, "_blank")} className="no-print fixed right-6 top-6 z-50 h-12 rounded-full bg-accent px-6 text-accent-foreground shadow-cta"><Download />Baixar PDF</Button>}
      {[S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14, S15, S16].map((C, i) => <C key={i} />)}
    </main>
  );
};

export default PropostaHomy;
