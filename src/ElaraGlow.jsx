import { useState, useEffect, useRef } from 'react'
import {
  Menu, X, Phone, MapPin, Clock, ArrowRight,
  ChevronDown, ChevronUp, Star, CheckCircle,
  Shield, Award, Heart, Zap, Leaf, Sparkles,
  Instagram, MessageCircle, Users, TrendingUp
} from 'lucide-react'

// ─── Colors ───────────────────────────────────────────────────────────────────
const GREEN  = '#76BC21'
const FOREST = '#1C2B26'
const SAND   = '#F4F1EA'
const SLATE  = '#708090'
const WHITE  = '#FFFFFF'
const LGREEN = '#EEF7E0'

// ─── Global Styles ────────────────────────────────────────────────────────────
const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@300;400;500;600&display=swap');
html { scroll-behavior: smooth; }
* { box-sizing: border-box; }

@keyframes fadeUp {
  from { opacity:0; transform:translateY(40px); }
  to   { opacity:1; transform:translateY(0); }
}
@keyframes slideRight {
  from { opacity:0; transform:translateX(-50px); }
  to   { opacity:1; transform:translateX(0); }
}
@keyframes slideLeft {
  from { opacity:0; transform:translateX(50px); }
  to   { opacity:1; transform:translateX(0); }
}
@keyframes scaleIn {
  from { opacity:0; transform:scale(0.9); }
  to   { opacity:1; transform:scale(1); }
}
@keyframes float {
  0%,100% { transform:translateY(0px); }
  50%      { transform:translateY(-12px); }
}
@keyframes pulse-green {
  0%,100% { box-shadow: 0 0 0 0 rgba(118,188,33,0.4); }
  50%      { box-shadow: 0 0 0 12px rgba(118,188,33,0); }
}
.anim-hidden      { opacity:0; }
.anim-fade-up     { animation: fadeUp     0.7s ease forwards; }
.anim-slide-right { animation: slideRight 0.7s ease forwards; }
.anim-slide-left  { animation: slideLeft  0.7s ease forwards; }
.anim-scale-in    { animation: scaleIn    0.65s ease forwards; }
.float            { animation: float 5s ease-in-out infinite; }
.pulse-green      { animation: pulse-green 2s infinite; }
`

// ─── Scroll Reveal ────────────────────────────────────────────────────────────
function useReveal(cls = 'anim-fade-up', delay = 0) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => { el.classList.remove('anim-hidden'); el.classList.add(cls) }, delay)
        obs.unobserve(el)
      }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [cls, delay])
  return ref
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const NAV = [
  { label: 'Home',      href: '#hero' },
  { label: 'Services',  href: '#services' },
  { label: 'About',     href: '#about' },
  { label: 'Results',   href: '#results' },
  { label: 'Reviews',   href: '#reviews' },
  { label: 'FAQ',       href: '#faq' },
]

const SERVICES = [
  {
    id: 'hair-transplant',
    title: 'Hair Transplant',
    subtitle: 'FUE & FUT techniques',
    desc: 'Advanced FUE hair transplant with natural hairline design and high graft survival rate. Permanent, natural-looking results.',
    Icon: TrendingUp,
    image: 'https://images.pexels.com/photos/20845681/pexels-photo-20845681.jpeg?auto=compress&cs=tinysrgb&w=600',
    treatments: ['FUE Hair Transplant', 'FUT Hair Transplant', 'Beard Transplant', 'Eyebrow Transplant', 'Hairline Design', 'Post-Transplant Care'],
  },
  {
    id: 'prp-gfc',
    title: 'PRP & GFC Therapy',
    subtitle: 'Non-surgical hair restoration',
    desc: 'Platelet-Rich Plasma and Growth Factor Concentrate therapy to stimulate hair follicles and reduce hair fall naturally.',
    Icon: Zap,
    image: 'https://images.pexels.com/photos/5069390/pexels-photo-5069390.jpeg?auto=compress&cs=tinysrgb&w=600',
    treatments: ['PRP Hair Treatment', 'GFC Hair Treatment', 'Scalp Mesotherapy', 'Hair Fall Treatment', 'Scalp Analysis', 'Trichology Consultation'],
  },
  {
    id: 'skin-care',
    title: 'Advanced Skin Care',
    subtitle: 'Medical-grade treatments',
    desc: 'Comprehensive skin treatments for acne, pigmentation, anti-aging and overall skin health using latest technology.',
    Icon: Sparkles,
    image: 'https://images.pexels.com/photos/3985325/pexels-photo-3985325.jpeg?auto=compress&cs=tinysrgb&w=600',
    treatments: ['Acne Treatment', 'Pigmentation Removal', 'Chemical Peels', 'Microneedling', 'Skin Brightening', 'Anti-Aging Treatment'],
  },
  {
    id: 'laser',
    title: 'Laser Treatments',
    subtitle: 'Precision laser technology',
    desc: 'State-of-the-art laser treatments for hair removal, skin rejuvenation, carbon peel and more.',
    Icon: Leaf,
    image: 'https://images.pexels.com/photos/35103882/pexels-photo-35103882.jpeg?auto=compress&cs=tinysrgb&w=600',
    treatments: ['Laser Hair Removal', 'Carbon Laser Peel', 'Laser Toning', 'Skin Resurfacing', 'Tattoo Removal', 'Pigmentation Laser'],
  },
  {
    id: 'facials',
    title: 'Advanced Facials',
    subtitle: 'Glow & rejuvenation',
    desc: 'HydraFacial, medi-facials and advanced skin treatments for instant glow and long-term skin health.',
    Icon: Heart,
    image: 'https://images.pexels.com/photos/3985338/pexels-photo-3985338.jpeg?auto=compress&cs=tinysrgb&w=600',
    treatments: ['HydraFacial', 'Medi Facial', 'Brightening Facial', 'Anti-Aging Facial', 'Vampire Facial', 'Korean Glass Facial'],
  },
  {
    id: 'aesthetics',
    title: 'Aesthetic Procedures',
    subtitle: 'Botox, fillers & more',
    desc: 'Non-surgical aesthetic procedures for facial contouring, anti-aging and natural enhancement.',
    Icon: Shield,
    image: 'https://images.pexels.com/photos/32705765/pexels-photo-32705765.jpeg?auto=compress&cs=tinysrgb&w=600',
    treatments: ['Botox', 'Dermal Fillers', 'Lip Augmentation', 'Jawline Contouring', 'Under-Eye Filler', 'Thread Lift'],
  },
]

const STATS = [
  { v: '4.8 ★', l: 'Google Rating' },
  { v: '1000+', l: 'Happy Clients' },
  { v: '98%', l: 'Success Rate' },
  { v: '8:30 PM', l: 'Closes Daily' },
  { v: 'Women', l: 'Owned Clinic' },
]

const REVIEWS = [
  { name: 'Arjun K.', rating: 5, tag: 'Hair Transplant', text: 'Best hair transplant experience in Bengaluru! The results are incredibly natural. The team at Elara Glow is professional, caring and the clinic is very well-equipped.' },
  { name: 'Sneha R.', rating: 5, tag: 'PRP Treatment', text: 'My hair fall has reduced significantly after 4 PRP sessions. The doctor is very knowledgeable and explains everything clearly. Highly recommend this clinic!' },
  { name: 'Vikram M.', rating: 5, tag: 'Laser Treatment', text: 'Got laser hair removal done here. Excellent results and very comfortable procedure. The staff is friendly and the clinic is spotlessly clean. Will definitely return.' },
  { name: 'Priya S.', rating: 5, tag: 'Skin Treatment', text: 'My acne and pigmentation have improved so much. The treatment plan was customised for my skin type. Very happy with the results and the overall experience.' },
  { name: 'Rahul T.', rating: 5, tag: 'HydraFacial', text: 'The HydraFacial left my skin glowing for weeks! The aesthetician was very skilled and the products used were top quality. Great value for money.' },
  { name: 'Meera N.', rating: 4, tag: 'Botox', text: 'Very natural-looking Botox results. The doctor took time to understand what I wanted and delivered exactly that. The clinic has a very calming atmosphere.' },
]

const FAQ_ITEMS = [
  { q: 'What makes Elara Glow the best hair transplant clinic in J.P. Nagar?', a: 'Elara Glow uses advanced FUE techniques with experienced surgeons, ensuring natural-looking hairlines and high graft survival rates. We are a women-owned clinic with a 4.8-star Google rating and 1000+ satisfied clients.' },
  { q: 'Is hair transplant permanent?', a: 'Yes, FUE hair transplant provides permanent results. The transplanted hair follicles are taken from the donor area (back of the head) which are genetically resistant to hair loss, ensuring long-lasting results.' },
  { q: 'What is the difference between PRP and GFC treatment?', a: 'PRP (Platelet-Rich Plasma) uses concentrated platelets from your blood to stimulate hair growth. GFC (Growth Factor Concentrate) is a more advanced version with higher concentration of growth factors, offering better results for hair fall and thinning.' },
  { q: 'How many sessions are needed for laser hair removal?', a: 'Typically 6–8 sessions spaced 4–6 weeks apart for optimal results. The exact number depends on your hair type, skin tone, and treatment area. Our specialists will create a personalised plan during consultation.' },
  { q: 'What are your clinic timings?', a: 'We are open daily and close at 8:30 PM. Located at 1st Floor, Docube, 15, Bannerghatta Rd, Sarakki Industrial Layout, 3rd Phase, J.P. Nagar, Bengaluru 560076.' },
  { q: 'Is the clinic women-owned?', a: 'Yes, Elara Glow Aesthetic Clinic is proudly women-owned and operated, providing a safe, comfortable and professional environment for all clients.' },
]

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar({ scrolled, open, setOpen }) {
  return (
    <nav style={{ backgroundColor: scrolled ? WHITE : 'transparent' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'shadow-lg' : ''}`}>
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2.5">
          <div style={{ backgroundColor: FOREST }} className="w-9 h-9 rounded-xl flex items-center justify-center overflow-hidden">
            <img src="/elara_nobg_64x64.png" alt="Elara Glow" className="w-full h-full object-contain" />
          </div>
          <div>
            <p style={{ fontFamily: "'Syne', sans-serif", color: scrolled ? FOREST : WHITE }}
              className="text-lg font-bold leading-none">Elara Glow</p>
            <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
              className="text-[9px] tracking-widest uppercase">Hair Transplant & Skin Clinic</p>
          </div>
        </a>
        {/* Desktop nav */}
        <div className="hidden md:flex gap-7">
          {NAV.map(l => (
            <a key={l.href} href={l.href}
              style={{ fontFamily: "'Nunito', sans-serif", color: scrolled ? FOREST : WHITE }}
              className="text-sm font-medium hover:opacity-60 transition-opacity">{l.label}</a>
          ))}
        </div>
        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a href="https://www.instagram.com/kare_aesthetics/" target="_blank" rel="noopener noreferrer"
            style={{ color: scrolled ? SLATE : 'rgba(255,255,255,0.7)' }}
            className="hover:opacity-70 transition-opacity">
            <Instagram size={18} />
          </a>
          <a href="#book"
            style={{ fontFamily: "'Nunito', sans-serif", backgroundColor: GREEN }}
            className="text-white text-sm px-5 py-2 rounded-full font-semibold hover:opacity-85 transition-opacity flex items-center gap-1.5">
            Book Now <ArrowRight size={14} />
          </a>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={22} color={scrolled ? FOREST : WHITE} />
                : <Menu size={22} color={scrolled ? FOREST : WHITE} />}
        </button>
      </div>
      {open && (
        <div style={{ backgroundColor: WHITE }} className="md:hidden border-t px-6 py-5 flex flex-col gap-4 shadow-xl">
          {NAV.map(l => (
            <a key={l.href} href={l.href}
              style={{ fontFamily: "'Nunito', sans-serif", color: FOREST }}
              className="text-sm font-medium" onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#book"
            style={{ fontFamily: "'Nunito', sans-serif", backgroundColor: GREEN }}
            className="text-white text-sm px-5 py-2.5 rounded-full text-center font-semibold">
            Book Appointment
          </a>
        </div>
      )}
    </nav>
  )
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  const h1  = useReveal('anim-slide-right', 0)
  const sub = useReveal('anim-fade-up', 200)
  const btn = useReveal('anim-fade-up', 350)
  const img = useReveal('anim-slide-left', 100)

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: `linear-gradient(135deg, ${FOREST} 0%, #2d4a3e 60%, #1a3a2e 100%)` }}>
      {/* Decorative blobs */}
      <div style={{ backgroundColor: GREEN, opacity: 0.08 }}
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full -translate-y-1/3 translate-x-1/3" />
      <div style={{ backgroundColor: GREEN, opacity: 0.05 }}
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full translate-y-1/3 -translate-x-1/3" />

      <div className="relative max-w-7xl mx-auto px-6 py-32 w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <div className="flex flex-wrap gap-2 mb-6">
            {['4.8 ★ Google Rating', 'Women-Owned', 'J.P. Nagar, Bengaluru'].map(t => (
              <span key={t}
                style={{ fontFamily: "'Nunito', sans-serif", borderColor: GREEN, color: GREEN }}
                className="text-xs px-3 py-1 rounded-full border">{t}</span>
            ))}
          </div>
          <h1 ref={h1} style={{ fontFamily: "'Syne', sans-serif" }}
            className="anim-hidden text-5xl md:text-6xl font-extrabold text-white leading-tight mb-5">
            Best Hair Transplant<br />
            <span style={{ color: GREEN }}>&amp; Skin Clinic</span><br />
            in J.P. Nagar
          </h1>
          <p ref={sub} style={{ fontFamily: "'Nunito', sans-serif" }}
            className="anim-hidden text-white/70 text-lg mb-3 max-w-lg leading-relaxed">
            Advanced FUE hair transplant, PRP/GFC therapy, laser treatments and medical-grade skin care — all under one roof.
          </p>
          <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
            className="text-sm mb-8 flex items-center gap-1.5">
            <MapPin size={13} /> 15, Bannerghatta Rd, Sarakki Industrial Layout, J.P. Nagar, Bengaluru 560076
          </p>
          <div ref={btn} className="anim-hidden flex flex-wrap gap-4">
            <a href="#book"
              style={{ fontFamily: "'Nunito', sans-serif", backgroundColor: GREEN }}
              className="text-white px-8 py-3.5 rounded-full text-sm font-bold hover:opacity-85 transition-opacity flex items-center gap-2 pulse-green">
              Book Free Consultation <ArrowRight size={15} />
            </a>
            <a href="https://www.instagram.com/kare_aesthetics/" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "'Nunito', sans-serif", borderColor: 'rgba(255,255,255,0.4)', color: WHITE }}
              className="border px-8 py-3.5 rounded-full text-sm font-medium hover:border-white transition-colors flex items-center gap-2">
              <Instagram size={15} /> @kare_aesthetics
            </a>
          </div>
        </div>
        {/* Right */}
        <div ref={img} className="anim-hidden relative">
          <img src="https://images.pexels.com/photos/36963686/pexels-photo-36963686.jpeg?auto=compress&cs=tinysrgb&w=700"
            alt="Elara Glow Hair Transplant Clinic"
            className="w-full h-[480px] object-cover rounded-3xl shadow-2xl" />
          {/* Overlay gradient */}
          <div style={{ background: `linear-gradient(to top, ${FOREST}80, transparent)` }}
            className="absolute inset-0 rounded-3xl" />
          {/* Floating rating badge */}
          <div style={{ backgroundColor: WHITE }}
            className="float absolute -bottom-5 -left-5 z-10 rounded-2xl px-5 py-3 shadow-xl flex items-center gap-3">
            <div style={{ backgroundColor: LGREEN }} className="w-10 h-10 rounded-full flex items-center justify-center">
              <Star size={18} color={GREEN} fill={GREEN} />
            </div>
            <div>
              <p style={{ fontFamily: "'Syne', sans-serif", color: FOREST }} className="font-bold text-lg leading-none">4.8 / 5</p>
              <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }} className="text-xs">Google Rating</p>
            </div>
          </div>
          {/* FUE badge */}
          <div style={{ backgroundColor: GREEN }}
            className="float absolute -top-4 -right-4 z-10 rounded-2xl px-4 py-2.5 shadow-xl text-center">
            <p style={{ fontFamily: "'Syne', sans-serif" }} className="text-white font-bold text-sm">FUE Expert</p>
            <p style={{ fontFamily: "'Nunito', sans-serif" }} className="text-white/80 text-[10px]">Hair Transplant</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Stats ────────────────────────────────────────────────────────────────────
function Stats() {
  const ref = useReveal('anim-fade-up', 0)
  return (
    <section style={{ backgroundColor: GREEN }} className="py-10 px-6">
      <div ref={ref} className="anim-hidden max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
        {STATS.map(s => (
          <div key={s.l}>
            <p style={{ fontFamily: "'Syne', sans-serif" }} className="text-2xl md:text-3xl font-bold text-white">{s.v}</p>
            <p style={{ fontFamily: "'Nunito', sans-serif" }} className="text-xs text-white/70 mt-1 uppercase tracking-wider">{s.l}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

// ─── Services ─────────────────────────────────────────────────────────────────
function ServiceCard({ svc, delay }) {
  const ref = useReveal('anim-scale-in', delay)
  const [exp, setExp] = useState(false)
  return (
    <div ref={ref} className="anim-hidden bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 group border border-gray-100">
      <div className="relative h-52 overflow-hidden">
        <img src={svc.image} alt={svc.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div style={{ background: `linear-gradient(to top, ${FOREST}DD, transparent)` }}
          className="absolute inset-0" />
        <div style={{ backgroundColor: GREEN }}
          className="absolute top-4 left-4 w-9 h-9 rounded-xl flex items-center justify-center shadow-lg">
          <svc.Icon size={17} color={WHITE} />
        </div>
        <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
          className="absolute bottom-3 left-4 text-xs font-semibold uppercase tracking-wider">{svc.subtitle}</p>
      </div>
      <div className="p-5">
        <h3 style={{ fontFamily: "'Syne', sans-serif", color: FOREST }}
          className="text-xl font-bold mb-2">{svc.title}</h3>
        <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }}
          className="text-sm mb-4 leading-relaxed">{svc.desc}</p>
        <ul className="space-y-1.5 mb-3">
          {(exp ? svc.treatments : svc.treatments.slice(0, 3)).map(t => (
            <li key={t} style={{ fontFamily: "'Nunito', sans-serif", color: FOREST }}
              className="text-sm flex items-center gap-2">
              <CheckCircle size={13} color={GREEN} /> {t}
            </li>
          ))}
        </ul>
        <button onClick={() => setExp(!exp)}
          style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
          className="text-xs font-semibold flex items-center gap-1 hover:opacity-70 transition-opacity">
          {exp ? <><ChevronUp size={13} /> Show less</> : <><ChevronDown size={13} /> +{svc.treatments.length - 3} more</>}
        </button>
      </div>
    </div>
  )
}

function Services() {
  const head = useReveal('anim-fade-up', 0)
  return (
    <section id="services" style={{ backgroundColor: SAND }} className="py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div ref={head} className="anim-hidden text-center mb-14">
          <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
            className="text-xs tracking-widest uppercase mb-2 font-semibold">Our Treatments</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", color: FOREST }}
            className="text-4xl md:text-5xl font-extrabold mb-4">What We Offer</h2>
          <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }}
            className="max-w-xl mx-auto text-sm leading-relaxed">
            From permanent hair transplant to advanced skin treatments — expert care tailored to your needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => <ServiceCard key={s.id} svc={s} delay={i * 80} />)}
        </div>
      </div>
    </section>
  )
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const left  = useReveal('anim-slide-right', 0)
  const right = useReveal('anim-slide-left', 150)
  const values = [
    { Icon: Award,    title: 'Expert Surgeons',       desc: 'Experienced hair transplant surgeons with proven track records and natural results.' },
    { Icon: Shield,   title: 'Advanced Technology',   desc: 'Latest FUE equipment, laser devices and medical-grade skin care technology.' },
    { Icon: Users,    title: 'Women-Owned Clinic',     desc: 'A safe, inclusive and professional environment for all clients.' },
    { Icon: Heart,    title: 'Personalised Care',      desc: 'Every treatment plan is customised to your specific hair and skin needs.' },
  ]
  return (
    <section id="about" className="py-20 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left — mosaic */}
        <div ref={left} className="anim-hidden relative h-[520px] hidden md:block">
          <img src="https://images.pexels.com/photos/27138344/pexels-photo-27138344.jpeg?auto=compress&cs=tinysrgb&w=600"
            alt="Hair transplant procedure" className="absolute top-0 left-0 w-3/5 h-72 object-cover rounded-2xl shadow-xl" />
          <img src="https://images.pexels.com/photos/3985325/pexels-photo-3985325.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Skin treatment" className="absolute top-12 right-0 w-2/5 h-56 object-cover rounded-2xl shadow-xl" />
          <img src="https://images.pexels.com/photos/35103882/pexels-photo-35103882.jpeg?auto=compress&cs=tinysrgb&w=400"
            alt="Laser treatment" className="absolute bottom-0 left-8 w-2/5 h-52 object-cover rounded-2xl shadow-xl" />
          {/* Badge */}
          <div style={{ backgroundColor: FOREST }}
            className="float absolute bottom-4 right-0 rounded-2xl px-5 py-3 shadow-xl text-center">
            <p style={{ fontFamily: "'Syne', sans-serif", color: GREEN }} className="text-2xl font-bold">1000+</p>
            <p style={{ fontFamily: "'Nunito', sans-serif" }} className="text-white/60 text-xs">Happy Clients</p>
          </div>
        </div>
        {/* Right */}
        <div ref={right} className="anim-hidden">
          <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
            className="text-xs tracking-widest uppercase mb-2 font-semibold">About Elara Glow</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", color: FOREST }}
            className="text-4xl md:text-5xl font-extrabold mb-6">
            J.P. Nagar's Premier<br />Hair & Skin Clinic
          </h2>
          <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }}
            className="mb-4 leading-relaxed">
            Elara Glow Aesthetic Clinic is J.P. Nagar's most trusted destination for hair transplant and advanced skin treatments. Located on Bannerghatta Road, we combine expert medical care with a warm, welcoming environment.
          </p>
          <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }}
            className="mb-8 leading-relaxed">
            As a proudly women-owned clinic with a 4.8-star Google rating, we are committed to delivering real, visible results through personalised treatment plans and the latest technology.
          </p>
          <div className="grid grid-cols-1 gap-4 mb-8">
            {values.map(v => (
              <div key={v.title} className="flex items-start gap-4">
                <div style={{ backgroundColor: LGREEN }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <v.Icon size={18} color={GREEN} />
                </div>
                <div>
                  <p style={{ fontFamily: "'Syne', sans-serif", color: FOREST }} className="font-bold text-sm">{v.title}</p>
                  <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }} className="text-xs mt-0.5">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="https://www.instagram.com/kare_aesthetics/" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'Nunito', sans-serif", borderColor: GREEN, color: GREEN }}
            className="inline-flex items-center gap-2 border px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#76BC21] hover:text-white transition-colors">
            <Instagram size={15} /> Follow @kare_aesthetics
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Before/After Results ─────────────────────────────────────────────────────
function ResultCard({ card, delay }) {
  const ref = useReveal('anim-scale-in', delay)
  return (
    <div ref={ref} className="anim-hidden">
      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="relative">
          <img src={card.before} alt="Before" className="w-full h-44 object-cover rounded-xl" />
          <span style={{ fontFamily: "'Nunito', sans-serif", backgroundColor: SLATE }}
            className="absolute bottom-2 left-2 text-white text-xs px-2 py-0.5 rounded-full font-semibold">Before</span>
        </div>
        <div className="relative">
          <img src={card.after} alt="After" className="w-full h-44 object-cover rounded-xl" />
          <span style={{ fontFamily: "'Nunito', sans-serif", backgroundColor: GREEN }}
            className="absolute bottom-2 left-2 text-white text-xs px-2 py-0.5 rounded-full font-semibold">After</span>
        </div>
      </div>
      <p style={{ fontFamily: "'Syne', sans-serif", color: FOREST }}
        className="text-center font-bold text-sm">{card.label}</p>
    </div>
  )
}

function Results() {
  const head = useReveal('anim-fade-up', 0)
  const cards = [
    { label: 'Hair Transplant', before: 'https://images.pexels.com/photos/27138343/pexels-photo-27138343.jpeg?auto=compress&cs=tinysrgb&w=400', after: 'https://images.pexels.com/photos/20845681/pexels-photo-20845681.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { label: 'Skin Treatment', before: 'https://images.pexels.com/photos/3985331/pexels-photo-3985331.jpeg?auto=compress&cs=tinysrgb&w=400', after: 'https://images.pexels.com/photos/3985325/pexels-photo-3985325.jpeg?auto=compress&cs=tinysrgb&w=400' },
    { label: 'Laser Treatment', before: 'https://images.pexels.com/photos/29021129/pexels-photo-29021129.jpeg?auto=compress&cs=tinysrgb&w=400', after: 'https://images.pexels.com/photos/35103882/pexels-photo-35103882.jpeg?auto=compress&cs=tinysrgb&w=400' },
  ]
  return (
    <section id="results" style={{ backgroundColor: SAND }} className="py-20 px-6 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div ref={head} className="anim-hidden text-center mb-14">
          <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
            className="text-xs tracking-widest uppercase mb-2 font-semibold">Transformations</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", color: FOREST }}
            className="text-4xl md:text-5xl font-extrabold mb-4">Real Results</h2>
          <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }}
            className="text-sm max-w-md mx-auto">Visible, lasting transformations from our expert treatments.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((c, i) => <ResultCard key={c.label} card={c} delay={i * 100} />)}
        </div>
      </div>
    </section>
  )
}

// ─── Reviews ──────────────────────────────────────────────────────────────────
function ReviewCard({ review, idx }) {
  const ref = useReveal('anim-scale-in', idx * 80)
  return (
    <div ref={ref}
      className="anim-hidden rounded-2xl p-6 shadow-sm hover:shadow-xl transition-shadow duration-300 border border-gray-100"
      style={{ backgroundColor: idx % 2 === 0 ? WHITE : SAND }}>
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: review.rating }).map((_, j) => (
          <Star key={j} size={13} color={GREEN} fill={GREEN} />
        ))}
      </div>
      <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }}
        className="text-sm italic leading-relaxed mb-4">"{review.text}"</p>
      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <p style={{ fontFamily: "'Syne', sans-serif", color: FOREST }} className="text-sm font-bold">{review.name}</p>
        <span style={{ fontFamily: "'Nunito', sans-serif", backgroundColor: LGREEN, color: FOREST }}
          className="text-xs px-3 py-1 rounded-full font-medium">{review.tag}</span>
      </div>
    </div>
  )
}

function Reviews() {
  const head = useReveal('anim-fade-up', 0)
  return (
    <section id="reviews" className="py-20 px-6 md:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        <div ref={head} className="anim-hidden text-center mb-14">
          <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
            className="text-xs tracking-widest uppercase mb-2 font-semibold">Client Reviews</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", color: FOREST }}
            className="text-4xl md:text-5xl font-extrabold mb-3">What Clients Say</h2>
          <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }} className="text-sm">
            4.8 ★ on Google · J.P. Nagar, Bengaluru
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((r, i) => <ReviewCard key={i} review={r} idx={i} />)}
        </div>
        <div className="text-center mt-10">
          <a href="https://www.google.com/maps/place/Elara+Glow+Aesthetic+Clinic" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'Nunito', sans-serif", borderColor: GREEN, color: GREEN }}
            className="inline-block border-2 px-8 py-3 rounded-full text-sm font-semibold hover:bg-[#76BC21] hover:text-white transition-colors">
            Read All Reviews on Google →
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────
function FAQItem({ item, idx, open, setOpen }) {
  const ref = useReveal('anim-fade-up', idx * 60)
  return (
    <div ref={ref} className="anim-hidden border-b border-gray-200">
      <button className="w-full flex justify-between items-center py-5 text-left"
        onClick={() => setOpen(open === idx ? null : idx)}>
        <span style={{ fontFamily: "'Syne', sans-serif", color: FOREST }}
          className="font-semibold text-base pr-4">{item.q}</span>
        {open === idx
          ? <ChevronUp size={18} color={GREEN} />
          : <ChevronDown size={18} color={GREEN} />}
      </button>
      <div className="overflow-hidden transition-all duration-300 ease-in-out"
        style={open === idx ? { maxHeight: '300px', opacity: 1 } : { maxHeight: '0px', opacity: 0 }}>
        <div className="pb-5">
          <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }}
            className="text-sm leading-relaxed">{item.a}</p>
        </div>
      </div>
    </div>
  )
}

function FAQ({ open, setOpen }) {
  const head = useReveal('anim-fade-up', 0)
  return (
    <section id="faq" style={{ backgroundColor: SAND }} className="py-20 px-6 md:px-16">
      <div className="max-w-3xl mx-auto">
        <div ref={head} className="anim-hidden text-center mb-12">
          <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
            className="text-xs tracking-widest uppercase mb-2 font-semibold">FAQ</p>
          <h2 style={{ fontFamily: "'Syne', sans-serif", color: FOREST }}
            className="text-4xl md:text-5xl font-extrabold">Frequently Asked Questions</h2>
        </div>
        {FAQ_ITEMS.map((item, idx) => (
          <FAQItem key={idx} item={item} idx={idx} open={open} setOpen={setOpen} />
        ))}
      </div>
    </section>
  )
}

// ─── Book / CTA ───────────────────────────────────────────────────────────────
function BookSection() {
  const ref = useReveal('anim-scale-in', 0)
  return (
    <section id="book" style={{ backgroundColor: FOREST }} className="py-24 px-6 relative overflow-hidden">
      <div style={{ backgroundColor: GREEN, opacity: 0.08 }}
        className="absolute top-0 right-0 w-96 h-96 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div style={{ backgroundColor: GREEN, opacity: 0.05 }}
        className="absolute bottom-0 left-0 w-64 h-64 rounded-full translate-y-1/2 -translate-x-1/2" />
      <div ref={ref} className="anim-hidden max-w-3xl mx-auto text-center relative">
        <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }}
          className="text-xs tracking-widest uppercase mb-4 font-semibold">Book Your Visit</p>
        <h2 style={{ fontFamily: "'Syne', sans-serif" }}
          className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Start Your<br /><span style={{ color: GREEN }}>Transformation</span> Today.
        </h2>
        <p style={{ fontFamily: "'Nunito', sans-serif" }} className="text-white/60 mb-2 text-sm">
          1st Floor, Docube, 15, Bannerghatta Rd, Sarakki Industrial Layout, 3rd Phase, J.P. Nagar, Bengaluru 560076
        </p>
        <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }} className="text-sm mb-8 flex items-center justify-center gap-1.5">
          <Clock size={13} /> Open Daily · Closes 8:30 PM
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <a href="https://www.instagram.com/kare_aesthetics/" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'Nunito', sans-serif", backgroundColor: GREEN }}
            className="text-white px-10 py-4 rounded-full text-sm font-bold hover:opacity-85 transition-opacity flex items-center gap-2">
            <Instagram size={15} /> Book via Instagram
          </a>
          <a href="https://www.instagram.com/kare_aesthetics/" target="_blank" rel="noopener noreferrer"
            style={{ fontFamily: "'Nunito', sans-serif", borderColor: GREEN, color: GREEN }}
            className="border-2 px-10 py-4 rounded-full text-sm font-semibold hover:bg-[#76BC21] hover:text-white transition-colors flex items-center gap-2">
            <MessageCircle size={15} /> DM on Instagram
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  const ref = useReveal('anim-fade-up', 0)
  return (
    <footer style={{ backgroundColor: '#111d18' }} className="py-16 px-6 md:px-16 text-white">
      <div ref={ref} className="anim-hidden max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div style={{ backgroundColor: FOREST }} className="w-9 h-9 rounded-xl flex items-center justify-center border border-green-800 overflow-hidden">
                <img src="/elara_nobg_64x64.png" alt="Elara Glow" className="w-full h-full object-contain" />
              </div>
              <div>
                <p style={{ fontFamily: "'Syne', sans-serif" }} className="text-lg font-bold leading-none">Elara Glow</p>
                <p style={{ fontFamily: "'Nunito', sans-serif", color: GREEN }} className="text-[9px] tracking-widest uppercase">Hair Transplant & Skin Clinic</p>
              </div>
            </div>
            <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }} className="text-sm mb-5 leading-relaxed">
              J.P. Nagar's premier destination for hair transplant and advanced skin treatments.
            </p>
            <a href="https://www.instagram.com/kare_aesthetics/" target="_blank" rel="noopener noreferrer"
              style={{ backgroundColor: 'rgba(118,188,33,0.15)', color: GREEN }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold hover:opacity-70 transition-opacity">
              <Instagram size={13} /> @kare_aesthetics
            </a>
          </div>
          {/* Services */}
          <div>
            <p style={{ fontFamily: "'Syne', sans-serif" }} className="font-bold text-white mb-4">Our Services</p>
            <div className="flex flex-col gap-2">
              {SERVICES.map(s => (
                <div key={s.id} className="flex items-center gap-2">
                  <s.Icon size={12} color={GREEN} />
                  <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }} className="text-sm">{s.title}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Contact */}
          <div>
            <p style={{ fontFamily: "'Syne', sans-serif" }} className="font-bold text-white mb-4">Contact & Location</p>
            <div className="flex flex-col gap-3">
              {[
                { Icon: MapPin, text: '1st Floor, Docube, 15, Bannerghatta Rd, Sarakki Industrial Layout, 3rd Phase, J.P. Nagar, Bengaluru 560076' },
                { Icon: Clock,  text: 'Open Daily · Closes 8:30 PM' },
                { Icon: Instagram, text: '@kare_aesthetics', href: 'https://www.instagram.com/kare_aesthetics/' },
              ].map((c, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <c.Icon size={14} color={GREEN} className="mt-0.5 flex-shrink-0" />
                  {c.href
                    ? <a href={c.href} target="_blank" rel="noopener noreferrer"
                        style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }}
                        className="hover:text-white transition-colors">{c.text}</a>
                    : <span style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }}>{c.text}</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 text-center">
          <p style={{ fontFamily: "'Nunito', sans-serif", color: SLATE }} className="text-xs">
            © 2026 Elara Glow Aesthetic Clinic, J.P. Nagar, Bengaluru. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

// ─── WhatsApp Float ───────────────────────────────────────────────────────────
function WhatsApp() {
  return (
    <a href="https://www.instagram.com/kare_aesthetics/" target="_blank" rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
      style={{ backgroundColor: GREEN }}
      aria-label="Instagram">
      <Instagram size={26} color="white" />
    </a>
  )
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function ElaraGlow() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq,  setOpenFaq]  = useState(null)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <style>{STYLES}</style>
      <div style={{ fontFamily: "'Nunito', sans-serif" }}>
        <Navbar scrolled={scrolled} open={menuOpen} setOpen={setMenuOpen} />
        <Hero />
        <Stats />
        <Services />
        <About />
        <Results />
        <Reviews />
        <FAQ open={openFaq} setOpen={setOpenFaq} />
        <BookSection />
        <Footer />
        <WhatsApp />
      </div>
    </>
  )
}
