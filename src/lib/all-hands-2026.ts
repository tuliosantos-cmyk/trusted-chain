/** Números do All Hands de dezembro de 2026 (Comercial), conforme o material de origem. */
export const allHands = {
  users: { dec25: 1892, jun26: 2148, forecast: 2608, incomingAccounts: 4 },
  korin: {
    producers: 38, fieldPeople: 116, visitors: 1077, mobileShare: 62,
    fromKorinSite: 331, fromMytsSite: 250, returning: 280, forms: 12, nextProducers: 32,
    launchArticles: 6, launchReach: "2,6 milhões", url: "https://myt-s.com/korin/",
  },
  services: {
    aval: { members: 13, selfAssessments: 90 },
    cvale: { managed: 147, audited: 22, selfAssessed: 15 },
    jornada: { tier1Suppliers: 130 },
  },
  content: { themes: 17 },
  press: { articles: 74, outlets: 70, reach: "22,9 mi", mediaValue: "R$ 6,3 mi" },
  /** Valores estimados a pedido do usuário (dez/2026), a confirmar com os dados reais. Material de origem: 12.278 impressões, 1.679 seguidores, 7.057 cliques, +3.200 envios. */
  channels: { estimated: true, linkedinImpressions: 85000, linkedinFollowers: 2400, adsClicks: 18500, adsCtr: "8,8%", emails: 12000, autoEmails: 90 },
  plan2027: { clientsTarget: 206, accounts: 4120 },
} as const;

export const usersGrowth = allHands.users.jun26 - allHands.users.dec25;
export const usersForecastGain = allHands.users.forecast - allHands.users.jun26;
export const fmt = (n: number) => n.toLocaleString("pt-BR");
