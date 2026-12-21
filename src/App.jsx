import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import PageTransition from "./components/PageTransition";

import HomePage from "./pages/HomePage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

import BeyondCode from "./beyondCode/BeyondCode";
import ReaderSection from "./beyondCode/ReaderSection";
import CreativeSection from "./beyondCode/CreativeSection";
import ObsessionSection from "./beyondCode/ObsessionSection";
import MusicSection from "./beyondCode/MusicSection";
import ComfortZoneSection from "./beyondCode/ComfortSection";
import FunFactsSection from "./beyondCode/FunFactsSection";
import MoodboardSection from "./beyondCode/MoodBoardSection";

function PortfolioShell({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0E0514] text-[#F9EDF1]">
      <div aria-hidden="true" className="noise-overlay" />
      <ScrollProgress />
      <CustomCursor />

      <PageTransition>
        <Routes>
          {/* Main Portfolio & Case Studies */}
          <Route
            path="/"
            element={
              <PortfolioShell>
                <HomePage />
              </PortfolioShell>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <PortfolioShell>
                <ProjectDetailPage />
              </PortfolioShell>
            }
          />

          {/* Beyond The Code Universe (preserved routes + fixed /comfort-zone) */}
          <Route path="/beyond-code" element={<BeyondCode />} />
          <Route path="/reader" element={<ReaderSection />} />
          <Route path="/creative" element={<CreativeSection />} />
          <Route path="/obsessions" element={<ObsessionSection />} />
          <Route path="/music" element={<MusicSection />} />
          <Route path="/comfort-zone" element={<ComfortZoneSection />} />
          <Route path="/fun-facts" element={<FunFactsSection />} />
          <Route path="/moodboard" element={<MoodboardSection />} />

          {/* Catch-all 404 */}
          <Route
            path="*"
            element={
              <PortfolioShell>
                <NotFoundPage />
              </PortfolioShell>
            }
          />
        </Routes>
      </PageTransition>
    </div>
  );
}
