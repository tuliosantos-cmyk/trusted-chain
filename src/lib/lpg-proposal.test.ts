import { describe, expect, it } from "vitest";
import { lpgMonthlyTotal, lpgProposal, lpgSetupLabel } from "./lpg-proposal";

describe("proposta comercial da LPG Foods", () => {
  it("permite até 200 fornecedores no plano, sem afirmar a quantidade real da LPG", () => {
    expect(lpgProposal.supplierLimit).toBe(200);
    expect(lpgProposal).not.toHaveProperty("supplierCount");
  });

  it("inclui 3 acessos", () => {
    expect(lpgProposal.userCount).toBe(3);
  });

  it("inclui fornecedores, homologação, RNC e documentos internos", () => {
    expect(lpgProposal.modules).toEqual(["Meus Fornecedores", "Meus Processos", "Meus Documentos"]);
    expect(lpgProposal.processes).toEqual(["Homologação no padrão LPG", "RNC de fornecedores"]);
  });

  it("mantém o MyTS Pro em R$ 1.080 sem cobrança adicional pelos 3 acessos inclusos", () => {
    expect(lpgProposal.planName).toBe("MyTS Pro");
    expect(lpgProposal.baseMonthly).toBe(1080);
    expect(lpgProposal.accessMonthly).toBe(0);
    expect(lpgMonthlyTotal).toBe(1080);
  });

  it("calcula a implantação como duas mensalidades base: R$ 2.160", () => {
    expect(lpgProposal.setupTotal).toBe(2160);
    expect(lpgProposal.setupTotal).toBe(lpgProposal.baseMonthly * 2);
    expect(lpgSetupLabel.replace(/\u00a0/g, " ")).toBe("R$ 2.160,00");
  });

  it("cobra R$ 80 por acesso adicional, até o limite de 10 acessos", () => {
    expect(lpgProposal.additionalAccessMonthly).toBe(80);
    expect(lpgProposal.maxAccesses).toBe(10);
  });

  it("mantém o anual em R$ 12.960, sem desconto", () => {
    expect(lpgProposal.annualTotal).toBe(12960);
    expect(lpgProposal.annualTotal).toBe(lpgProposal.baseMonthly * 12);
  });

});
