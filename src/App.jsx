import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { List, X, Star, WhatsappLogo, Phone, MapPin, Clock, Bed, SwimmingPool, Coffee, Flower, CaretLeft, CaretRight, Quotes, Translate } from '@phosphor-icons/react'

const pt = {
  nav: ['Experiência', 'Suítes', 'Depoimentos', 'Contato'],
  hero: { over: 'Hotel Boutique', h1: 'Onde a história', h1b: 'encontra a sofisticação', sub: 'Charme de uma residência portuguesa do séc. XIX com conforto contemporâneo, à beira da Lagoa da Conceição em Florianópolis.' },
  cta: { reserve: 'Reservar Estadia', explore: 'Explorar' },
  exp: { tag: 'A Experiência', h2: 'Um refúgio de charme e elegância', desc: 'A Quinta das Videiras reproduz o estilo de uma residência portuguesa do século XIX, com fachada rosa e vinhas ao redor. Três estruturas arquitetônicas distintas oferecem uma atmosfera rica em história e cultura.' },
  features: [
    { icon: 'Bed', title: '16 Suítes Exclusivas', desc: 'Decoração com mobiliário original do séc. XIX, amenities L\'Occitane, enxoval Trousseau, travesseiros de pluma.' },
    { icon: 'SwimmingPool', title: 'Piscina & Solário', desc: 'Piscina ao ar livre com solário importado do Vietnã, vitrais coloridos e bar à beira da piscina.' },
    { icon: 'Flower', title: 'Spa Completo', desc: 'Spa com tratamentos exclusivos para revitalização corporal e mental em ambiente de total tranquilidade.' },
    { icon: 'Coffee', title: 'Café Colonial', desc: 'Café da manhã completo com ingredientes regionais servido no restaurante do hotel todas as manhãs.' },
  ],
  suites: { tag: 'Acomodações', h2: 'Suítes que contam histórias', cats: ['Luxuosa', 'Premium', 'Master', 'Loft', 'Royal'] },
  reviews: [
    { name: 'Marcelo R.', text: 'Experiência única! O hotel é um verdadeiro museu vivo. Cada detalhe da decoração conta uma história. Café da manhã espetacular.', r: 5 },
    { name: 'Ana P.', text: 'Lugar mágico em Florianópolis. A Lagoa da Conceição a poucos passos, suíte impecável e atendimento caloroso. Voltaremos com certeza.', r: 5 },
    { name: 'Roberto S.', text: 'O melhor hotel boutique que já ficamos no Brasil. A arquitetura é deslumbrante e o spa é divino. Nota 10 em tudo.', r: 5 },
  ],
  contact: { tag: 'Contato', h2: 'Reserve sua experiência' },
  footer: 'Todos os direitos reservados.',
}
const en = {
  nav: ['Experience', 'Suites', 'Reviews', 'Contact'],
  hero: { over: 'Boutique Hotel', h1: 'Where history', h1b: 'meets sophistication', sub: 'The charm of a 19th-century Portuguese residence with contemporary comfort, by Lagoa da Conceição in Florianópolis.' },
  cta: { reserve: 'Book Your Stay', explore: 'Explore' },
  exp: { tag: 'The Experience', h2: 'A retreat of charm and elegance', desc: 'Quinta das Videiras replicates the style of a 19th-century Portuguese residence, with a pink façade and surrounding grapevines. Three distinct architectural structures offer an atmosphere rich in history and culture.' },
  features: [
    { icon: 'Bed', title: '16 Exclusive Suites', desc: 'Original 19th-century furniture, L\'Occitane amenities, Trousseau linens, and down pillows.' },
    { icon: 'SwimmingPool', title: 'Pool & Solarium', desc: 'Outdoor pool with a solarium imported from Vietnam, colorful stained glass, and a poolside bar.' },
    { icon: 'Flower', title: 'Full-Service Spa', desc: 'Exclusive treatments for body and mind revitalization in an atmosphere of total tranquility.' },
    { icon: 'Coffee', title: 'Colonial Breakfast', desc: 'Full breakfast with regional ingredients served at the hotel restaurant every morning.' },
  ],
  suites: { tag: 'Accommodations', h2: 'Suites that tell stories', cats: ['Luxurious', 'Premium', 'Master', 'Loft', 'Royal'] },
  reviews: [
    { name: 'Marcelo R.', text: 'Unique experience! The hotel is a living museum. Every detail tells a story. Spectacular breakfast.', r: 5 },
    { name: 'Ana P.', text: 'Magical place in Florianópolis. Lagoa da Conceição steps away, impeccable suite, warm service. We will return!', r: 5 },
    { name: 'Roberto S.', text: 'Best boutique hotel we\'ve stayed in Brazil. The architecture is stunning and the spa is divine. 10/10.', r: 5 },
  ],
  contact: { tag: 'Contact', h2: 'Book your experience' },
  footer: 'All rights reserved.',
}

const biz = { name: 'Quinta das Videiras', phone: '', whatsapp: '', website: 'https://www.quintadasvideiras.com.br/', rating: 4.8, reviews: 350, address: 'Lagoa da Conceição, Florianópolis - SC', hours: 'Recepção 24h' }
const icons = { Bed, SwimmingPool, Coffee, Flower }

function Section({ children, id, bg }) {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <motion.section ref={ref} id={id} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }}
      style={{ padding: 'clamp(4rem,8vw,8rem) clamp(1.5rem,5vw,3rem)', background: bg || 'transparent' }}>
      <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto' }}>{children}</div>
    </motion.section>
  )
}

function App() {
  const [lang, setLang] = useState('pt')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [current, setCurrent] = useState(0)
  const t = lang === 'pt' ? pt : en
  const ids = ['experiencia', 'suites', 'depoimentos', 'contato']

  useEffect(() => { const h = () => setScrolled(window.scrollY > 40); window.addEventListener('scroll', h); return () => window.removeEventListener('scroll', h) }, [])

  return (
    <>
      {/* NAVBAR */}
      <motion.header initial={{ y: -100 }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: [0.22,1,0.36,1] }}
        style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: '0 clamp(1rem,4vw,3rem)', height: 80, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          background: scrolled ? 'rgba(248,246,242,0.95)' : 'rgba(248,246,242,0.7)', backdropFilter: 'blur(16px)', borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent', transition: 'all 0.4s' }}>
        <a href="#hero" style={{ fontFamily: 'var(--heading)', fontSize: 20, fontWeight: 600, color: 'var(--text)' }}>Quinta das Videiras</a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div className="dsk-nav" style={{ display: 'flex', gap: '1.5rem' }}>
            {t.nav.map((l, i) => <a key={i} href={`#${ids[i]}`} style={{ fontSize: 13, letterSpacing: 0.5, textTransform: 'uppercase', color: 'var(--text-light)', fontWeight: 500 }}>{l}</a>)}
          </div>
          <button onClick={() => setLang(l => l === 'pt' ? 'en' : 'pt')} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: 'var(--accent)', border: '1px solid var(--accent)', padding: '6px 12px', borderRadius: 100 }}>
            <Translate size={14} /> {lang === 'pt' ? 'EN' : 'PT'}
          </button>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} style={{ display: 'none', color: 'var(--text)' }}>{menuOpen ? <X size={28} /> : <List size={28} />}</button>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>{menuOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ position: 'fixed', inset: 0, top: 80, background: 'rgba(248,246,242,0.98)', zIndex: 999, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
          {t.nav.map((l, i) => <a key={i} href={`#${ids[i]}`} onClick={() => setMenuOpen(false)} style={{ fontFamily: 'var(--heading)', fontSize: 28, color: 'var(--text)' }}>{l}</a>)}
        </motion.div>
      )}</AnimatePresence>

      {/* HERO */}
      <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', background: 'linear-gradient(160deg, #f8f6f2 0%, #ece4d4 50%, #d4a843 150%)', paddingTop: 80 }}>
        <div style={{ position: 'absolute', top: '8%', right: '-8%', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(184,134,11,0.1), transparent 70%)' }} />
        <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: 1, duration: 1.5 }} style={{ position: 'absolute', left: '10%', top: '10%', bottom: '10%', width: 1, background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)', transformOrigin: 'top' }} />
        <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem clamp(1.5rem,5vw,3rem)', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.8)', padding: '8px 20px', borderRadius: 100, marginBottom: '2rem', border: '1px solid var(--border)', backdropFilter: 'blur(8px)' }}>
            <div style={{ display: 'flex', gap: 2 }}>{[...Array(5)].map((_, i) => <Star key={i} size={14} weight="fill" style={{ color: 'var(--accent)' }} />)}</div>
            <span style={{ fontSize: 13, color: 'var(--text-light)' }}>{biz.rating} — {biz.reviews} {lang === 'pt' ? 'avaliações' : 'reviews'}</span>
          </motion.div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1.5rem', fontWeight: 600 }}>{t.hero.over}</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 1 }}
            style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2.5rem,6vw,4.5rem)', fontWeight: 400, lineHeight: 1.1, color: 'var(--text)', marginBottom: '1.5rem' }}>
            {t.hero.h1}<br /><em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>{t.hero.h1b}</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }} style={{ fontSize: 'clamp(1rem,2vw,1.15rem)', color: 'var(--text-light)', maxWidth: 560, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>{t.hero.sub}</motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 }} style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href={biz.website} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'var(--accent)', color: '#fff', padding: '16px 36px', borderRadius: 100, fontSize: 14, fontWeight: 600, letterSpacing: 0.5, textTransform: 'uppercase', transition: 'transform 0.3s, box-shadow 0.3s' }}
              onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(184,134,11,0.35)' }}
              onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
              {t.cta.reserve}
            </a>
            <a href="#experiencia" style={{ display: 'inline-flex', alignItems: 'center', border: '1.5px solid var(--border)', color: 'var(--text)', padding: '16px 36px', borderRadius: 100, fontSize: 14, fontWeight: 500, letterSpacing: 0.5, textTransform: 'uppercase' }}>{t.cta.explore}</a>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <Section id="experiencia">
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem,5vw,4rem)' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem', fontWeight: 600 }}>{t.exp.tag}</p>
          <h2 style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 400, color: 'var(--text)', marginBottom: '1rem' }}>{t.exp.h2}</h2>
          <p style={{ fontSize: '1rem', color: 'var(--text-light)', maxWidth: 600, margin: '0 auto', lineHeight: 1.7 }}>{t.exp.desc}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
          {t.features.map((f, i) => {
            const Icon = icons[f.icon]
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                style={{ background: 'var(--surface)', borderRadius: 20, padding: 'clamp(1.5rem,3vw,2rem)', border: '1px solid var(--border)', transition: 'transform 0.3s, box-shadow 0.3s' }}
                onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-6px)'; e.currentTarget.style.boxShadow = '0 16px 40px rgba(44,62,80,0.08)' }}
                onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}>
                <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, rgba(184,134,11,0.12), rgba(44,62,80,0.06))', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Icon size={26} weight="duotone" style={{ color: 'var(--accent)' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--heading)', fontSize: '1.2rem', fontWeight: 500, marginBottom: '0.5rem', color: 'var(--text)' }}>{f.title}</h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.7, color: 'var(--text-light)' }}>{f.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </Section>

      {/* SUITES */}
      <Section id="suites" bg="linear-gradient(180deg, #f0ebe2 0%, var(--bg) 100%)">
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem,4vw,3rem)' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem', fontWeight: 600 }}>{t.suites.tag}</p>
          <h2 style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 400, color: 'var(--text)', marginBottom: '1rem' }}>{t.suites.h2}</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          {t.suites.cats.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ background: `linear-gradient(135deg, hsl(${30 + i * 15}, 30%, ${85 - i * 5}%), hsl(${35 + i * 10}, 25%, ${75 - i * 3}%))`, borderRadius: 20, padding: '2.5rem 1.5rem', textAlign: 'center', transition: 'transform 0.3s', cursor: 'pointer' }}
              onMouseOver={e => e.currentTarget.style.transform = 'translateY(-6px)'}
              onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
              <Bed size={32} weight="duotone" style={{ color: 'var(--primary)', marginBottom: '1rem' }} />
              <h3 style={{ fontFamily: 'var(--heading)', fontSize: '1.3rem', fontWeight: 500, color: 'var(--text)' }}>{c}</h3>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section id="depoimentos">
        <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem', fontWeight: 600 }}>
            {lang === 'pt' ? 'Depoimentos' : 'Reviews'}
          </p>
          <h2 style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 400, color: 'var(--text)', marginBottom: '2.5rem' }}>
            {lang === 'pt' ? 'Hóspedes encantados' : 'Delighted guests'}
          </h2>
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.5 }}
              style={{ background: 'var(--surface)', borderRadius: 24, padding: 'clamp(2rem,4vw,3rem)', border: '1px solid var(--border)' }}>
              <Quotes size={36} weight="fill" style={{ color: 'rgba(184,134,11,0.2)', marginBottom: '1rem' }} />
              <p style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(1.1rem,2.5vw,1.35rem)', fontStyle: 'italic', lineHeight: 1.7, color: 'var(--text)', marginBottom: '1.5rem' }}>"{t.reviews[current].text}"</p>
              <div style={{ display: 'flex', gap: 2, justifyContent: 'center', marginBottom: '0.75rem' }}>{[...Array(5)].map((_, i) => <Star key={i} size={14} weight="fill" style={{ color: 'var(--accent)' }} />)}</div>
              <p style={{ fontWeight: 700, color: 'var(--text)' }}>{t.reviews[current].name}</p>
            </motion.div>
          </AnimatePresence>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1.5rem' }}>
            <button onClick={() => setCurrent(c => (c - 1 + t.reviews.length) % t.reviews.length)} style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', background: 'var(--surface)' }}><CaretLeft size={18} weight="bold" /></button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{t.reviews.map((_, i) => <button key={i} onClick={() => setCurrent(i)} style={{ width: current === i ? 24 : 8, height: 8, borderRadius: 100, background: current === i ? 'var(--accent)' : 'var(--border)', transition: 'all 0.3s' }} />)}</div>
            <button onClick={() => setCurrent(c => (c + 1) % t.reviews.length)} style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-light)', background: 'var(--surface)' }}><CaretRight size={18} weight="bold" /></button>
          </div>
        </div>
      </Section>

      {/* CONTACT */}
      <Section id="contato" bg="linear-gradient(180deg, var(--bg) 0%, #ece4d4 100%)">
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <p style={{ fontSize: 12, letterSpacing: 4, textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem', fontWeight: 600 }}>{t.contact.tag}</p>
          <h2 style={{ fontFamily: 'var(--heading)', fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 400, color: 'var(--text)' }}>{t.contact.h2}</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
          <a href={biz.website} target="_blank" rel="noopener noreferrer" style={{ background: 'var(--accent)', borderRadius: 20, padding: '2rem', color: '#fff', display: 'flex', flexDirection: 'column', gap: '1rem', transition: 'transform 0.3s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
            <Bed size={36} weight="fill" />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{lang === 'pt' ? 'Reservas Online' : 'Online Booking'}</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>quintadasvideiras.com.br</p>
          </a>
          <div style={{ background: 'var(--surface)', borderRadius: 20, padding: '2rem', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <MapPin size={36} weight="duotone" style={{ color: 'var(--accent)' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text)' }}>{lang === 'pt' ? 'Localização' : 'Location'}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', lineHeight: 1.6 }}>{biz.address}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>15 km {lang === 'pt' ? 'do Aeroporto Hercílio Luz' : 'from Hercílio Luz Airport'}</p>
          </div>
          <div style={{ background: 'var(--surface)', borderRadius: 20, padding: '2rem', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <Clock size={36} weight="duotone" style={{ color: 'var(--accent)' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text)' }}>{lang === 'pt' ? 'Recepção' : 'Front Desk'}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>{biz.hours}</p>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Check-in: 14h | Check-out: 12h</p>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer style={{ background: '#1e2a38', color: '#fff', padding: 'clamp(3rem,6vw,4rem) clamp(1.5rem,5vw,3rem) 2rem' }}>
        <div style={{ maxWidth: 'var(--max-w)', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <div>
            <p style={{ fontFamily: 'var(--heading)', fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Quinta das Videiras</p>
            <p style={{ fontSize: 12, letterSpacing: 2, textTransform: 'uppercase', opacity: 0.5 }}>Hotel Boutique</p>
          </div>
          <p style={{ fontSize: '0.75rem', opacity: 0.4 }}>&copy; {new Date().getFullYear()} {biz.name}. {t.footer}</p>
          <a href="#/manual-da-marca" style={{ fontSize: '0.75rem', opacity: 0.4 }}>Manual da Marca</a>
        </div>
      </footer>

      <style>{`
        @media (max-width: 900px) {
          .dsk-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </>
  )
}

export default App
