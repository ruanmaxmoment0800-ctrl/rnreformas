import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  PaintBucket, Layers, Zap, ShieldCheck, Hammer, Building2,
  Check, ArrowRight, Phone, MapPin, Clock, ChevronDown, Menu, X
} from 'lucide-react'

// ── WhatsApp SVG ──────────────────────────────────────────────
const WAIcon = ({ size = 20, color = 'currentColor' }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12.002 2.003C6.477 2.003 2.01 6.47 2.01 11.993a9.962 9.962 0 001.375 5.072L2 22l5.09-1.354a9.95 9.95 0 004.912 1.28h.004c5.523 0 9.99-4.468 9.99-9.99 0-2.669-1.039-5.178-2.927-7.065a9.928 9.928 0 00-7.067-2.868z"/>
  </svg>
)

// ── Smooth scroll util ────────────────────────────────────────
const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  const navH = document.getElementById('navbar')?.offsetHeight ?? 64
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - navH - 8, behavior: 'smooth' })
}

// ── Counter hook ──────────────────────────────────────────────
function useCounter(target: number, duration = 1600) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })

  useEffect(() => {
    if (!inView) return
    let start: number | null = null
    const step = (ts: number) => {
      if (!start) start = ts
      const progress = Math.min((ts - start) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [inView, target, duration])

  return { ref, count }
}

// ── Reveal wrapper ────────────────────────────────────────────
const Reveal = ({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.15 })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

// ── Services data ─────────────────────────────────────────────
const services = [
  { icon: PaintBucket, title: 'Pintura', desc: 'Acabamento perfeito com tintas premium para ambientes residenciais e comerciais.', img: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=800&q=80' },
  { icon: Layers,      title: 'Gesso e Drywall', desc: 'Forros, divisórias e molduras com precisão artesanal e acabamento impecável.', img: 'https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=800&q=80' },
  { icon: Zap,         title: 'Instalações Elétricas', desc: 'Projetos elétricos residenciais e industriais com total segurança e conformidade.', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80' },
  { icon: ShieldCheck, title: 'Segurança Eletrônica', desc: 'Câmeras, alarmes e sistemas de controle de acesso para proteção 24h.', img: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=800&q=80' },
  { icon: Hammer,      title: 'Reformas Residenciais', desc: 'Reforma completa do seu lar com planejamento, qualidade e no prazo combinado.', img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80' },
  { icon: Building2,   title: 'Construção Civil', desc: 'Obras industriais e residenciais do zero. Estrutura sólida, entrega garantida.', img: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80' },
]

const checks = [
  'Equipe Especializada e Certificada',
  'Orçamento Gratuito em 24h',
  'Materiais de Alta Qualidade',
  'Garantia em Todos os Serviços',
  'Preço Justo e Transparente',
  'Atendimento Personalizado',
]

const testimonials = [
  { text: 'Serviço impecável! Pintaram toda minha casa em 3 dias, ficou perfeito. Profissionalismo do início ao fim.', name: 'Carlos M.', service: 'Pintura Residencial · BH' },
  { text: 'Instalação elétrica feita com segurança total e dentro do prazo. Super recomendo a equipe da RN!', name: 'Ana Paula S.', service: 'Instalação Elétrica · Santa Amélia' },
  { text: 'Minha reforma foi entregue no prazo e dentro do orçamento. Impossível não recomendar. Incrível!', name: 'Roberto F.', service: 'Reforma Completa · BH' },
  { text: 'Câmeras instaladas rapidinho, ótimo atendimento. Profissionais de verdade! Empresa ficou mais segura.', name: 'Marcos L.', service: 'Segurança Eletrônica · BH' },
  { text: 'Gesso e pintura ficaram lindíssimos. Melhor decisão foi contratar a RN Reformas!', name: 'Fernanda C.', service: 'Gesso e Pintura · Santa Amélia' },
]

const WA = 'https://wa.me/5531999058310'

// ═══════════════════════════════════════════════════════════════
export default function App() {
  const [scrolled, setScrolled]     = useState(false)
  const [showTop, setShowTop]       = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const [logoError, setLogoError]   = useState(false)

  // particles
  const particles = Array.from({ length: 26 }, (_, i) => ({
    id: i,
    size: Math.random() * 5 + 2,
    left: Math.random() * 100,
    duration: Math.random() * 12 + 7,
    delay: Math.random() * 8,
  }))

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)
      setShowTop(window.scrollY > 500)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const nav = (id: string) => { scrollTo(id); setMenuOpen(false) }

  // stat counters
  const c1 = useCounter(500)
  const c2 = useCounter(15)
  const c3 = useCounter(100)

  // why-us image reveal
  const whyRef = useRef<HTMLDivElement>(null)
  const whyInView = useInView(whyRef, { once: true, amount: 0.3 })

  // section title underline
  const TitleLine = ({ text, light = false }: { text: string; light?: boolean }) => {
    const ref = useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.5 })
    return (
      <div ref={ref} className="inline-block">
        <h2 className={`font-black text-4xl md:text-5xl ${light ? 'text-white' : 'text-[#0D1F3C]'}`}
            style={{ fontFamily: 'Poppins, sans-serif' }}>{text}</h2>
        <motion.div
          className="h-1 rounded-full mt-2"
          style={{ background: 'linear-gradient(90deg,#C8860A,#F5A623)' }}
          initial={{ width: 0 }}
          animate={inView ? { width: 80 } : {}}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
        />
      </div>
    )
  }

  return (
    <div className="overflow-x-hidden" style={{ fontFamily: 'Inter, sans-serif', background: '#F8F4EE' }}>

      {/* ── Google Fonts ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800;900&family=Inter:wght@300;400;500;600&display=swap');

        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0D1F3C; }
        ::-webkit-scrollbar-thumb { background: #C8860A; border-radius: 3px; }

        .gold-text {
          background: linear-gradient(135deg,#F5A623 0%,#C8860A 50%,#F5A623 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .glow-divider {
          height: 2px;
          background: linear-gradient(90deg,transparent,#C8860A,#F5A623,#C8860A,transparent);
          opacity: 0.45;
        }
        @keyframes float-up {
          0%   { transform: translateY(100vh) scale(0); opacity: 0; }
          10%  { opacity: 0.7; }
          90%  { opacity: 0.4; }
          100% { transform: translateY(-80px) scale(1); opacity: 0; }
        }
        @keyframes wa-pulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(37,211,102,0.5), 0 8px 30px rgba(37,211,102,0.35); }
          50%      { box-shadow: 0 0 0 18px rgba(37,211,102,0), 0 8px 30px rgba(37,211,102,0.35); }
        }
        @keyframes scroll-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes bounce {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(10px); }
        }
        @keyframes rotate-glow {
          0%   { transform: rotate(0deg); }
          100% { transform: translateY(360deg); }
        }
        .testimonials-track { animation: scroll-left 32s linear infinite; }
        .testimonials-track:hover { animation-play-state: paused; }
        .bounce-arrow { animation: bounce 2s ease-in-out infinite; }
        .wa-float { animation: wa-pulse 2.5s ease-out infinite; }
      `}</style>

      {/* ══════════════════════════════════════
          NAVBAR
      ══════════════════════════════════════ */}
      <nav
        id="navbar"
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? 'rgba(13,31,60,0.97)' : 'rgba(13,31,60,0.82)',
          backdropFilter: 'blur(18px)',
          borderBottom: '1px solid rgba(200,134,10,0.25)',
          boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-5 flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center">
            {!logoError ? (
              <img
                src="/logo.png"
                alt="RN Reformas"
                style={{ height: 50, width: 'auto', objectFit: 'contain', mixBlendMode: 'screen', filter: 'drop-shadow(0 0 6px rgba(245,166,35,0.4))' }}
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm"
                     style={{ background: 'linear-gradient(135deg,#F5A623,#C8860A)', color: '#0D1F3C', fontFamily: 'Poppins,sans-serif' }}>RN</div>
                <div>
                  <div className="font-bold text-white text-sm leading-none" style={{ fontFamily: 'Poppins,sans-serif' }}>RN Reformas</div>
                  <div className="text-xs font-medium" style={{ color: '#F5A623' }}>Industrial e Residencial</div>
                </div>
              </div>
            )}
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {['servicos','sobre','depoimentos','contato'].map(id => (
              <button key={id} onClick={() => nav(id)}
                className="relative text-white/80 hover:text-[#F5A623] text-sm font-medium transition-colors duration-300 group"
                style={{ fontFamily: 'Poppins,sans-serif' }}>
                {{ servicos:'Serviços', sobre:'Sobre', depoimentos:'Depoimentos', contato:'Contato' }[id]}
                <span className="absolute left-0 -bottom-0.5 h-0.5 w-0 group-hover:w-full transition-all duration-300 rounded-full" style={{ background: '#C8860A' }} />
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            {/* WA button */}
            <a href={WA} target="_blank" rel="noopener"
               className="hidden sm:flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 rounded-full transition-all duration-300 hover:scale-105"
               style={{ background: '#22c55e', fontFamily: 'Poppins,sans-serif', animation: 'wa-pulse 2.5s ease-out infinite' }}>
              <WAIcon size={15} color="white" /> WhatsApp
            </a>
            {/* Hamburger */}
            <button className="md:hidden p-2 text-white" onClick={() => setMenuOpen(v => !v)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden md:hidden"
              style={{ background: 'rgba(13,31,60,0.98)', borderTop: '1px solid rgba(200,134,10,0.2)' }}
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {['servicos','sobre','depoimentos','contato'].map(id => (
                  <button key={id} onClick={() => nav(id)}
                    className="text-white/80 hover:text-[#F5A623] text-sm font-medium py-3 text-left border-b transition-colors"
                    style={{ fontFamily: 'Poppins,sans-serif', borderColor: 'rgba(255,255,255,0.06)' }}>
                    {{ servicos:'Serviços', sobre:'Sobre', depoimentos:'Depoimentos', contato:'Contato' }[id]}
                  </button>
                ))}
                <a href={WA} target="_blank" rel="noopener"
                   className="flex items-center justify-center gap-2 text-white font-semibold px-4 py-3 rounded-full text-sm mt-3"
                   style={{ background: '#22c55e', fontFamily: 'Poppins,sans-serif' }}>
                  <WAIcon size={16} color="white" /> Chamar no WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>


      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section
        id="hero"
        className="relative flex items-center justify-center text-center px-6 pt-16"
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg,rgba(13,31,60,0.95) 0%,rgba(27,58,107,0.88) 50%,rgba(13,31,60,0.97) 100%), url(https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80) center/cover no-repeat fixed',
        }}
      >
        {/* Particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {particles.map(p => (
            <div key={p.id} className="absolute rounded-full" style={{
              width: p.size, height: p.size, left: `${p.left}%`,
              background: 'rgba(245,166,35,0.65)',
              animationName: 'float-up',
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }} />
          ))}
        </div>

        <div className="relative z-10 max-w-4xl mx-auto py-16">
          {/* Logo */}
          <motion.div
            className="flex flex-col items-center mb-8"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
          >
            {!logoError ? (
              <img
                src="/logo.png"
                alt="RN Reformas"
                style={{
                  width: 220, height: 220, objectFit: 'contain',
                  mixBlendMode: 'screen',
                  filter: 'drop-shadow(0 0 30px rgba(245,166,35,0.55)) drop-shadow(0 0 60px rgba(200,134,10,0.3))',
                }}
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 border-white/20 mb-4"
                   style={{ background: 'linear-gradient(135deg,#F5A623,#C8860A,#F5A623)', boxShadow: '0 0 60px rgba(200,134,10,0.5)' }}>
                <span className="font-black text-5xl leading-none" style={{ color: '#0D1F3C', fontFamily: 'Poppins,sans-serif' }}>RN</span>
                <span className="font-bold text-xs tracking-widest uppercase mt-1" style={{ color: '#0D1F3C', fontFamily: 'Poppins,sans-serif' }}>REFORMAS</span>
              </div>
            )}
            <span className="text-xs font-medium tracking-[0.25em] uppercase mt-2" style={{ color: '#F5A623', fontFamily: 'Poppins,sans-serif' }}>
              Belo Horizonte · Santa Amélia, MG
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
            <h1 className="font-black text-white leading-tight mb-2 text-4xl md:text-6xl lg:text-7xl" style={{ fontFamily: 'Poppins,sans-serif' }}>
              <motion.span className="block" initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.6,duration:0.6 }}>Transformamos</motion.span>
              <motion.span className="block" initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.75,duration:0.6 }}>Espaços,</motion.span>
              <motion.span className="block gold-text" initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.9,duration:0.6 }}>Construímos</motion.span>
              <motion.span className="block gold-text" initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:1.05,duration:0.6 }}>Sonhos.</motion.span>
            </h1>
          </motion.div>

          {/* Tags */}
          <motion.div className="flex flex-wrap justify-center gap-2 my-8"
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.2, duration:0.6 }}>
            {['Pintura','Gesso','Elétrica','Segurança Eletrônica','Reformas','Construção Civil'].map(s => (
              <span key={s} className="px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm"
                    style={{ border: '1px solid rgba(200,134,10,0.4)', color: '#F5A623', background: 'rgba(200,134,10,0.1)', fontFamily: 'Poppins,sans-serif' }}>
                {s}
              </span>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.35, duration:0.6 }}>
            <a href={WA} target="_blank" rel="noopener"
               className="flex items-center justify-center gap-3 font-bold px-8 py-4 rounded-full text-base transition-all duration-300 hover:scale-105"
               style={{ background: 'linear-gradient(135deg,#C8860A,#F5A623)', color: '#0D1F3C', fontFamily: 'Poppins,sans-serif', boxShadow: '0 8px 30px rgba(200,134,10,0.4)' }}>
              <WAIcon size={20} color="#0D1F3C" /> Solicitar Orçamento Grátis
            </a>
            <button onClick={() => nav('servicos')}
               className="flex items-center justify-center gap-2 font-semibold px-8 py-4 rounded-full text-base transition-all duration-300 hover:scale-105 backdrop-blur-sm"
               style={{ border: '2px solid rgba(255,255,255,0.4)', color: 'white', fontFamily: 'Poppins,sans-serif' }}
               onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor='#F5A623'; (e.currentTarget as HTMLElement).style.color='#F5A623' }}
               onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor='rgba(255,255,255,0.4)'; (e.currentTarget as HTMLElement).style.color='white' }}>
              Ver Nossos Serviços <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* Scroll arrow */}
          <div className="bounce-arrow mt-14">
            <ChevronDown size={32} className="mx-auto opacity-50" style={{ color: '#F5A623' }} />
          </div>
        </div>
      </section>

      <div className="glow-divider" />


      {/* ══════════════════════════════════════
          STATS
      ══════════════════════════════════════ */}
      <section id="stats" className="py-16" style={{ background: '#0D1F3C' }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { ref: c1.ref, val: c1.count, suffix: '+', label: 'Projetos Concluídos' },
              { ref: c2.ref, val: c2.count, suffix: '+', label: 'Anos de Experiência' },
              { ref: c3.ref, val: c3.count, suffix: '%', label: 'Clientes Satisfeitos' },
            ].map(({ ref, val, suffix, label }) => (
              <Reveal key={label}>
                <div ref={ref} className="text-center p-8 rounded-2xl transition-all duration-300 cursor-default"
                     style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(200,134,10,0.2)' }}
                     onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor='rgba(245,166,35,0.5)'}
                     onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor='rgba(200,134,10,0.2)'}>
                  <div className="font-black text-5xl md:text-6xl gold-text leading-none" style={{ fontFamily: 'Poppins,sans-serif' }}>{val}</div>
                  <div className="text-xl font-bold mt-0.5" style={{ color: '#F5A623', fontFamily: 'Poppins,sans-serif' }}>{suffix}</div>
                  <div className="text-sm mt-2 tracking-wide" style={{ color: 'rgba(255,255,255,0.6)' }}>{label}</div>
                </div>
              </Reveal>
            ))}
            <Reveal>
              <div className="text-center p-8 rounded-2xl transition-all duration-300 cursor-default"
                   style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(200,134,10,0.2)' }}
                   onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor='rgba(245,166,35,0.5)'}
                   onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor='rgba(200,134,10,0.2)'}>
                <div className="font-black text-5xl md:text-6xl gold-text leading-none" style={{ fontFamily: 'Poppins,sans-serif' }}>24h</div>
                <div className="text-xl font-bold mt-0.5 invisible" style={{ fontFamily: 'Poppins,sans-serif' }}>x</div>
                <div className="text-sm mt-2 tracking-wide" style={{ color: 'rgba(255,255,255,0.6)' }}>Atendimento Rápido</div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="glow-divider" />


      {/* ══════════════════════════════════════
          SERVICES
      ══════════════════════════════════════ */}
      <section id="servicos" className="py-20" style={{ background: '#F8F4EE' }}>
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-4"
                  style={{ background: 'rgba(200,134,10,0.12)', border: '1px solid rgba(200,134,10,0.3)', color: '#F5A623', fontFamily: 'Poppins,sans-serif' }}>
              ★ O que fazemos
            </span>
            <br />
            <TitleLine text="Nossos Serviços" />
            <p className="mt-6 max-w-xl mx-auto text-base" style={{ color: '#6b7280' }}>
              Soluções completas em construção e reforma com qualidade, prazo e preço justo.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ icon: Icon, title, desc, img }, i) => (
              <Reveal key={title} delay={i * 0.08}>
                <div className="relative overflow-hidden rounded-2xl cursor-pointer group"
                     style={{ height: 320, border: '1px solid transparent', transition: 'all 0.45s cubic-bezier(0.4,0,0.2,1)' }}
                     onMouseEnter={e => { const el = e.currentTarget as HTMLElement; el.style.transform='translateY(-10px) scale(1.02)'; el.style.boxShadow='0 40px 80px rgba(0,0,0,0.4)' }}
                     onMouseLeave={e => { const el = e.currentTarget as HTMLElement; el.style.transform=''; el.style.boxShadow='' }}>
                  {/* BG image */}
                  <div className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                       style={{ backgroundImage: `url(${img})` }} />
                  {/* Overlay */}
                  <div className="absolute inset-0 transition-all duration-400"
                       style={{ background: 'linear-gradient(180deg,rgba(13,31,60,0.3) 0%,rgba(13,31,60,0.88) 100%)' }} />
                  {/* Gold bar bottom */}
                  <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded"
                       style={{ background: 'linear-gradient(90deg,#C8860A,#F5A623)' }} />
                  {/* Content */}
                  <div className="absolute inset-0 z-10 flex flex-col justify-end p-6">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
                         style={{ background: 'rgba(200,134,10,0.2)', border: '1px solid rgba(245,166,35,0.3)' }}>
                      <Icon size={22} style={{ color: '#F5A623' }} />
                    </div>
                    <h3 className="font-bold text-white text-xl mb-1" style={{ fontFamily: 'Poppins,sans-serif' }}>{title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.65)' }}>{desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-divider" />


      {/* ══════════════════════════════════════
          WHY US
      ══════════════════════════════════════ */}
      <section id="sobre" className="py-20 relative overflow-hidden" style={{ background: '#1B3A6B' }}>
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full pointer-events-none opacity-10"
             style={{ background: 'radial-gradient(circle,#C8860A 0%,transparent 70%)', transform: 'translate(30%,-30%)' }} />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Image with clip reveal */}
            <Reveal>
              <div className="relative">
                <motion.div
                  ref={whyRef}
                  className="rounded-2xl overflow-hidden shadow-2xl"
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={whyInView ? { clipPath: 'inset(0 0% 0 0)' } : {}}
                  transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
                >
                  <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=80"
                       alt="Equipe RN Reformas" loading="lazy"
                       className="w-full object-cover" style={{ height: 480 }} />
                </motion.div>
                {/* Badge */}
                <div className="absolute -bottom-6 -right-4 rounded-2xl px-6 py-4 shadow-2xl"
                     style={{ background: 'linear-gradient(135deg,#C8860A,#F5A623)', boxShadow: '0 12px 40px rgba(200,134,10,0.4)' }}>
                  <div className="font-black text-3xl leading-none" style={{ color: '#0D1F3C', fontFamily: 'Poppins,sans-serif' }}>15+</div>
                  <div className="text-sm font-bold" style={{ color: '#0D1F3C', fontFamily: 'Poppins,sans-serif' }}>Anos no Mercado</div>
                </div>
                {/* Small logo on image */}
                <div className="absolute -top-4 -left-4 w-14 h-14 rounded-full overflow-hidden flex items-center justify-center shadow-xl"
                     style={{ background: '#0D1F3C', border: '2px solid rgba(200,134,10,0.4)' }}>
                  {!logoError
                    ? <img src="/logo.png" alt="RN" style={{ width: 48, height: 48, objectFit: 'contain', mixBlendMode: 'screen' }} onError={() => setLogoError(true)} />
                    : <span className="font-black text-sm" style={{ color: '#F5A623', fontFamily: 'Poppins,sans-serif' }}>RN</span>
                  }
                </div>
              </div>
            </Reveal>

            {/* Checklist */}
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-5"
                      style={{ background: 'rgba(200,134,10,0.12)', border: '1px solid rgba(200,134,10,0.3)', color: '#F5A623', fontFamily: 'Poppins,sans-serif' }}>
                  Por que nos escolher
                </span>
                <TitleLine text="Qualidade que Você Pode Ver." light />
              </Reveal>

              <div className="space-y-5 mt-8">
                {checks.map((item, i) => (
                  <Reveal key={item} delay={i * 0.1}>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center mt-0.5"
                           style={{ background: 'rgba(200,134,10,0.2)', border: '1px solid rgba(245,166,35,0.4)' }}>
                        <Check size={16} style={{ color: '#F5A623' }} />
                      </div>
                      <div>
                        <div className="font-semibold text-white text-base" style={{ fontFamily: 'Poppins,sans-serif' }}>{item}</div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.6} className="mt-10">
                <a href={WA} target="_blank" rel="noopener"
                   className="inline-flex items-center gap-3 font-bold px-8 py-4 rounded-full transition-all duration-300 hover:scale-105"
                   style={{ background: 'linear-gradient(135deg,#C8860A,#F5A623)', color: '#0D1F3C', fontFamily: 'Poppins,sans-serif', boxShadow: '0 8px 30px rgba(200,134,10,0.35)' }}>
                  Falar com a Equipe <ArrowRight size={18} />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <div className="glow-divider" />


      {/* ══════════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════════ */}
      <section id="depoimentos" className="py-20 overflow-hidden relative" style={{ background: '#0D1F3C' }}>
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
             style={{ background: 'repeating-linear-gradient(45deg,#C8860A 0,#C8860A 1px,transparent 0,transparent 50%) 0/20px 20px' }} />

        <div className="max-w-7xl mx-auto px-6 mb-12 relative z-10">
          <Reveal className="text-center">
            <span className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-widest uppercase mb-4"
                  style={{ background: 'rgba(200,134,10,0.12)', border: '1px solid rgba(200,134,10,0.3)', color: '#F5A623', fontFamily: 'Poppins,sans-serif' }}>
              Depoimentos
            </span>
            <br />
            <TitleLine text="O Que Dizem Nossos Clientes" light />
          </Reveal>
        </div>

        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
               style={{ background: 'linear-gradient(90deg,#0D1F3C,transparent)' }} />
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
               style={{ background: 'linear-gradient(270deg,#0D1F3C,transparent)' }} />

          <div className="testimonials-track flex gap-6 py-4" style={{ width: 'max-content' }}>
            {[...testimonials, ...testimonials].map((t, i) => (
              <div key={i} className="transition-all duration-300"
                   style={{ minWidth: 320, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(200,134,10,0.25)', borderRadius: 18, padding: 28, backdropFilter: 'blur(12px)' }}
                   onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor='rgba(245,166,35,0.5)'; (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.1)' }}
                   onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor='rgba(200,134,10,0.25)'; (e.currentTarget as HTMLElement).style.background='rgba(255,255,255,0.06)' }}>
                <div className="text-base mb-4" style={{ color: '#F5A623' }}>★★★★★</div>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.8)' }}>"{t.text}"</p>
                <div className="font-semibold text-sm" style={{ color: '#F5A623', fontFamily: 'Poppins,sans-serif' }}>{t.name}</div>
                <div className="text-xs mt-0.5" style={{ color: 'rgba(255,255,255,0.35)' }}>{t.service}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="glow-divider" />


      {/* ══════════════════════════════════════
          CTA
      ══════════════════════════════════════ */}
      <section id="contato" className="py-24 relative overflow-hidden"
               style={{ background: 'linear-gradient(135deg,#0D1F3C 0%,#1B3A6B 50%,#0D1F3C 100%)' }}>
        <div className="absolute inset-0 pointer-events-none"
             style={{ background: 'radial-gradient(ellipse 60% 60% at 50% 50%,rgba(200,134,10,0.12) 0%,transparent 70%)' }} />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <Reveal className="flex justify-center mb-8">
            {!logoError ? (
              <img src="/logo.png" alt="RN Reformas"
                   style={{ width: 140, height: 140, objectFit: 'contain', mixBlendMode: 'screen', filter: 'drop-shadow(0 0 20px rgba(245,166,35,0.6))' }}
                   onError={() => setLogoError(true)} />
            ) : (
              <div className="w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 border-white/10"
                   style={{ background: 'linear-gradient(135deg,#F5A623,#C8860A)', boxShadow: '0 0 50px rgba(200,134,10,0.4)' }}>
                <span className="font-black text-2xl" style={{ color: '#0D1F3C', fontFamily: 'Poppins,sans-serif' }}>RN</span>
              </div>
            )}
          </Reveal>

          <Reveal>
            <h2 className="font-black text-white text-4xl md:text-6xl leading-tight mb-6" style={{ fontFamily: 'Poppins,sans-serif' }}>
              Pronto para<br /><span className="gold-text">Transformar</span><br />seu Espaço?
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.6)' }}>
              Entre em contato agora e receba um <strong style={{ color: '#F5A623' }}>orçamento gratuito</strong> em até 24 horas. Sem compromisso.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <a href={WA} target="_blank" rel="noopener"
               className="inline-flex items-center gap-4 font-bold text-xl px-10 py-5 rounded-full transition-all duration-300 hover:scale-105 text-white"
               style={{ background: '#22c55e', fontFamily: 'Poppins,sans-serif', boxShadow: '0 0 50px rgba(37,211,102,0.35)' }}
               onMouseEnter={e => (e.currentTarget as HTMLElement).style.background='#16a34a'}
               onMouseLeave={e => (e.currentTarget as HTMLElement).style.background='#22c55e'}>
              <WAIcon size={28} color="white" /> Chamar no WhatsApp →
            </a>
          </Reveal>

          <Reveal delay={0.3} className="flex flex-wrap justify-center gap-4 mt-10">
            {[
              { icon: Phone, text: '(31) 99905-8310' },
              { icon: MapPin, text: 'Belo Horizonte – Santa Amélia, MG' },
              { icon: Clock, text: 'Orçamento em 24h' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm backdrop-blur-sm"
                   style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.65)' }}>
                <Icon size={14} style={{ color: '#C8860A' }} /> {text}
              </div>
            ))}
          </Reveal>
        </div>
      </section>


      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer className="py-12" style={{ background: '#0D1F3C', borderTop: '1px solid rgba(200,134,10,0.2)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                {!logoError
                  ? <img src="/logo.png" alt="RN" style={{ width: 44, height: 44, objectFit: 'contain', mixBlendMode: 'screen' }} onError={() => setLogoError(true)} />
                  : <div className="w-11 h-11 rounded-full flex items-center justify-center font-black text-sm flex-shrink-0"
                         style={{ background: 'linear-gradient(135deg,#F5A623,#C8860A)', color: '#0D1F3C', fontFamily: 'Poppins,sans-serif' }}>RN</div>
                }
                <div>
                  <div className="font-bold text-white text-sm leading-none" style={{ fontFamily: 'Poppins,sans-serif' }}>RN Reformas</div>
                  <div className="text-xs" style={{ color: '#F5A623' }}>Industrial e Residencial</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.4)' }}>
                Qualidade, compromisso e excelência em cada projeto.<br />Belo Horizonte – Santa Amélia, MG.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-xs tracking-widest uppercase mb-4" style={{ color: '#F5A623', fontFamily: 'Poppins,sans-serif' }}>Serviços</h4>
              <ul className="space-y-2 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {['Pintura Residencial e Comercial','Gesso e Drywall','Instalações Elétricas','Segurança Eletrônica','Reformas Residenciais','Construção Civil'].map(s => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-xs tracking-widest uppercase mb-4" style={{ color: '#F5A623', fontFamily: 'Poppins,sans-serif' }}>Contato</h4>
              <div className="space-y-3 text-sm" style={{ color: 'rgba(255,255,255,0.45)' }}>
                <div className="flex items-center gap-2"><MapPin size={14} style={{ color: '#C8860A', flexShrink: 0 }} /> Belo Horizonte – Santa Amélia, MG</div>
                <div className="flex items-center gap-2"><Phone size={14} style={{ color: '#C8860A', flexShrink: 0 }} /> (31) 99905-8310</div>
                <a href={WA} target="_blank" rel="noopener" className="flex items-center gap-2 transition-colors"
                   style={{ color: '#4ade80' }} onMouseEnter={e => (e.currentTarget as HTMLElement).style.color='#86efac'} onMouseLeave={e => (e.currentTarget as HTMLElement).style.color='#4ade80'}>
                  <WAIcon size={14} color="currentColor" /> Chamar no WhatsApp
                </a>
              </div>
            </div>
          </div>
          <div className="glow-divider mb-6" />
          <p className="text-center text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
            © 2025 RN Reformas Industrial e Residencial. Todos os direitos reservados. · Belo Horizonte, MG
          </p>
        </div>
      </footer>


      {/* ══════════════════════════════════════
          FLOATING WA + BACK TO TOP
      ══════════════════════════════════════ */}
      <a href={WA} target="_blank" rel="noopener" aria-label="WhatsApp"
         className="wa-float fixed bottom-7 right-7 z-50 flex items-center justify-center rounded-full"
         style={{ width: 62, height: 62, background: '#25D366', boxShadow: '0 8px 30px rgba(37,211,102,0.45)', transition: 'transform 0.3s' }}
         onMouseEnter={e => (e.currentTarget as HTMLElement).style.transform='scale(1.13)'}
         onMouseLeave={e => (e.currentTarget as HTMLElement).style.transform=''}>
        <WAIcon size={30} color="white" />
      </a>

      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed bottom-7 left-7 z-50 flex items-center justify-center rounded-full"
            style={{ width: 48, height: 48, background: '#1B3A6B', border: '2px solid rgba(200,134,10,0.4)' }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ background: '#C8860A', y: -3 }}
            aria-label="Voltar ao topo"
          >
            <ChevronDown size={20} color="white" style={{ transform: 'rotate(180deg)' }} />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  )
}
