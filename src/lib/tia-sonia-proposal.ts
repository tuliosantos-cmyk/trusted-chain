export const tiaSoniaProposal = {
  client: "Tia Sônia",
  planName: "MyTS Pro",
  supplierCount: 190,
  userCount: 4,
  monthly: 2040,
  setup: 4080,
  processes: ["Homologação de fornecedores", "RNC de fornecedores"],
} as const;

export const tiaSoniaMonthlyTotal = tiaSoniaProposal.monthly;
export const tiaSoniaSetupTotal = tiaSoniaProposal.setup;

export const formatProposalBRL = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);
