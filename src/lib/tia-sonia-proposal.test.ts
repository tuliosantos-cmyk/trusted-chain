import { describe, expect, it } from "vitest";
import { tiaSoniaMonthlyTotal, tiaSoniaProposal, tiaSoniaSetupTotal } from "./tia-sonia-proposal";

describe("proposta comercial da Tia Sônia", () => {
  it("mantém o escopo de 190 fornecedores e 4 usuários", () => {
    expect(tiaSoniaProposal.supplierCount).toBe(190);
    expect(tiaSoniaProposal.userCount).toBe(4);
  });

  it("inclui homologação e RNC de fornecedores em Meus Processos", () => {
    expect(tiaSoniaProposal.processes).toEqual(["Homologação de fornecedores", "RNC de fornecedores"]);
  });

  it("soma R$ 1.080 do MyTS Pro e R$ 80 pelos 4 acessos", () => {
    expect(tiaSoniaProposal.planName).toBe("MyTS Pro");
    expect(tiaSoniaProposal.baseMonthly).toBe(1080);
    expect(tiaSoniaProposal.accessMonthly).toBe(80);
    expect(tiaSoniaMonthlyTotal).toBe(1160);
  });

  it("calcula a implantação como o dobro da mensalidade base: R$ 2.160", () => {
    expect(tiaSoniaSetupTotal).toBe(2160);
    expect(tiaSoniaSetupTotal).toBe(tiaSoniaProposal.baseMonthly * 2);
  });
});
