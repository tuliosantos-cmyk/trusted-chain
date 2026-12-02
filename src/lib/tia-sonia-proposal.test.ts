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

  it("usa o MyTS Pro com mensalidade de R$ 2.040", () => {
    expect(tiaSoniaProposal.planName).toBe("MyTS Pro");
    expect(tiaSoniaMonthlyTotal).toBe(2040);
  });

  it("mantém a implantação do plano em R$ 4.080", () => {
    expect(tiaSoniaSetupTotal).toBe(4080);
  });
});
