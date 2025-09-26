import Header from './Header';
import VideoSection from './VideoSection';
import AboutSection from './AboutSection';
import ServicesSection from './ServicesSection';
import InfrastructureSection from './InfrastructureSection';
import CommitmentSection from './CommitmentSection';
import ValuesSection from './ValuesSection';
import MissionVisionSection from './MissionVisionSection';
import Footer from './Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <VideoSection />
      <AboutSection />
      <ServicesSection />
      <InfrastructureSection />
      <CommitmentSection />
      <ValuesSection />
      <MissionVisionSection />
      <Footer />
    </div>
  );
}

export default App;
