import React, { useEffect, useState } from 'react';
import { Clock, MapPin, Menu, Phone, Send, Star, X, Zap } from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = {
    omelets: [
      { id: 'O1', name: 'CLASSIC CHEESE', desc: 'Double egg with melted cheddar, caramelized onions, fresh toast.', price: '₹60' },
      { id: 'O2', name: 'SPICY FIREWORKS', desc: 'Jalapeños, bell peppers, crispy bacon, sharp cheddar.', price: '₹80' },
      { id: 'O3', name: 'TRIPLE CHEESE DREAM', desc: 'Cheddar, mozzarella, Swiss blend, fluffy center, herbs.', price: '₹95' },
    ],
    sandwiches: [
      { id: 'S1', name: 'ULTIMATE CLUB', desc: 'Triple stack: turkey, bacon, cheddar, tomato, crispy lettuce on toasted sourdough.', price: '₹110' },
      { id: 'S2', name: 'SMOKED CHICKEN SUPREME', desc: 'Slow-smoked chicken breast, aioli, caramelized onions, fresh arugula on artisan bread.', price: '₹140' },
      { id: 'S3', name: 'ROASTED VEGGIE STACK', desc: 'Grilled zucchini, roasted peppers, fresh mozzarella, pesto, on whole grain bread.', price: '₹120' },
    ]
  };

  return (
    <div className="min-h-screen bg-[#f7f2e8] text-[#111111] font-sans selection:bg-[#111111] selection:text-white">
      <div className="fixed inset-0 pointer-events-none opacity-[0.06] z-0 bg-[linear-gradient(rgba(17,17,17,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(17,17,17,0.04)_1px,transparent_1px)] bg-[size:28px_28px]"></div>
      <div className="fixed top-0 left-0 right-0 z-20 bg-[#111111] text-[#f7f2e8] border-b border-black/10">
        <div className="overflow-hidden whitespace-nowrap text-[10px] md:text-xs uppercase tracking-[0.5em] py-2">
          <div className="animate-[marquee_24s_linear_infinite] inline-flex gap-10">
            <span>Andy Warhol inspired visual system</span>
            <span>Fresh sandwiches</span>
            <span>Fluffy omelets</span>
            <span>Pop color blocks</span>
            <span>Made to order kiosk</span>
            <span>Andy Warhol inspired visual system</span>
            <span>Fresh sandwiches</span>
          </div>
        </div>
      </div>

      <nav className={`fixed top-10 w-full z-40 transition-all duration-300 ${scrolled ? 'bg-[#f7f2e8]/90 backdrop-blur-md border-b border-black/10 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.08)]' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3 uppercase tracking-[0.45em] text-[11px] md:text-xs font-semibold">
            <div className="grid grid-cols-2 gap-1 p-1 bg-[#111111] rotate-3 shadow-[8px_8px_0px_0px_rgba(17,17,17,1)]">
              <span className="w-3 h-3 bg-[#ff4d6d]"></span>
              <span className="w-3 h-3 bg-[#ffd60a]"></span>
              <span className="w-3 h-3 bg-[#06d6a0]"></span>
              <span className="w-3 h-3 bg-[#4cc9f0]"></span>
            </div>
            <div>
              <div className="text-[#111111]">Super Punchey</div>
              <div className="text-[10px] tracking-[0.35em] text-black/60">Sandwitch Kiosk</div>
            </div>
          </div>

          <div className="hidden md:flex gap-8 font-black uppercase tracking-[0.35em] text-[10px] lg:text-xs">
            <a href="#exhibit" className="hover:opacity-60 transition-opacity">Exhibit</a>
            <a href="#collection" className="hover:opacity-60 transition-opacity">Collection</a>
            <a href="#visit" className="hover:opacity-60 transition-opacity">Visit</a>
            <a href="#contact" className="hover:opacity-60 transition-opacity">Contact</a>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-[#111111] w-11 h-11 flex items-center justify-center border border-black/15 bg-white/70 backdrop-blur-sm" aria-label="Toggle menu">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-30 bg-[#f7f2e8]/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 font-black uppercase tracking-[0.35em] text-xl">
          <a href="#exhibit" onClick={() => setIsMenuOpen(false)}>Exhibit</a>
          <a href="#collection" onClick={() => setIsMenuOpen(false)}>Collection</a>
          <a href="#visit" onClick={() => setIsMenuOpen(false)}>Visit</a>
          <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>
      )}

      <main className="relative z-10 pt-28">
        <header id="exhibit" className="relative overflow-hidden">
          <div className="container mx-auto px-6 pb-16 lg:pb-24">
            <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8 items-end">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-3 px-4 py-2 border border-black/15 bg-white/80 shadow-[10px_10px_0px_0px_rgba(17,17,17,1)]">
                  <span className="w-3 h-3 bg-[#ff4d6d]"></span>
                  <span className="w-3 h-3 bg-[#ffd60a]"></span>
                  <span className="w-3 h-3 bg-[#06d6a0]"></span>
                  <span className="w-3 h-3 bg-[#4cc9f0]"></span>
                  <span className="text-[10px] tracking-[0.45em] uppercase">Prague-inspired pop lunch stop</span>
                </div>

                <p className="text-[11px] md:text-sm tracking-[0.65em] uppercase text-black/55">Chennai, India // 2026 // Sandwich kiosk</p>

                <h1 className="font-serif text-6xl sm:text-7xl lg:text-[7.5rem] leading-[0.88] tracking-[-0.06em] uppercase text-[#111111]">
                  Pop Art <br />
                  <span className="inline-block bg-[#ffd60a] px-3 py-1 -rotate-1">Sandwich</span> <br />
                  <span className="text-[#ff4d6d]">& Omelet</span>
                </h1>

                <p className="max-w-xl text-base md:text-lg leading-8 text-black/70 font-medium">
                  Super Punchey Sandwitch is a gallery-style kiosk for fresh sandwiches and fluffy omelets, designed with loud color blocks, sharp typography, and a playful editorial rhythm.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                  <a
                    href="tel:919094972360"
                    className="inline-flex items-center justify-center gap-3 bg-[#111111] text-[#f7f2e8] px-7 py-4 font-black uppercase tracking-[0.3em] text-xs md:text-sm shadow-[10px_10px_0px_0px_rgba(17,17,17,1)] hover:-translate-y-1 transition-transform"
                  >
                    <Phone size={18} /> Call to Order
                  </a>
                  <a
                    href="#collection"
                    className="inline-flex items-center justify-center gap-3 border border-black/15 bg-white/70 px-7 py-4 font-black uppercase tracking-[0.3em] text-xs md:text-sm hover:bg-white transition-colors"
                  >
                    Explore the Collection
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:gap-5">
                <div className="aspect-square p-5 flex flex-col justify-between text-[#111111] shadow-[10px_10px_0px_0px_rgba(17,17,17,1)] rotate-[-4deg]" style={{ backgroundImage: `url('/edited-photo%20(1).png')`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: '#ff4d6d', filter: 'brightness(1.05) contrast(1.08)' }}>
                  <span className="text-[10px] uppercase tracking-[0.45em] relative z-10">01</span>
                  <div className="relative z-10">
                    <p className="text-sm uppercase tracking-[0.35em]">Feature</p>
                    <p className="font-serif text-3xl leading-none mt-2">Fresh</p>
                  </div>
                </div>
                <div className="aspect-square p-5 flex flex-col justify-between shadow-[10px_10px_0px_0px_rgba(17,17,17,1)] rotate-[3deg] translate-y-6 relative overflow-hidden" style={{ backgroundImage: `url('/edited-photo.png')`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: '#ffd60a', filter: 'brightness(1.08) contrast(1.12)' }}>
                  <span className="text-[10px] uppercase tracking-[0.45em] relative z-10 text-[#111111]">02</span>
                  <div className="relative z-10 text-[#111111]">
                    <p className="text-sm uppercase tracking-[0.35em]">Service</p>
                    <p className="font-serif text-3xl leading-none mt-2">Fast</p>
                  </div>
                </div>
                <div className="aspect-square p-5 flex flex-col justify-between text-[#111111] shadow-[10px_10px_0px_0px_rgba(17,17,17,1)] rotate-[2deg] -translate-y-2" style={{ backgroundImage: `url('/edited-photo%20(2).png')`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: '#06d6a0', filter: 'brightness(1.05) contrast(1.08)' }}>
                  <span className="text-[10px] uppercase tracking-[0.45em] relative z-10">03</span>
                  <div className="relative z-10">
                    <p className="text-sm uppercase tracking-[0.35em]">Type</p>
                    <p className="font-serif text-3xl leading-none mt-2">Kiosk</p>
                  </div>
                </div>
                <div className="aspect-square p-5 flex flex-col justify-between text-[#111111] shadow-[10px_10px_0px_0px_rgba(17,17,17,1)] rotate-[-2deg] translate-y-4" style={{ backgroundImage: `url('/edited-photo%20(3).png')`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundColor: '#4cc9f0', filter: 'brightness(1.05) contrast(1.08)' }}>
                  <span className="text-[10px] uppercase tracking-[0.45em] relative z-10">04</span>
                  <div className="relative z-10">
                    <p className="text-sm uppercase tracking-[0.35em]">Menu</p>
                    <p className="font-serif text-3xl leading-none mt-2">Pop</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="py-6 border-y border-black/10 bg-white/60 overflow-hidden">
          <div className="container mx-auto px-6 text-[11px] md:text-xs uppercase tracking-[0.55em] text-black/70">
            <div className="flex gap-8 whitespace-nowrap animate-[marquee_24s_linear_infinite]">
              <span>Fresh sandwiches</span>
              <span>Fluffy omelets</span>
              <span>Made to order</span>
              <span>Chennai kiosk</span>
              <span>Premium ingredients</span>
              <span>Fresh sandwiches</span>
              <span>Fluffy omelets</span>
            </div>
          </div>
        </section>

        <section id="collection" className="py-20 md:py-24">
          <div className="container mx-auto px-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 md:mb-14">
              <div className="max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.55em] text-black/55 mb-3">Collection 01</p>
                <h2 className="font-serif text-4xl md:text-6xl leading-[0.95] uppercase">
                  A Bold Menu <span className="text-[#ff4d6d]">Built Like a Poster</span>
                </h2>
              </div>
              <p className="max-w-xl text-sm md:text-base leading-7 text-black/60">
                Inspired by the visual energy of Warhol-era pop art: repeating grids, saturated color blocks, and editorial contrast that keeps the food front and center.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white/80 border border-black/10 shadow-[12px_12px_0px_0px_rgba(17,17,17,1)]">
                <div className="flex items-center justify-between px-5 py-4 border-b border-black/10 bg-[#ffd60a]">
                  <h3 className="font-black uppercase tracking-[0.35em] text-sm">Fluffy Omelets</h3>
                  <span className="text-[10px] uppercase tracking-[0.45em]">Series A</span>
                </div>
                <div className="divide-y divide-black/10">
                  {menuItems.omelets.map((item, index) => (
                    <div key={item.id} className={`grid md:grid-cols-[120px_1fr_auto] gap-4 items-center px-5 py-5 ${index % 2 === 0 ? 'bg-white' : 'bg-black/[0.03]'}`}>
                      <div className="text-[11px] uppercase tracking-[0.45em] text-black/55">{item.id}</div>
                      <div>
                        <h4 className="font-serif text-2xl uppercase leading-none mb-2">{item.name}</h4>
                        <p className="text-sm leading-6 text-black/65 max-w-xl">{item.desc}</p>
                      </div>
                      <div className="font-black text-2xl md:text-3xl text-[#ff4d6d]">{item.price}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/80 border border-black/10 shadow-[12px_12px_0px_0px_rgba(17,17,17,1)]">
                <div className="flex items-center justify-between px-5 py-4 border-b border-black/10 bg-[#4cc9f0]">
                  <h3 className="font-black uppercase tracking-[0.35em] text-sm">Sandwiches</h3>
                  <span className="text-[10px] uppercase tracking-[0.45em]">Series B</span>
                </div>
                <div className="divide-y divide-black/10">
                  {menuItems.sandwiches.map((item, index) => (
                    <div key={item.id} className={`grid md:grid-cols-[120px_1fr_auto] gap-4 items-center px-5 py-5 ${index % 2 === 0 ? 'bg-white' : 'bg-black/[0.03]'}`}>
                      <div className="text-[11px] uppercase tracking-[0.45em] text-black/55">{item.id}</div>
                      <div>
                        <h4 className="font-serif text-2xl uppercase leading-none mb-2">{item.name}</h4>
                        <p className="text-sm leading-6 text-black/65 max-w-xl">{item.desc}</p>
                      </div>
                      <div className="font-black text-2xl md:text-3xl text-[#111111]">{item.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-8 md:py-12">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              <div className="bg-[#111111] text-[#f7f2e8] p-6 md:p-8 shadow-[10px_10px_0px_0px_rgba(17,17,17,1)]">
                <Zap className="text-[#ffd60a]" size={44} />
                <h3 className="mt-5 font-serif text-3xl uppercase leading-none">Fresh & Fast</h3>
                <p className="mt-4 text-white/75 leading-7">Made fresh to order in minutes with a gallery-level attention to detail.</p>
              </div>
              <div className="bg-[#ff4d6d] text-[#111111] p-6 md:p-8 shadow-[10px_10px_0px_0px_rgba(17,17,17,1)] rotate-[1deg]">
                <Clock className="text-[#111111]" size={44} />
                <h3 className="mt-5 font-serif text-3xl uppercase leading-none">Extended Hours</h3>
                <p className="mt-4 text-black/75 leading-7">Breakfast, lunch, and evening bites served all day at the kiosk.</p>
              </div>
              <div className="bg-[#ffd60a] text-[#111111] p-6 md:p-8 shadow-[10px_10px_0px_0px_rgba(17,17,17,1)] -rotate-[1deg]">
                <Star className="text-[#111111]" size={44} />
                <h3 className="mt-5 font-serif text-3xl uppercase leading-none">Premium Quality</h3>
                <p className="mt-4 text-black/75 leading-7">Artisan breads, fresh fillings, and bold flavors in every order.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="visit" className="py-20 md:py-24">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-8 items-stretch">
              <div className="space-y-6">
                <p className="text-[11px] uppercase tracking-[0.55em] text-black/55">Visit 03</p>
                <h2 className="font-serif text-4xl md:text-6xl uppercase leading-[0.95]">Find the kiosk</h2>
                <div className="bg-white/80 border border-black/10 p-6 md:p-7 shadow-[10px_10px_0px_0px_rgba(17,17,17,1)]">
                  <div className="flex gap-4 items-start">
                    <MapPin className="text-[#ff4d6d] shrink-0 mt-1" />
                    <div>
                      <h4 className="font-black uppercase tracking-[0.25em] text-sm mb-2">Metro Hub Entrance</h4>
                      <p className="leading-7 text-black/70">Pillar 42B, Chennai, Tamil Nadu. Easy access, clear signage, and a fast pickup counter.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white/80 border border-black/10 p-6 md:p-7 shadow-[10px_10px_0px_0px_rgba(17,17,17,1)]">
                  <div className="flex gap-4 items-start">
                    <Clock className="text-[#4cc9f0] shrink-0 mt-1" />
                    <div>
                      <h4 className="font-black uppercase tracking-[0.25em] text-sm mb-2">Hours of operation</h4>
                      <p className="leading-7 text-black/70">Mon-Sun: 7:00 AM - 11:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative min-h-[360px] md:min-h-[460px] bg-white border border-black/10 overflow-hidden shadow-[12px_12px_0px_0px_rgba(17,17,17,1)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,214,10,0.55),transparent_30%),radial-gradient(circle_at_80%_25%,rgba(255,77,109,0.45),transparent_26%),radial-gradient(circle_at_70%_80%,rgba(76,201,240,0.45),transparent_28%),linear-gradient(135deg,rgba(17,17,17,0.04)_0%,transparent_45%)]"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-3 md:gap-4 rotate-[-4deg]">
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-[#ff4d6d]"></div>
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-[#ffd60a]"></div>
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-[#4cc9f0]"></div>
                    <div className="w-24 h-24 md:w-32 md:h-32 bg-[#06d6a0]"></div>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 bg-white/85 backdrop-blur-sm border-t border-black/10">
                  <p className="text-[10px] md:text-xs uppercase tracking-[0.45em] text-black/60">Coordinates: 13.0827° N, 80.2707° E</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 md:py-24">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto bg-[#111111] text-[#f7f2e8] border border-black/15 p-7 md:p-12 shadow-[14px_14px_0px_0px_rgba(17,17,17,1)]">
              <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-start">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.55em] text-white/55 mb-4">Contact 04</p>
                  <h2 className="font-serif text-4xl md:text-6xl uppercase leading-[0.95] mb-5">Special requests</h2>
                  <p className="text-white/70 leading-7">
                    Catering, custom orders, and bulk inquiries. Tell us what you need and we’ll bring the kiosk experience to you.
                  </p>
                </div>

                <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.45em] text-white/60">Your Name</label>
                      <input type="text" placeholder="Full Name" className="w-full bg-white text-[#111111] border border-white/10 p-4 h-12 font-medium focus:outline-none focus:ring-2 focus:ring-[#ffd60a]" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.45em] text-white/60">Email</label>
                      <input type="email" placeholder="your.email@example.com" className="w-full bg-white text-[#111111] border border-white/10 p-4 h-12 font-medium focus:outline-none focus:ring-2 focus:ring-[#4cc9f0]" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-[0.45em] text-white/60">Your Message</label>
                    <textarea rows="4" placeholder="Tell us about your catering or special order needs..." className="w-full bg-white text-[#111111] border border-white/10 p-4 font-medium focus:outline-none focus:ring-2 focus:ring-[#ff4d6d] resize-none"></textarea>
                  </div>
                  <button className="w-full bg-[#ff4d6d] text-[#111111] p-4 md:p-5 font-black uppercase tracking-[0.35em] text-xs md:text-sm hover:opacity-95 transition-opacity flex items-center justify-center gap-3">
                    <Send size={18} /> Send Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 py-10 md:py-12 border-t border-black/10 bg-white/60">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3 uppercase tracking-[0.45em] text-[10px] md:text-xs font-semibold">
            <span className="inline-flex w-8 h-8 items-center justify-center bg-[#111111] text-[#f7f2e8]">SP</span>
            <span>Super Punchey Sandwitch</span>
          </div>
          <div className="text-[10px] md:text-xs uppercase tracking-[0.45em] text-black/55 text-center">
            © 2024-2026 // Fresh sandwiches and omelets made to order
          </div>
          <div className="flex gap-4">
            <a href="mailto:yasin_laser@yahoo.co.in" className="w-11 h-11 flex items-center justify-center border border-black/15 bg-white/80 hover:bg-white transition-colors" aria-label="Email Super Punchey Sandwitch">
              <Send size={18} />
            </a>
            <a href="tel:919094972360" className="w-11 h-11 flex items-center justify-center border border-black/15 bg-white/80 hover:bg-white transition-colors" aria-label="Call Super Punchey Sandwitch">
              <Phone size={18} />
            </a>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 md:hidden w-[92%] max-w-sm">
        <a 
          href="tel:919094972360" 
          className="flex items-center justify-center gap-3 bg-[#111111] text-[#f7f2e8] py-4 px-6 font-black uppercase tracking-[0.3em] text-xs border border-black/15 shadow-[10px_10px_0px_0px_rgba(17,17,17,1)]"
        >
          <Phone size={18} /> Order Now: 9094972360
        </a>
      </div>
    </div>
  );
};

export default App;
