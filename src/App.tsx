import React, { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Languages } from './components/Languages';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Download } from 'lucide-react';

export function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleDownloadResume = () => {
    // Direct link trigger for public folder resume
    const link = document.createElement('a');
    link.href = '/Professional_Resume_Naresh_V.pdf';
    link.download = 'Professional_Resume_Naresh_V.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show feedback toast
    setToastMessage('Downloading Naresh V Resume PDF...');
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#06080d] text-slate-100 relative selection:bg-cyan-500/30 selection:text-cyan-300">
      {/* Initial Professional Loading Screen */}
      <LoadingScreen />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 glass-card px-5 py-3.5 rounded-2xl border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center gap-3 shadow-2xl animate-in slide-in-from-bottom-5">
          <Download className="w-4 h-4 text-cyan-400 animate-bounce" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Navigation */}
      <Navbar onDownloadResume={handleDownloadResume} />

      {/* Main Content Sections */}
      <main>
        <Hero onDownloadResume={handleDownloadResume} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certifications />
        <Achievements />
        <Languages />
        <Contact onDownloadResume={handleDownloadResume} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
