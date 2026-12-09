import { useLayoutEffect, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import {
  AlertTriangle, ArrowRight, BellRing, CalendarCheck, CheckCircle2, ClipboardCheck, Clock, Database, Download,
  FileSpreadsheet, FileText, FolderLock, Globe2, GraduationCap, Handshake, History, Layers, Mail,
  MapPin, MessageCircle, Phone, Rocket, Send, ShieldCheck, Smartphone, Sparkles, TrendingUp, UserCheck,
  Users, Workflow, Building2,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { commercialClients } from "@/lib/commercial-proof";
import { formatLpgBRL, lpgMonthlyTotal, lpgProposal, lpgSetupLabel } from "@/lib/lpg-proposal";
import mytsLogo from "@/assets/myts-logo.svg";
import mytsMark from "@/assets/myts-mark.svg?raw";
import labImg from "@/assets/catupiry/laticinio-qualidade.jpg";
import clientLogo from "@/assets/lpg/lpg-foods-logo.png.asset.json";

/* Proposta LPG Foods — padrão visual MyTS das propostas anteriores, com acentos da marca do cliente. */
const W = 1600;
const H = 900;
const P = 64;
const TOTAL = 14;
const CLIENT = lpgProposal.client;
const monthly = formatLpgBRL(lpgMonthlyTotal);

const brandStyle = {
  "--accent": "0 82% 34%",
  "--accent-foreground": "0 0% 100%",
  "--accent-glow": "39 88% 62%",
} as React.CSSProperties;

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
            <span>Proposta {CLIENT} · {String(n).padStart(2, "0")} / {String(TOTAL).padStart(2, "0")}</span>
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
const ClientSeal = ({ size = 56 }: { size?: number }) => (
  <span className="inline-flex shrink-0 items-center justify-center rounded-2xl border-2 border-accent/30 bg-card px-3 shadow-card" style={{ height: size, width: size * 1.45 }}>
    <img src={clientLogo.url} alt={CLIENT} loading="eager" className="h-[82%] w-full object-contain" />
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

const S01 = () => (
  <Slide n={1} dark decor={<><Grid dark /><div aria-hidden className="absolute -left-40 -top-40 size-[560px] rounded-full bg-accent/25 blur-[130px]" /><Glyph size={560} tone="glow" opacity={0.42} className="-right-[90px] top-[140px]" /></>}>
    <div className="flex items-center justify-between"><img src={mytsLogo} alt="MyTS" className="h-[44px] w-auto" style={{ filter: "brightness(0) invert(1)" }} /><Pill dark>Versão 1.0 · 09/12/2026</Pill></div>
    <div className="flex flex-1 flex-col justify-center">
      <p className="text-[22px] font-semibold uppercase text-accent-glow" style={{ letterSpacing: "0.16em" }}>Proposta comercial e técnica</p>
      <h1 className="mt-6 max-w-[1190px] font-display text-[65px] font-bold leading-[1.03] text-primary-foreground">Homologação e RNC de fornecedores, <span className="text-accent-glow">prontos para a certificação.</span></h1>
      <div className="mt-10 flex items-center gap-5">
        <ClientSeal size={80} />
        <div><p className="text-[16px] font-bold uppercase text-primary-foreground/60" style={{ letterSpacing: "0.14em" }}>Preparada para</p><p className="font-display text-[30px] font-bold text-primary-foreground">{CLIENT}</p></div>
        <span className="mx-4 h-12 w-px bg-primary-foreground/20" />
        <div><p className="text-[16px] font-bold uppercase text-primary-foreground/60" style={{ letterSpacing: "0.14em" }}>A/C</p><p className="text-[23px] font-semibold text-primary-foreground">{lpgProposal.contact}</p></div>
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
        <p className="mt-6 max-w-[480px] text-[21px] leading-[1.5] text-foreground/75">O essencial para a LPG decidir. Os detalhes de cada ponto vêm nos próximos slides.</p>
      </div>
      <div className="space-y-4">
        {([
          [Layers, "O quê", "Voltar a ter o controle de fornecedores e documentos num lugar só, agora com homologação por processo, RNC e gestão de documentos internos.", null],
          [Users, "Para quem", "Até 100 fornecedores, com acesso sem custo, e 3 acessos da Qualidade LPG.", null],
          [Sparkles, "Investimento · MyTS Pro", `${monthly}/mês + ${lpgSetupLabel} de implantação`, "Implantação em pagamento único. Sem cobrança de acesso extra para os 3 usuários."],
        ] as const).map(([Icon, label, main, sub]) => (
          <div key={label} className="flex items-center gap-5 rounded-lg border border-border bg-card px-6 py-4 shadow-card">
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent"><Icon size={24} /></span>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}>{label}</p>
              <p className="mt-0.5 text-[20px] font-semibold leading-[1.3] text-foreground">{main}</p>
              {sub && <p className="mt-1 text-[16px] leading-[1.35] text-muted-foreground">{sub}</p>}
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
    <Header n="—" label="Para a equipe da LPG" />
    <div className="mt-2 grid flex-1 grid-cols-[1fr_470px] items-center gap-14">
      <div>
        <Title size={47}>Quando o controle depende de uma pessoa, <span className="text-accent">ele sai junto com ela.</span></Title>
        <div className="mt-7 max-w-[850px] space-y-5 text-[21px] leading-[1.5] text-foreground/75">
          <p>A MyTS mantém a rotina da Qualidade LPG <b className="text-foreground">funcionando sozinha:</b> cobra fornecedores, avisa vencimentos e guarda o histórico.</p>
          <p>A operação continua organizada <b className="text-accent">independente de quem está na operação.</b></p>
        </div>
        <div className="mt-8 flex items-center gap-4 rounded-lg border border-accent/25 bg-accent/10 px-6 py-5">
          <Workflow size={30} className="shrink-0 text-accent" />
          <p className="text-[20px] font-semibold text-foreground">Pessoas podem mudar. <span className="text-accent">O processo e a memória ficam.</span></p>
        </div>
      </div>
      <div className="rounded-lg border border-border bg-card p-8 shadow-card">
        <p className="text-[15px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}>Seus contatos na MyTS</p>
        {[
          ["Comercial", "Túlio dos Santos", "Supervisor Comercial", "tulio.santos@myt-s.com", "(14) 99128-6962"],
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
      <Title dark size={62}>Uma proposta,<br /><span className="text-accent-glow">sete passos.</span></Title>
      <div className="grid gap-2.5">
        {["O que entendemos da LPG", "O que muda com a MyTS 2.0", "Escopo desta proposta", "Como funciona no dia a dia", "Quem é a MyTS", "Investimento e implantação", "Condições gerais"].map((t, i) => (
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
    <Header n="01" label="O que entendemos da LPG" />
    <Title size={48}>A rotina voltou para a planilha. <span className="text-accent">O risco, não.</span></Title>
    <div className="grid flex-1 grid-cols-[1fr_560px] items-center gap-12">
      <div className="grid grid-cols-2 gap-4">
        <Card icon={FileSpreadsheet} t="Voltou para a planilha" d="Depois da saída da 1.0, homologação e documentos voltaram para planilhas; o Sankhya não cobre esse controle." />
        <Card icon={UserCheck} t="Controle dependia de alguém" d="Sem cobrança automática, fornecedores e documentos venceram." />
        <Card icon={ShieldCheck} t="Fiscalização e certificação" d="Em 2027, será preciso provar o controle com histórico — não reconstruí-lo na véspera." />
        <Card icon={BellRing} t="Fornecedor que não responde" d="Notificação genérica parece spam, e a resposta acaba voltando por e-mail." />
      </div>
      <div className="flex flex-col justify-center">
        <Window title="Caixa de entrada · Qualidade LPG">
          {[["Compras", "Ana, cadê o laudo da Nova Embalagem?", true], ["Qualidade", "FW: fornecedores_vencidos.xlsx", false], ["Auditoria", "Evidência da homologação de 2025?", true]].map(([f, s, u]) => (
            <div key={String(s)} className="flex items-center gap-3 border-b border-border px-5 py-4 text-[16px]">
              <Mail size={17} className="shrink-0 text-muted-foreground" /><b className="w-[100px] shrink-0 text-foreground">{String(f)}</b>
              <span className="flex-1 truncate text-muted-foreground">{String(s)}</span>{u && <AlertTriangle size={17} className="shrink-0 text-destructive" />}
            </div>
          ))}
        </Window>
        <div className="mt-6 rounded-lg bg-primary px-6 py-5 shadow-elegant">
          <p className="font-display text-[23px] font-bold leading-[1.25] text-primary-foreground">Não é falta de esforço. <span className="text-accent-glow">O controle precisa voltar a funcionar sozinho.</span></p>
        </div>
      </div>
    </div>
  </Slide>
);

const S06 = () => (
  <Slide n={6} decor={<LightEcho side="left" />}>
    <Header n="02" label="O que muda com a MyTS 2.0" />
    <Title size={45} max={1370}>A rotina deixa de depender de memória, <span className="text-accent">planilha e cobrança manual.</span></Title>
    <div className="flex flex-1 flex-col justify-center gap-4">
      <div className="grid grid-cols-4 gap-4">
        <Card icon={UserCheck} t="Não depende de uma pessoa" d="Acesso da Qualidade, notificações e cobranças automáticas." />
        <Card icon={BellRing} t="Fornecedor reconhece a LPG" d="Notificação personalizada em frequência e conteúdo, com contexto claro." />
        <Card icon={CalendarCheck} t="Prazo sem surpresa" d="Cada etapa tem responsável, prazo e lembretes automáticos." />
        <Card icon={ShieldCheck} t="Decisão com critério" d="A homologação segue os requisitos definidos pela LPG." />
      </div>
      <div className="grid grid-cols-3 gap-4">
        <Card icon={Workflow} t="RNC com começo, meio e fim" d="Plano de ação, aprovação, retorno para ajuste e encerramento." />
        <Card icon={FolderLock} t="Documentos sob controle" d="Lista mestre, versões, licenças e compartilhamento seguro." />
        <Card icon={History} t="Histórico pronto para consultar" d="Envios, devolutivas, aprovações e evidências ligados ao fornecedor." />
      </div>
      <div className="flex items-center gap-5 rounded-lg border border-accent/25 bg-accent/10 px-7 py-4">
        <span className="flex shrink-0 items-center gap-3 rounded-lg bg-card px-4 py-2.5 text-[15px] text-foreground shadow-card"><BellRing size={18} className="text-accent" /><b>MyTS</b> · Há documentos vencendo. <u className="font-bold text-accent">Revisar pendências</u></span>
        <p className="font-display text-[20px] font-bold text-foreground">Pessoas podem mudar. <span className="text-accent">A rotina continua.</span></p>
      </div>
    </div>
  </Slide>
);

const ScopeCard = ({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children: React.ReactNode }) => (
  <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card">
    <span className="grid size-12 place-items-center rounded-lg bg-accent/10 text-accent"><Icon size={25} /></span>
    <h3 className="mt-4 font-display text-[26px] font-bold text-foreground">{title}</h3>
    <div className="mt-2 flex-1">{children}</div>
  </div>
);
const S07 = () => (
  <Slide n={7} decor={<LightEcho />}>
    <Header n="03" label="Escopo desta proposta" />
    <Title size={46}>O que a LPG <span className="text-accent">está contratando.</span></Title>
    <div className="flex flex-1 flex-col justify-center gap-5">
      <div className="grid grid-cols-3 gap-5">
        <ScopeCard icon={Layers} title="Meus Fornecedores">
          <p className="text-[18px] leading-[1.45] text-muted-foreground">Qualificação e monitoramento de <b className="text-foreground">até 100 fornecedores</b>, com histórico e documentos obsoletos preservados.</p>
          <Check b="Acesso sem custo" d="para todos os fornecedores." />
        </ScopeCard>
        <ScopeCard icon={Workflow} title="Meus Processos">
          <Check b="Homologação no padrão LPG" d="O resultado já alimenta o monitoramento." />
          <Check b="RNC de fornecedores" d="Aprovação do plano de ação e retorno para ajuste." />
        </ScopeCard>
        <ScopeCard icon={FileText} title="Meus Documentos">
          <p className="text-[18px] leading-[1.45] text-muted-foreground">Lista mestre, alvarás, licenças, versões e compartilhamento por <b className="text-foreground">link temporário.</b></p>
          <Check b="Documentos internos" d="centralizados e rastreáveis." />
        </ScopeCard>
      </div>
      <div className="grid grid-cols-[1fr_1.3fr] gap-5">
        <div className="flex items-center gap-5 rounded-lg bg-primary px-6 py-5">
          <Users size={30} className="shrink-0 text-accent-glow" />
          <div><p className="text-[14px] font-bold uppercase text-accent-glow" style={{ letterSpacing: "0.14em" }}>Acessos</p><p className="mt-1 text-[19px] font-semibold text-primary-foreground">3 acessos da Qualidade LPG</p><p className="text-[15px] text-primary-foreground/70">Podem ser e-mails genéricos da área.</p></div>
        </div>
        <div className="flex items-center gap-5 rounded-lg border border-border bg-card px-6 py-5 shadow-card">
          <GraduationCap size={30} className="shrink-0 text-accent" />
          <div><p className="text-[14px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}>Serviços especializados</p><p className="mt-1 text-[18px] font-semibold text-foreground">Implantação guiada, onboarding e suporte aos fornecedores.</p></div>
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
        {(["Recebe o convite e cria a conta, sem custo.", "Vê exatamente o que a LPG pede para a sua categoria.", "Envia documentos e questionários e acompanha o status.", "Responde devolutivas e tratativas de RNC no mesmo ambiente.", "A Qualidade LPG analisa, aprova e acompanha tudo."] as const).map((t, i) => (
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
          <div className="grid grid-cols-3 gap-3">{[["100", "fornecedores"], ["3", "acessos Qualidade"], ["12", "pendências ativas"]].map(([v, l], i) => <div key={l} className={`rounded-lg px-4 py-3 ${i === 1 ? "bg-accent/10" : "bg-secondary"}`}><strong className="block text-[30px] leading-none text-foreground">{v}</strong><span className="mt-2 block text-[14px] text-muted-foreground">{l}</span></div>)}</div>
          <div className="mt-4">
            {([["Nova Embalagem", "Embalagem", 70, "Em análise", "accent"], ["Ingredientes do Vale", "Ingrediente", 100, "Homologado", "success"], ["Logística Paulista", "Serviço", 55, "RNC aberta", "destructive"], ["Rótulos Brasil", "Embalagem", 100, "Homologado", "success"]] as const).map(([n, c, v, s, tone]) => (
              <div key={n} className="grid grid-cols-[1fr_120px_150px] items-center gap-3 border-b border-border py-3">
                <div><p className="text-[16px] font-bold text-foreground">{n}</p><p className="text-[13px] text-muted-foreground">{c}</p></div>
                <div className="h-2 overflow-hidden rounded-full bg-secondary"><div className={`h-full ${tone === "success" ? "bg-success" : tone === "destructive" ? "bg-destructive" : "bg-accent"}`} style={{ width: `${v}%` }} /></div>
                <span className={`justify-self-end rounded-full px-3 py-1 text-[13px] font-bold ${tone === "success" ? "bg-success/10 text-success" : tone === "destructive" ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"}`}>{s}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-[13px] text-muted-foreground">Tela ilustrativa · nomes e pendências fictícios</p>
        </div>
      </Window>
    </div>
  </Slide>
);

const FlowCard = ({ icon: Icon, title, subtitle, steps, tone = "accent" }: { icon: LucideIcon; title: string; subtitle: string; steps: readonly (readonly [string, string])[]; tone?: "accent" | "warning" }) => (
  <div className="rounded-2xl border border-border bg-card p-6 shadow-card">
    <div className="flex items-center gap-4">
      <span className={`grid size-12 place-items-center rounded-lg ${tone === "warning" ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"}`}><Icon size={25} /></span>
      <div><h3 className="font-display text-[27px] font-bold text-foreground">{title}</h3><p className="text-[15px] text-muted-foreground">{subtitle}</p></div>
    </div>
    <div className="mt-7 grid grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr] items-center">
      {steps.map(([t, d], i) => (
        <div key={t} className="contents">
          <div className={`flex h-[170px] flex-col items-center justify-center rounded-xl border px-2 text-center ${tone === "warning" ? "border-destructive/20 bg-destructive/5" : "border-accent/20 bg-accent/5"}`}>
            <span className={`grid size-9 place-items-center rounded-full font-display text-[17px] font-bold ${tone === "warning" ? "bg-destructive/15 text-destructive" : "bg-accent text-accent-foreground"}`}>{i + 1}</span>
            <p className="mt-3 text-[18px] font-bold leading-tight text-foreground">{t}</p><p className="mt-2 text-[13px] leading-[1.3] text-muted-foreground">{d}</p>
          </div>
          {i < steps.length - 1 && <ArrowRight size={21} className={`mx-auto ${tone === "warning" ? "text-destructive" : "text-accent"}`} />}
        </div>
      ))}
    </div>
  </div>
);

const S09 = () => (
  <Slide n={9} decor={<LightEcho />}>
    <Header n="04" label="Homologação e RNC na prática" />
    <Title size={46}>Dois processos. <span className="text-accent">Cada etapa no seu lugar.</span></Title>
    <div className="flex flex-1 flex-col justify-center gap-5">
      <div className="grid grid-cols-2 gap-6">
        <FlowCard icon={ClipboardCheck} title="Homologação" subtitle="O resultado alimenta o monitoramento" steps={[["Cadastro", "Dados do fornecedor"], ["Envio", "Documentos e questionário"], ["Análise", "Padrão e devolutiva LPG"], ["Decisão", "Homologar ou devolver"]]} />
        <FlowCard icon={AlertTriangle} title="RNC de fornecedor" subtitle="Do desvio à evidência de encerramento" tone="warning" steps={[["Abertura", "Desvio e evidências"], ["Plano de ação", "Causa e tratativa"], ["Aprovação", "Qualidade avalia"], ["Encerramento", "Histórico completo"]]} />
      </div>
      <div className="grid grid-cols-[1fr_1fr_1fr] gap-4">
        {[[Clock, "Prazo em cada etapa"], [UserCheck, "Responsável definido"], [BellRing, "Alertas e notificações"]].map(([Icon, t]) => {
          const I = Icon as LucideIcon;
          return <div key={String(t)} className="flex items-center justify-center gap-3 rounded-lg border border-border bg-card px-5 py-4 text-[19px] font-semibold text-foreground"><I size={23} className="text-accent" />{String(t)}</div>;
        })}
      </div>
      <p className="rounded-lg bg-primary px-6 py-4 text-center text-[18px] text-primary-foreground">Na 2.0 o fluxo vai e volta: se o plano de ação não for aprovado, <b className="text-accent-glow">volta para ajuste automaticamente.</b></p>
    </div>
  </Slide>
);

const S10 = () => (
  <Slide n={10} decor={<LightEcho />}>
    <Header n="05" label="Quem é a MyTS" />
    <div className="mt-2 grid flex-1 grid-cols-[1fr_540px] items-center gap-14">
      <div>
        <Title size={52}>My Trusted Source.<br /><span className="text-accent">Nascemos na indústria de alimentos.</span></Title>
        <p className="mt-5 max-w-[760px] text-[20px] leading-[1.5] text-foreground/75">A MyTS nasceu para resolver o que planilha e e-mail nunca deram conta: <b className="text-foreground">provar, todos os dias, que cada fornecedor está em dia.</b></p>
        <div className="mt-6 flex flex-wrap gap-3">{([[Building2, "+2.500 empresas ativas"], [MapPin, "Botucatu (BR) e Charlotte (EUA)"], [Globe2, "Presença em +20 países"], [GraduationCap, "Implantação guiada por especialistas"]] as const).map(([Icon, t]) => <span key={t} className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-[16px] font-semibold text-foreground"><Icon size={18} className="text-accent" />{t}</span>)}</div>
        <p className="mt-7 text-[15px] font-bold uppercase text-accent" style={{ letterSpacing: "0.14em" }}>Quem confia na MyTS</p>
        <div className="mt-4 grid grid-cols-6 gap-3">{commercialClients.slice(0, 6).map((c) => <div key={c.name} className="flex h-[72px] items-center justify-center rounded-lg border border-border bg-card px-3"><img src={c.src} alt={c.name} loading="eager" className="max-h-[44px] max-w-full object-contain" /></div>)}</div>
      </div>
      <div className="relative">
        <img src={labImg} alt="Especialista avaliando alimento em laboratório de qualidade" loading="eager" width={1280} height={960} className="h-[400px] w-full rounded-3xl object-cover" />
        <div className="absolute -bottom-12 -left-10 right-10 rounded-lg border-l-4 border-accent bg-card px-6 py-5 shadow-elegant">
          <p className="font-display text-[20px] font-semibold leading-[1.35] text-foreground">“Já conhecemos a LPG: vocês operaram na 1.0. A 2.0 foi reconstruída a partir de feedbacks como os seus.”</p>
          <p className="mt-2 text-[15px] text-muted-foreground"><b className="text-foreground">MyTS 2.0</b> · Uma nova experiência para a Qualidade LPG</p>
        </div>
      </div>
    </div>
  </Slide>
);

const S11 = () => (
  <Slide n={11} decor={<LightEcho />}>
    <Header n="06" label="Investimento" />
    <Title>Um plano completo <span className="text-accent">para a operação.</span></Title>
    <div className="grid flex-1 grid-cols-[1fr_480px] items-center gap-8">
      <div className="flex flex-col rounded-2xl border border-accent bg-card p-8 shadow-card">
        <div className="flex items-center gap-4"><span className="grid size-14 place-items-center rounded-xl bg-accent/10 text-accent"><Layers size={28} /></span><h3 className="font-display text-[36px] font-bold text-foreground">{lpgProposal.planName}</h3><Pill>Plano da proposta</Pill></div>
        <div className="mt-5 grid grid-cols-2 gap-x-8">
          <Check b="Meus Fornecedores" d="Até 100 fornecedores, sem custo de acesso." />
          <Check b="Meus Processos" d="Homologação e RNC de fornecedores." />
          <Check b="Meus Documentos" d="Lista mestre, alvarás, licenças e compartilhamento seguro." />
          <Check b="Automações e alertas" d="Prazos, responsáveis, devolutivas e notificações." />
          <Check b="3 acessos" d="Para a Qualidade LPG, sem cobrança extra." />
        </div>
        <div className="mt-7 flex items-end justify-between border-t border-border pt-5">
          <div><p className="text-[14px] text-muted-foreground">Mensalidade</p><p className="font-display text-[48px] font-bold text-accent">{monthly}<span className="text-[18px] text-muted-foreground">/mês</span></p><p className="mt-1 text-[13px] text-muted-foreground">3 acessos inclusos · acesso adicional: R$ 80,00/mês</p></div>
          <div className="text-right"><p className="text-[14px] text-muted-foreground">Implantação · pagamento único</p><p className="font-display text-[30px] font-bold text-foreground">{lpgSetupLabel}</p></div>
        </div>
      </div>
      <div className="space-y-4">
        <div className="rounded-lg bg-primary p-7"><Pill dark>Para a LPG</Pill><p className="mt-5 font-display text-[34px] font-bold leading-[1.15] text-primary-foreground">100 fornecedores.<br />3 acessos.<br /><span className="text-accent-glow">Controle completo.</span></p><p className="mt-5 text-[17px] leading-[1.45] text-primary-foreground/75">Homologação, RNC e documentos internos em uma única operação.</p></div>
        <div className="rounded-lg border border-border bg-card p-5 shadow-card"><Pill>Implantação guiada</Pill><p className="mt-2 text-[16px] leading-[1.4] text-muted-foreground">Setup, treinamento da equipe, reaproveitamento do acervo e operação assistida.</p></div>
        <div className="flex items-center gap-3 rounded-lg border border-accent/25 bg-accent/10 p-5"><Sparkles size={24} className="shrink-0 text-accent" /><p className="text-[16px] leading-[1.4] text-foreground"><b>Bônus:</b> {lpgProposal.bonus}.</p></div>
      </div>
    </div>
  </Slide>
);

const S12 = () => (
  <Slide n={12} dark decor={<DarkEcho pos="-bottom-56 -right-32" size={520} />}>
    <Header n="06" label="Implantação" dark />
    <div className="flex items-end justify-between gap-8">
      <Title dark size={46}>Do aceite à operação, <span className="text-accent-glow">em 5 etapas.</span></Title>
      <div className="mb-1 flex shrink-0 gap-3">
        <span className="flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.06] px-4 py-2 text-[15px] font-semibold text-primary-foreground"><CalendarCheck size={18} className="text-accent-glow" />Início em janeiro</span>
        <span className="flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/[0.06] px-4 py-2 text-[15px] font-semibold text-primary-foreground"><Smartphone size={18} className="text-accent-glow" />App móvel, inclusive offline, em fevereiro</span>
      </div>
    </div>
    <div className="flex flex-1 flex-col justify-center gap-5">
      <div className="relative w-full">
        <div aria-hidden className="absolute left-[120px] right-[120px] top-[40px] h-1 rounded-full bg-gradient-accent" />
        <div className="grid grid-cols-5 gap-5">
        {([[Rocket, "Kickoff", "Objetivo, escopo, responsáveis e cadência."], [Layers, "Setup", "Padrão de homologação LPG, fluxo de RNC e base de até 100 fornecedores."], [GraduationCap, "Treinamento", "Qualidade aprende a analisar, aprovar, abrir e tratar RNC."], [Send, "Ativação", "Fornecedores convidados, orientados e enviando documentos."], [TrendingUp, "Operação assistida", "Ajustamos a jornada com base no uso real."]] as const).map(([Icon, t, d], i) => (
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
          <p className="text-[17px] leading-[1.4] text-primary-foreground/85"><b className="text-primary-foreground">O que precisamos da LPG:</b> a lista de fornecedores com contato, o padrão de homologação LPG e o fluxo de RNC atual.</p>
        </div>
        <div className="flex items-center gap-4 rounded-lg bg-accent/20 px-6 py-4">
          <Database size={24} className="shrink-0 text-accent-glow" />
          <p className="text-[17px] leading-[1.4] text-primary-foreground/85"><b className="text-primary-foreground">Carga do acervo:</b> reutilizamos o que já está na antiga base 1.0 e nas planilhas atuais.</p>
        </div>
      </div>
    </div>
  </Slide>
);

const S13 = () => (
  <Slide n={13} decor={<LightEcho />}>
    <Header n="07" label="Condições gerais" />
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
          <p className="mt-3 text-[17px] leading-[1.5] text-muted-foreground">Suporte de segunda a sexta, em horário comercial, para a LPG e para os fornecedores, sem custo. Tabela de SLA enviada junto com o CT04.</p>
          <p className="mt-2 flex items-center gap-2 text-[17px] font-semibold text-foreground"><ShieldCheck size={19} className="text-accent" />Dados e documentos 100% em nuvem (AWS), com backup.</p>
        </div>
      </div>
      <div>
        <h3 className="font-display text-[26px] font-bold text-foreground">Logo após o aceite, a MyTS envia:</h3>
        <div className="mt-5 space-y-4">
          {["Cronograma de treinamento da equipe", "Estrutura dos requisitos e fluxos na MyTS", "Próximos passos para o acesso dos fornecedores"].map((t, i) => (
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

const S14 = () => (
  <Slide n={14} dark decor={<><Grid dark /><Glyph size={760} tone="light" opacity={0.05} className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" /></>}>
    <div className="flex items-center justify-between"><img src={mytsLogo} alt="MyTS" className="h-[44px] w-auto" style={{ filter: "brightness(0) invert(1)" }} /><Pill dark><Handshake size={18} className="mr-2" />Próximo passo</Pill></div>
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <ClientSeal size={96} />
      <h2 className="mt-7 max-w-[1330px] font-display text-[48px] font-bold leading-[1.1] text-primary-foreground">Fornecedores em dia antes da fiscalização.<br /><span className="text-accent-glow">Homologação com critério. RNC com encerramento. Documentos sob controle.</span></h2>
      <div className="mt-9 flex gap-4">
        <a href="mailto:tulio.santos@myt-s.com" className="flex items-center gap-3 rounded-xl bg-accent px-6 py-4 text-[21px] font-bold text-accent-foreground"><Mail size={23} />tulio.santos@myt-s.com</a>
        <a href="https://wa.me/5514991286962" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-6 py-4 text-[21px] font-bold text-primary-foreground"><Phone size={23} />(14) 99128-6962</a>
        <a href="https://myt-s.com" className="flex items-center gap-3 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 px-6 py-4 text-[21px] font-bold text-primary-foreground"><Globe2 size={23} />myt-s.com</a>
      </div>
      <p className="mt-5 text-[18px] text-primary-foreground/60">Túlio dos Santos · Supervisor Comercial</p>
    </div>
  </Slide>
);

const PropostaLpg = () => {
  const print = usePrintMode();
  return (
    <main className="flex min-h-screen flex-col items-center bg-primary" style={{ ...brandStyle, padding: print ? 0 : "32px 0", gap: print ? 0 : 32, overflowX: "hidden" }}>
      <Helmet><title>Proposta LPG Foods · MyTS</title><meta name="description" content="Proposta comercial e técnica MyTS para a LPG Foods: até 100 fornecedores, homologação, RNC e gestão de documentos." /></Helmet>
      <style>{`html,body,#root{margin:0;padding:0;background:hsl(var(--primary))}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}@page{size:1600px 900px landscape;margin:0}@media print{.no-print{display:none!important}.slide-frame{border-radius:0!important;break-after:page;page-break-after:always}}`}</style>
      {!print && <Button onClick={() => window.open(`${window.location.pathname}?print`, "_blank")} className="no-print fixed right-6 top-6 z-50 h-12 rounded-full bg-accent px-6 text-accent-foreground shadow-cta"><Download />Baixar PDF</Button>}
      {[S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11, S12, S13, S14].map((C, i) => <C key={i} />)}
    </main>
  );
};

export default PropostaLpg;
