import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import Gallery from './components/Gallery';
import Contact from './components/Contact';

function App() {
  return (
    <div className="relative min-h-screen">
      <Navbar />
      <main>
        <Hero />
        
        <section className="section-padding bg-bg-offwhite">
          <div className="container grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80" 
                alt="Kaffee wird eingeschenkt" 
                className="w-full h-[500px] object-cover rounded-sm"
              />
              <div className="absolute -bottom-10 -right-10 bg-teal p-12 text-white hidden md:block">
                <span className="text-4xl font-serif text-gold block mb-2">8</span>
                <span className="text-xs uppercase tracking-widest opacity-70">Jahre<br />Röstkunst</span>
              </div>
            </div>
            <div>
              <span className="text-gold uppercase tracking-widest text-xs font-medium">Unsere Rösterei</span>
              <h2 className="text-4xl md:text-5xl text-teal mt-2 mb-8">Aroma, Handwerk und Berlin</h2>
              <p className="text-text-muted mb-6 leading-relaxed">
                Mitten in Berlin rösten wir kleine Chargen Specialty Coffee – transparent, nachhaltig und mit Liebe zum Detail.
                Von der Bohne bis zur Tasse begleitet dich unser Team durch Sorten aus aller Welt.
              </p>
              <p className="text-text-muted mb-10 leading-relaxed italic border-l-2 border-gold pl-6">
                „Guter Kaffee verbindet Menschen – bei uns findest du Raum zum Ankommen, Arbeiten und Genießen.“
              </p>
              <button className="btn-primary">Mehr erfahren</button>
            </div>
          </div>
        </section>

        <MenuSection />
        <Gallery />
        <Contact />
      </main>

      <footer className="bg-teal text-white py-20 pb-32 md:pb-20">
        <div className="container grid md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="md:col-span-1">
            <h3 className="text-2xl font-serif text-gold mb-6">Roasters Coffee</h3>
            <p className="text-sm opacity-60">Specialty Coffee in Berlin seit 2018.</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold mb-6">Navigation</h4>
            <ul className="text-sm space-y-3 opacity-80">
              <li>Start</li>
              <li>Kaffee</li>
              <li>Speisekarte</li>
              <li>Kontakt</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold mb-6">Folge uns</h4>
            <ul className="text-sm space-y-3 opacity-80">
              <li>Instagram</li>
              <li>Facebook</li>
              <li>TripAdvisor</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest text-gold mb-6">Newsletter</h4>
            <div className="flex border-b border-white/20 py-2">
              <input type="email" placeholder="Deine E-Mail" className="bg-transparent text-sm outline-none w-full" />
              <button className="text-gold uppercase text-[10px] tracking-widest font-bold">OK</button>
            </div>
          </div>
        </div>
        <div className="container mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest opacity-40">
          <p>© 2026 Roasters Coffee Berlin. Alle Rechte vorbehalten.</p>
          <p>Impressum | Datenschutz</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
