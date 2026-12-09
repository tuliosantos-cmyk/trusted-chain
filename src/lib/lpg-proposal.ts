export const lpgProposal = {
  client: "LPG Foods",
  contact: "Ana Carolina Pagliosa",
  planName: "MyTS Pro",
  supplierCount: 100,
  userCount: 3,
  baseMonthly: 1080,
  accessMonthly: 0,
  additionalAccessMonthly: 80,
  maxAccesses: 10,
  setupTotal: 2160,
  annualTotal: 12960,
  modules: ["Meus Fornecedores", "Meus Processos", "Meus Documentos"],
  processes: ["Homologação no padrão LPG", "RNC de fornecedores"],
  bonus: "Módulos de RNC e IQF (lançamento em 01/03/2027), com período de uso gratuito",
} as const;

export const lpgMonthlyTotal = lpgProposal.baseMonthly + lpgProposal.accessMonthly;

export const formatLpgBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

export const lpgSetupLabel = formatLpgBRL(lpgProposal.setupTotal);
