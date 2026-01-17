import Nav from './components/Nav';
import Hero from './components/Hero';
import RealityCheck from './components/RealityCheck';
import Pillars from './components/Pillars';
import Lab from './components/Lab';
import Standards from './components/Standards';
import Map from './components/Map';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-void text-steel">
      <Nav />
      <Hero />
      <RealityCheck />
      <Pillars />
      <Lab />
      <Standards />
      <Map />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
