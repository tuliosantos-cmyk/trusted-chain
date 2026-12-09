import { describe, expect, it } from "vitest";
import { lpgMonthlyTotal, lpgProposal, lpgSetupLabel } from "./lpg-proposal";

describe("proposta comercial da LPG Foods", () => {
  it("mantém o escopo de até 100 fornecedores e 3 acessos da Qualidade", () => {
    expect(lpgProposal.supplierCount).toBe(100);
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

  it("inclui o bônus de RNC e IQF com lançamento em 01/03/2027", () => {
    expect(lpgProposal.bonus).toContain("RNC e IQF");
    expect(lpgProposal.bonus).toContain("01/03/2027");
  });
});
