import { describe, expect, it } from "vitest";
import { allHands, fmt, usersForecastGain, usersGrowth } from "./all-hands-2026";

describe("All Hands Comercial 2026", () => {
  it("mantém a evolução da base de usuários: 1.892 → 2.148 → ~2.608", () => {
    expect(fmt(allHands.users.dec25)).toBe("1.892");
    expect(fmt(allHands.users.jun26)).toBe("2.148");
    expect(fmt(allHands.users.forecast)).toBe("2.608");
    expect(usersGrowth).toBe(256);
    expect(usersForecastGain).toBe(460);
  });

  it("mantém os números da Korin e da imprensa", () => {
    expect(allHands.korin.producers).toBe(38);
    expect(fmt(allHands.korin.visitors)).toBe("1.077");
    expect(allHands.korin.url).toBe("https://myt-s.com/korin/");
    expect(allHands.press.articles).toBe(74);
    expect(allHands.press.outlets).toBe(70);
  });

  it("mantém a meta de 206 clientes e 4.120 contas para 2027", () => {
    expect(allHands.plan2027.clientsTarget).toBe(206);
    expect(fmt(allHands.plan2027.accounts)).toBe("4.120");
  });
});
