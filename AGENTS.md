# Architecture decisions

- Keep commercial presentation metrics in a shared data module with concrete-value tests so commercial figures remain consistent and verifiable.
- Keep the commercial customer roster and dated press references in a dedicated evidence module; distinguish verified customers from pilots, proposals and partners to avoid misleading social proof.
- Render decorative MyTS marks as inline SVG from the trusted local asset, not URL masks, to preserve the silhouette in preview and print.
- Keep the Ralston pilot deck at `/apresentacao-implantacao-ralston` with a fixed 1600×900 print canvas and separately tested client figures so the dated report remains independently shareable.
- Keep Ralston presentation notes, video links and workload estimates in a separate story module; display presenter notes outside the slide canvas and exclude them from print to support a client-led presentation.

- Keep the English institutional deck at `/apresentacao-institucional` and the Portuguese duplicate at `/apresentacao-institucional-pt` so both language versions remain independently shareable.
- Keep the MDS implementation deck at `/apresentacao-implantacao-mds` as an independent 1600×900 presentation with print-ready slides.

- Keep the Zelopack implementation deck at `/apresentacao-implantacao-zelopack` as an independent 1600×900 presentation with print-ready slides.
- Keep the SDR training deck at `/treinamento-sdr` as an independent 1600×900 presentation with print-ready slides.
- Define SDR onboarding content separately from its visual layouts so grouped demonstration guides and full training slides share the same navigation and print frame.
- Use dedicated SDR visual layouts for channel guides, cadence grids, spoken scripts, detailed call steps, objection responses and client references to keep dense training content inside the fixed print canvas; split detailed explanations across slides rather than omitting content.
- Keep the MyTS 2.0 launch workshop at `/lancamento-myts-2` with a shared 1600×900 canvas and reusable visual layouts; derive phase definitions from the retained original script and separate source IDs from page numbering for readable continuations, while keeping live decisions in session state with explicit JSON import/export so workshop inputs are portable without implying server persistence.
- Keep the Catupiry commercial proposal at `/proposta-catupiry` as an independent 1600×900 deck with scoped client-brand styling.
- Keep client commercial proposals (Newsul at `/proposta-newsul`, Homy at `/proposta-homy`, Zelopack at `/proposta-zelopack`) as independent 1600×900 decks following the Catupiry MyTS-branded pattern.

- Keep the standard MyTS slide template catalog at `/apresentacao-padrao` as the reference set of reusable layouts for future decks and a presentation generator.
- Keep the Tia Sônia MyTS 2.0 sales deck at `/apresentacao-tia-sonia` as an independent 1600×900 deck; show speaker notes outside the slide canvas and exclude them from print so the PDF stays client-ready.
- Keep the Tia Sônia commercial proposal at `/proposta-tia-sonia` as an independent 1600×900 deck following the Homy MyTS-branded pattern, with client scope and pricing in a separately tested data module.
- Keep the LPG Foods commercial proposal at `/proposta-lpg` as an independent 1600×900 deck following the Tia Sônia pattern, with the standard MyTS proposal palette and client scope and pricing in a separately tested data module; represent supplier capacity separately from unknown client counts.
- Keep the internal All Hands commercial deck at `/all-hands-comercial-2026` as an independent 1600×900 deck with reported figures in a separately tested data module; scope its reference-palette highlight colours to the page so existing decks keep their look.
