export const tiaSoniaProposal = {
  client: "Tia Sônia",
  planName: "MyTS Pro",
  supplierCount: 190,
  userCount: 4,
  baseMonthly: 1080,
  accessMonthly: 80,
  processes: ["Homologação de fornecedores", "RNC de fornecedores"],
} as const;

export const tiaSoniaMonthlyTotal = tiaSoniaProposal.baseMonthly + tiaSoniaProposal.accessMonthly;
export const tiaSoniaSetupTotal = tiaSoniaProposal.baseMonthly * 2;

export const formatProposalBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
