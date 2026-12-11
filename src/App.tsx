import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import WebinarV7 from "./pages/WebinarV7.tsx";
import JornadaAutonomia from "./pages/JornadaAutonomia.tsx";
import FsscV7 from "./pages/FsscV7.tsx";
import Korin360 from "./pages/Korin360.tsx";
import MyTS360 from "./pages/MyTS360.tsx";
import MytsPassaporte from "./pages/MytsPassaporte.tsx";
import Iso19011 from "./pages/Iso19011.tsx";
import Fssc22000V7 from "./pages/Fssc22000V7.tsx";
import GestaoFornecedores from "./pages/GestaoFornecedores.tsx";
import HomologacaoFornecedores from "./pages/HomologacaoFornecedores.tsx";
import ApresentacaoComercial from "./pages/ApresentacaoComercial.tsx";
import MaterialComercial from "./pages/MaterialComercial.tsx";
import ApresentacaoPadrao from "./pages/ApresentacaoPadrao.tsx";
import LancamentoMyts2 from "./pages/LancamentoMyts2.tsx";
import ApresentacaoImplantacaoRalston from "./pages/ApresentacaoImplantacaoRalston.tsx";
import PropostaCatupiry from "./pages/PropostaCatupiry.tsx";
import PropostaNewsul from "./pages/PropostaNewsul.tsx";
import PropostaHomy from "./pages/PropostaHomy.tsx";
import PropostaZelopack from "./pages/PropostaZelopack.tsx";
import ApresentacaoTiaSonia from "./pages/ApresentacaoTiaSonia.tsx";
import PropostaTiaSonia from "./pages/PropostaTiaSonia.tsx";
import PropostaLpg from "./pages/PropostaLpg.tsx";
import AllHandsComercial2026 from "./pages/AllHandsComercial2026.tsx";
import ApresentacaoInstitucional from "./pages/ApresentacaoInstitucional.tsx";
import ApresentacaoInstitucionalPt from "./pages/ApresentacaoInstitucionalPt.tsx";
import ApresentacaoImplantacaoMds from "./pages/ApresentacaoImplantacaoMds.tsx";
import ApresentacaoImplantacaoZelopack from "./pages/ApresentacaoImplantacaoZelopack.tsx";
import TreinamentoSdr from "./pages/TreinamentoSdr.tsx";
import AdsAssets from "./pages/AdsAssets.tsx";
import VideosAds from "./pages/VideosAds.tsx";
import VideosJornada from "./pages/VideosJornada.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <Helmet><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;600;700;800&family=Lato:wght@300;400;700;900&display=swap" /></Helmet>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/webinar-v7" element={<WebinarV7 />} />
            <Route path="/jornada-autonomia" element={<JornadaAutonomia />} />
            <Route path="/fssc-v7" element={<FsscV7 />} />
            <Route path="/korin-360" element={<Korin360 />} />
            <Route path="/myts-360" element={<MyTS360 />} />
            <Route path="/myts-passaporte" element={<MytsPassaporte />} />
            <Route path="/iso-19011" element={<Iso19011 />} />
            <Route path="/fssc-22000-v7" element={<Fssc22000V7 />} />
            <Route path="/gestao-de-fornecedores" element={<GestaoFornecedores />} />
            <Route path="/homologacao-de-fornecedores" element={<HomologacaoFornecedores />} />
            <Route path="/apresentacao-comercial" element={<ApresentacaoComercial />} />
            <Route path="/material-comercial" element={<MaterialComercial />} />
            <Route path="/apresentacao-padrao" element={<ApresentacaoPadrao />} />
            <Route path="/lancamento-myts-2" element={<LancamentoMyts2 />} />
            <Route path="/proposta-catupiry" element={<PropostaCatupiry />} />
            <Route path="/proposta-newsul" element={<PropostaNewsul />} />
            <Route path="/proposta-homy" element={<PropostaHomy />} />
            <Route path="/proposta-zelopack" element={<PropostaZelopack />} />
            <Route path="/apresentacao-tia-sonia" element={<ApresentacaoTiaSonia />} />
            <Route path="/proposta-tia-sonia" element={<PropostaTiaSonia />} />
            <Route path="/proposta-lpg" element={<PropostaLpg />} />
            <Route path="/all-hands-comercial-2026" element={<AllHandsComercial2026 />} />
            <Route path="/apresentacao-implantacao-ralston" element={<ApresentacaoImplantacaoRalston />} />
            <Route path="/apresentacao-institucional" element={<ApresentacaoInstitucional />} />
            <Route path="/apresentacao-institucional-pt" element={<ApresentacaoInstitucionalPt />} />
            <Route path="/apresentacao-implantacao-mds" element={<ApresentacaoImplantacaoMds />} />
            <Route path="/apresentacao-implantacao-zelopack" element={<ApresentacaoImplantacaoZelopack />} />
            <Route path="/treinamento-sdr" element={<TreinamentoSdr />} />
            <Route path="/ads-assets" element={<AdsAssets />} />
            <Route path="/videos-ads" element={<VideosAds />} />
            <Route path="/videos-jornada" element={<VideosJornada />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
