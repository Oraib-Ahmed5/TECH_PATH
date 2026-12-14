import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { LearningJourneyProvider } from './context/LearningJourneyContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { MascotAssistant } from './components/MascotAssistant';
import { HomePage } from './pages/HomePage';
import { SpecializationPage } from './pages/SpecializationPage';
import { QrCodesPage } from './pages/QrCodesPage';
import { QuizPage } from './pages/QuizPage';
import { JourneyPage } from './pages/JourneyPage';
import { ComparePage } from './pages/ComparePage';
import { DictionaryPage } from './pages/DictionaryPage';
import { ChallengesPage } from './pages/ChallengesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CareerCenterPage } from './pages/CareerCenterPage';
import { TutorialsPage } from './pages/TutorialsPage';
import { CertificationsPage } from './pages/CertificationsPage';
import { StartHerePage } from './pages/StartHerePage';
import { CvBuilderPage } from './pages/CvBuilderPage';

export function App() {
  return (
    <LanguageProvider>
      <LearningJourneyProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-[#071426] text-[#F8FAFC]">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/qr-codes" element={<QrCodesPage />} />
                <Route path="/quiz" element={<QuizPage />} />
                <Route path="/journey" element={<JourneyPage />} />
                <Route path="/compare" element={<ComparePage />} />
                <Route path="/dictionary" element={<DictionaryPage />} />
                <Route path="/challenges" element={<ChallengesPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/career-center" element={<CareerCenterPage />} />
                <Route path="/tutorials" element={<TutorialsPage />} />
                <Route path="/certifications" element={<CertificationsPage />} />
                <Route path="/start-here" element={<StartHerePage />} />
                <Route path="/cv-builder" element={<CvBuilderPage />} />
                <Route path="/:slug" element={<SpecializationPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
            <BackToTop />
            <MascotAssistant />
          </div>
        </BrowserRouter>
      </LearningJourneyProvider>
    </LanguageProvider>
  );
}

export default App;
