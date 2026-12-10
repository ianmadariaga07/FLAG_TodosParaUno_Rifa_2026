import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  MessageCircle,
  Plus,
  Minus,
  ShieldCheck,
  Sparkles,
  Check,
  ArrowUpRight,
  Calendar,
  Trophy,
  PlayCircle,
  Heart,
} from 'lucide-react';
import {
  RAFFLE_CONFIG,
  PRIZES_LIST,
  ARAGONENES_MEMBERS,
  RAFFLE_FAQS,
  RAFFLE_RESULTS,
} from './data/raffle.data';
import { getSafeExternalUrl, buildSafeWhatsAppUrl } from './utils/security.utils';
import {
  FlagStar,
  WaveHeading,
  AnimatedCounter,
  FlagMarkLogo,
  FlagFullWhiteLogo,
  TodosParaUnoLogo,
  SocialSvgIcon,
  PrizeIllustration,
} from './components/FlagStar';
import { LegalModal } from './components/LegalModal';

const NAV_ITEMS = [
  { id: 'la-rifa', label: 'Proyecto' },
  { id: 'la-beca', label: 'Beca' },
  { id: 'premios', label: 'Premios' },
  { id: 'comite', label: 'Comité' },
  { id: 'faqs', label: 'FAQs' },
] as const;

export default function App() {
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectedPrizeIndex, setSelectedPrizeIndex] = useState<number>(0);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState<boolean>(false);
  const stickyTopRef = useRef<HTMLDivElement | null>(null);

  // El Header se mantiene azul durante toda la sección azul (#la-rifa) y cambia a blanco exactamente al entrar a la sección blanca (#la-beca)
  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('la-rifa');
      const headerHeight = stickyTopRef.current?.offsetHeight ?? 100;
      if (heroSection) {
        const rect = heroSection.getBoundingClientRect();
        setIsScrolledPastHero(rect.bottom <= headerHeight);
      } else {
        setIsScrolledPastHero(window.scrollY > 560);
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const safeOfficialCampaignUrl = getSafeExternalUrl(RAFFLE_CONFIG.officialCampaignUrl);
  const safeFoundationUrl = getSafeExternalUrl(RAFFLE_CONFIG.officialFoundationUrl);
  const activePrize = PRIZES_LIST[selectedPrizeIndex];

  return (
      <div id="inicio" className="min-h-screen flex flex-col bg-[#f8f8f6] text-slate-900 font-sans selection:bg-[#d49b27] selection:text-[#1a2542] overflow-x-clip">
        {/* CONTENEDOR FIJO SUPERIOR: CINTILLA DORADA + HEADER */}
        <div ref={stickyTopRef} className="sticky top-0 z-40">
          {/* CINTILLA FIJA DORADA PREMIUM CON BRILLO */}
          <div className="gold-ribbon gold-shimmer">
            <div className="max-w-[1440px] mx-auto px-3 sm:px-10 lg:px-16 py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-center text-[11px] sm:text-xs font-bold">
              <span className="inline-flex items-center gap-1.5 bg-[#1a2542] text-[#f6dc8a] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full text-[10px] shrink-0 shadow-xs">
                <Trophy size={12} />
                Sorteo realizado
              </span>
              <span className="text-[#1a2542] font-bold">
                ¡Gracias por participar! Ya está disponible el video oficial y la lista de ganadores.
              </span>
              <button
                  type="button"
                  onClick={() => scrollToSection('premios')}
                  className="underline decoration-[#1a2542]/70 underline-offset-2 text-[#1a2542] hover:opacity-75 font-extrabold transition cursor-pointer"
              >
                Ver ganadores →
              </button>
            </div>
          </div>

          {/* HEADER CON TRANSICIÓN EXACTA AL SALIR DE LA SECCIÓN AZUL */}
          <header
              className={`transition-colors duration-300 border-b ${
                  isScrolledPastHero
                      ? 'bg-white/95 backdrop-blur-md border-slate-200/90 text-slate-800 shadow-xs'
                      : 'bg-[#4187fb] border-white/20 text-white'
              }`}
          >
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-16 h-16 sm:h-[4.25rem] flex items-center justify-between gap-4">
              <div className="flex items-center gap-6 lg:gap-9">
                <button
                    type="button"
                    onClick={() => scrollToSection('inicio')}
                    className="flex items-center gap-3 group cursor-pointer shrink-0"
                    aria-label="Ir al inicio"
                >
                  <FlagMarkLogo
                      white={!isScrolledPastHero}
                      className="h-8 sm:h-9 w-auto transition-transform group-hover:scale-105"
                  />
                  <span
                      className={`font-extrabold text-xs uppercase tracking-wider px-3 py-1 rounded-full transition-colors whitespace-nowrap ${
                          isScrolledPastHero
                              ? 'text-[#4187fb] bg-[#e3edfe]'
                              : 'text-white bg-white/20'
                      }`}
                  >
                    Aragonenes
                  </span>
                </button>

                <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-semibold">
                  {NAV_ITEMS.map((item) => (
                      <button
                          key={item.id}
                          type="button"
                          onClick={() => scrollToSection(item.id)}
                          className={`transition cursor-pointer whitespace-nowrap ${
                              isScrolledPastHero
                                  ? 'text-slate-700 hover:text-[#4187fb]'
                                  : 'text-white/95 hover:text-white'
                          }`}
                      >
                        {item.label}
                      </button>
                  ))}
                  <button
                      type="button"
                      onClick={() => setIsLegalOpen(true)}
                      className={`transition cursor-pointer whitespace-nowrap ${
                          isScrolledPastHero
                              ? 'text-slate-700 hover:text-[#4187fb]'
                              : 'text-white/95 hover:text-white'
                      }`}
                  >
                    Bases legales
                  </button>
                </nav>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                <a
                    href={safeOfficialCampaignUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`hidden xl:inline-flex items-center gap-1 text-xs font-bold transition whitespace-nowrap ${
                        isScrolledPastHero
                            ? 'text-slate-500 hover:text-[#4187fb]'
                            : 'text-white/90 hover:text-[#fde85f]'
                    }`}
                >
                  <span>todosparauno.org</span>
                  <ArrowUpRight size={14} />
                </a>

                <span
                    className={`gold-shimmer hidden sm:inline-flex items-center gap-1.5 text-xs font-extrabold px-3.5 py-2 rounded-full transition-colors whitespace-nowrap ${
                        isScrolledPastHero
                            ? 'gold-badge'
                            : 'bg-[#f6dc8a]/20 text-[#fef3c7] border border-[#f6dc8a]/55'
                    }`}
                >
                  <Check size={13} strokeWidth={3} />
                  {RAFFLE_RESULTS.statusLabel}
                </span>

                <button
                    type="button"
                    onClick={() => scrollToSection('premios')}
                    className="gold-pill-btn gold-shimmer font-extrabold text-xs sm:text-sm px-5 sm:px-6 py-2.5 rounded-full active:scale-95 whitespace-nowrap cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Trophy size={15} />
                  <span>Conocer ganadores</span>
                </button>
              </div>
            </div>
          </header>
        </div>

        <main className="flex-1">
          {/* HERO SECTION */}
          <section id="la-rifa" className="bg-[#4187fb] text-white relative overflow-hidden py-12 sm:py-20 lg:py-24 px-5 sm:px-10 lg:px-16 scroll-mt-28">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center relative z-10">
              {/* Columna Izquierda */}
              <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="lg:col-span-6 space-y-6"
              >
                <div className="inline-flex flex-wrap items-center gap-2 bg-white/15 border border-white/25 backdrop-blur-xs px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold">
                  <FlagStar variant="yellow" size={16} spinDuration={12} />
                  <span>Extensión del {RAFFLE_CONFIG.committeeName} (FES Aragón)</span>
                  <span className="opacity-50">•</span>
                  <a
                      href={safeFoundationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#fde85f] hover:underline inline-flex items-center gap-0.5"
                  >
                    Fundación FLAG IAP <ArrowUpRight size={14} />
                  </a>
                </div>

                <TodosParaUnoLogo className="w-full max-w-[330px] sm:max-w-[440px] lg:max-w-[480px] h-auto -ml-2 block" />

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-snug max-w-xl">
                  Una carrera universitaria se sostiene entre todos.{' '}
                  <strong className="font-extrabold text-[#fde85f] block mt-1.5">
                    Rifa con Causa — Comité Aragonenes
                  </strong>
                </h1>

                <p className="text-base sm:text-lg text-white/95 leading-relaxed max-w-2xl">
                  La Fundación Lorena Alejandra Gallardo (FLAG) es una Institución de Asistencia Privada que desde 1984
                  acompaña a jóvenes universitarios con apoyo económico, formación y comunidad para promover la
                  permanencia universitaria. Como parte de la campaña oficial en{' '}
                  <a
                      href={safeOfficialCampaignUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-extrabold text-[#fde85f] hover:text-white"
                  >
                    todosparauno.org
                  </a>
                  , impulsamos esta rifa solidaria para lograr la beca de una persona más.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                      type="button"
                      onClick={() => scrollToSection('premios')}
                      className="gold-pill-btn gold-shimmer font-extrabold text-sm sm:text-base px-8 py-4 rounded-full transform hover:-translate-y-0.5 inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Trophy size={20} />
                    <span>Conocer a los ganadores</span>
                  </button>
                  <button
                      type="button"
                      onClick={() => scrollToSection('comite')}
                      className="bg-white text-[#4187fb] hover:bg-[#e3edfe] font-bold text-sm sm:text-base px-7 py-4 rounded-full shadow-sm transition cursor-pointer"
                  >
                    Contactar por WhatsApp
                  </button>
                </div>
              </motion.div>

              {/* Columna Derecha: Video del Sorteo + Resumen Dorado */}
              <motion.div
                  id="video-sorteo"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className="lg:col-span-6"
              >
                <div className="relative bg-white text-slate-900 rounded-[2rem] p-5 sm:p-8 shadow-2xl border-4 border-[#f6dc8a]/65 space-y-5">
                  <FlagStar variant="yellow" size={48} spinDuration={15} className="absolute -top-6 -right-4" />
                  <FlagStar variant="pink" size={38} spinDuration={23} spinReverse className="absolute -bottom-5 -left-4" />

                  {/* Encabezado */}
                  <div className="flex flex-wrap items-center justify-between border-b border-slate-200 pb-4 gap-3">
                    <div className="flex items-center gap-3">
                      <FlagMarkLogo className="h-9 w-auto shrink-0" />
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#b47b14] block">
                          Video Oficial sin Cortes
                        </span>
                        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                          Sorteo Comité Aragonenes 2026
                        </h2>
                      </div>
                    </div>
                    <span className="gold-badge gold-shimmer inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold">
                      <Check size={14} strokeWidth={3} />
                      Finalizado
                    </span>
                  </div>

                  {/* Reproductor responsivo 16:9 de YouTube (corregido) */}
                  <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#1a2542] shadow-inner border border-[#d4a02c]/35">
                    <iframe
                        className="absolute inset-0 w-full h-full border-0"
                        src={`https://www.youtube.com/embed/${RAFFLE_RESULTS.youtubeVideoId}?rel=0&modestbranding=1`}
                        title="Video oficial del sorteo Todos para Uno — Comité Aragonenes"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    />
                  </div>

                  {/* Resumen rápido de ganadores en tono dorado elegante */}
                  <div className="gold-winner-card gold-shimmer rounded-2xl p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold uppercase tracking-wider text-[#784c07]">
                      <span className="flex items-center gap-1.5">
                        <Trophy size={15} className="text-[#b47b14]" />
                        Ganadores oficiales
                      </span>
                      <span className="text-[11px] text-[#784c07]/80">{RAFFLE_RESULTS.drawCompletedDateText}</span>
                    </div>

                    <div className="space-y-2">
                      {PRIZES_LIST.map((prize) => (
                          <div
                              key={prize.id}
                              className="flex items-center justify-between gap-3 bg-white/90 rounded-xl px-3.5 py-2.5 border border-[#d4a02c]/30 text-xs sm:text-sm shadow-2xs"
                          >
                            <div className="min-w-0 flex items-center gap-2">
                              <span className="font-black text-[#9a670f] bg-[#fef3c7] px-2 py-0.5 rounded-md text-[11px] shrink-0">
                                {prize.place}
                              </span>
                              <span className="font-extrabold text-[#1a2542] truncate">
                                {prize.winner?.name}
                              </span>
                            </div>
                            <span className="hidden sm:inline text-[11px] font-bold text-slate-500 shrink-0">
                              {prize.title}
                            </span>
                          </div>
                      ))}
                    </div>
                  </div>

                  {/* Pie con link a YouTube y Bases */}
                  <div className="pt-1 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                    <a
                        href={getSafeExternalUrl(RAFFLE_RESULTS.youtubeWatchUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gold-badge gold-shimmer inline-flex items-center gap-1.5 font-extrabold px-3.5 py-1.5 rounded-full hover:brightness-98 transition"
                    >
                      <PlayCircle size={16} className="text-[#b47b14]" />
                      Ver video en YouTube
                    </a>
                    <button
                        type="button"
                        onClick={() => setIsLegalOpen(true)}
                        className="font-extrabold text-[#4187fb] hover:underline cursor-pointer"
                    >
                      Bases legales y entrega →
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>

          {/* SECCIÓN LA BECA Y AGRADECIMIENTO */}
          <section id="la-beca" className="bg-white py-16 sm:py-24 px-5 sm:px-10 lg:px-16 border-b border-slate-200 scroll-mt-28">
            <div className="max-w-[1440px] mx-auto space-y-14">
              <div className="space-y-3">
                <h2 className="text-3xl sm:text-5xl font-extrabold text-[#4187fb] tracking-tight leading-tight max-w-3xl">
                  No es sólo una beca, son dos años de desarrollo.
                </h2>
                <p className="text-lg sm:text-xl font-bold text-slate-900 pt-1">
                  ¿Qué recibe cada persona becada y cómo suma nuestra rifa?
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Tarjeta Azul Pastel */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-[#e3edfe] rounded-3xl p-8 sm:p-11 flex flex-col justify-between space-y-8"
                >
                  <div className="space-y-4">
                    <div className="text-4xl sm:text-6xl font-extrabold text-[#4187fb] tracking-tight">
                      <AnimatedCounter value={RAFFLE_CONFIG.scholarshipEconomicMXN} prefix="$" />
                    </div>
                    <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                      Una beca de manutención mensual de{' '}
                      <strong>
                        <AnimatedCounter value={RAFFLE_CONFIG.scholarshipMonthlyMXN} prefix="$" /> durante dos años
                      </strong>
                      , que les permite enfocarse en sus estudios y amplía el acceso a oportunidades de desarrollo académico.
                    </p>
                  </div>

                  <div className="pt-2 flex items-center gap-4">
                    <Calendar size={32} className="text-[#4187fb] shrink-0" />
                    <div>
                      <div className="grid grid-cols-12 gap-2 max-w-sm">
                        {Array.from({ length: 24 }).map((_, idx) => (
                            <motion.span
                                key={idx}
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.03 }}
                                className="w-3.5 h-3.5 rounded-full bg-[#4187fb] inline-block"
                            />
                        ))}
                      </div>
                      <span className="text-xs sm:text-sm text-slate-600 font-semibold mt-2 block">
                        <AnimatedCounter value={24} /> meses de apoyo económico continuo
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Tarjeta Naranja Pastel */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="bg-[#fdf2ea] rounded-3xl p-8 sm:p-11 flex flex-col justify-between space-y-8"
                >
                  <div className="space-y-4">
                    <div className="text-4xl sm:text-6xl font-extrabold text-[#ee7d31] tracking-tight">
                      <AnimatedCounter value={RAFFLE_CONFIG.scholarshipAccompanimentMXN} prefix="$" />
                    </div>
                    <p className="text-base sm:text-lg text-slate-700 leading-relaxed">
                      El acompañamiento, la formación y la operación del programa.
                    </p>
                  </div>

                  <ul className="space-y-3.5 text-sm sm:text-base font-bold text-slate-800">
                    <li className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#ee7d31] text-white flex items-center justify-center shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span>Acompañamiento para impulsar su desarrollo personal.</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#ee7d31] text-white flex items-center justify-center shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span>Sesiones grupales de formación en habilidades.</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#ee7d31] text-white flex items-center justify-center shrink-0">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span>Una comunidad de pares que se convierte en una red propia.</span>
                    </li>
                  </ul>
                </motion.div>
              </div>

              {/* Tarjeta de cierre y agradecimiento con acento dorado */}
              <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="gold-winner-card gold-shimmer rounded-3xl p-7 sm:p-11 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
              >
                <div className="space-y-2.5 max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#9a670f]">
                    <Heart size={16} className="text-[#b47b14]" />
                    Campaña concluida • Comité Aragonenes
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1a2542]">
                    ¡Muchas gracias a todas las personas que sumaron su parte!
                  </h3>
                  <p className="text-sm sm:text-base text-[#5c3d0c] leading-relaxed">
                    La etapa de venta de boletos finalizó el {RAFFLE_RESULTS.drawCompletedDateText}. Todo lo recaudado con los{' '}
                    <strong>{RAFFLE_RESULTS.finalTicketsSold} boletos</strong> registrados suma directamente al fondo de becas de
                    la Fundación FLAG IAP.
                  </p>
                </div>
                <a
                    href={safeOfficialCampaignUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#1a2542] hover:bg-[#25355e] text-[#f6dc8a] font-extrabold text-sm sm:text-base px-7 py-4 rounded-full shadow-md transition shrink-0 inline-flex items-center gap-2"
                >
                  <span>Seguir apoyando en todosparauno.org</span>
                  <ExternalLink size={17} />
                </a>
              </motion.div>
            </div>
          </section>

          {/* PREMIOS Y GANADORES */}
          <section id="premios" className="py-16 sm:py-24 px-5 sm:px-10 lg:px-16 max-w-[1440px] mx-auto scroll-mt-28">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-3xl space-y-3 mb-12"
            >
              <span className="gold-badge gold-shimmer inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full">
                <Trophy size={14} className="text-[#b47b14]" />
                Resultados Oficiales • {RAFFLE_CONFIG.drawShortDate}
              </span>
              <WaveHeading
                  text="Conoce a los ganadores de los 3 premios del sorteo."
                  className="text-3xl sm:text-5xl lg:text-6xl text-[#4187fb]"
              />
              <p className="text-base sm:text-lg text-slate-600 pt-1">
                Selecciona cada lugar para consultar los detalles del premio y entrega. Todos los premios pueden ser transferidos a un tercero o donados directamente a la Fundación FLAG.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Tarjetas Selectoras */}
              <div className="lg:col-span-5 space-y-4">
                {PRIZES_LIST.map((prize, idx) => {
                  const isSelected = selectedPrizeIndex === idx;
                  return (
                      <motion.button
                          key={prize.id}
                          type="button"
                          onClick={() => setSelectedPrizeIndex(idx)}
                          initial={{ opacity: 0, x: -28, y: 16 }}
                          whileInView={{ opacity: 1, x: 0, y: 0 }}
                          viewport={{ once: true, amount: 0.3 }}
                          transition={{ duration: 0.45, delay: idx * 0.12 }}
                          whileHover={{ scale: 1.015 }}
                          whileTap={{ scale: 0.99 }}
                          className={`w-full text-left p-6 sm:p-7 rounded-3xl transition-colors cursor-pointer border-2 flex items-start justify-between gap-4 ${
                              isSelected
                                  ? 'bg-white border-[#d49b27] shadow-lg'
                                  : 'bg-white/75 hover:bg-white border-transparent hover:border-[#d49b27]/40'
                          }`}
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2">
                            <FlagStar
                                variant={idx === 0 ? 'jaffa' : idx === 1 ? 'blueberry' : 'pink'}
                                size={20}
                                spinDuration={13 + idx * 5}
                                spinReverse={idx === 1}
                            />
                            <span className="text-xs font-extrabold uppercase tracking-wider text-[#ee7d31]">
                              {prize.place} • {prize.badge}
                            </span>
                          </div>
                          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                            {prize.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600">
                            {prize.highlight}
                          </p>
                          {prize.winner && (
                              <div className="pt-2 flex flex-wrap items-center gap-2">
                                <span className="gold-badge gold-shimmer inline-flex items-center gap-1.5 text-xs font-extrabold px-3 py-1 rounded-full">
                                  <Trophy size={13} className="text-[#b47b14]" />
                                  Ganador(a): {prize.winner.name}
                                </span>
                              </div>
                          )}
                        </div>
                        <span
                            className={`w-9 h-9 rounded-full flex items-center justify-center font-extrabold text-xs shrink-0 mt-1 transition-colors ${
                                isSelected ? 'bg-[#1a2542] text-[#f6dc8a]' : 'bg-slate-100 text-slate-500'
                            }`}
                        >
                          0{idx + 1}
                        </span>
                      </motion.button>
                  );
                })}
              </div>

              {/* Tarjeta Principal del Premio Activo */}
              <motion.div
                  initial={{ opacity: 0, x: 28, y: 20 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  className="lg:col-span-7"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                      key={activePrize.id}
                      initial={{ opacity: 0, y: 14, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -14, scale: 0.98 }}
                      transition={{ duration: 0.28 }}
                      className="bg-white rounded-[2rem] p-8 sm:p-12 border border-[#d4a02c]/35 shadow-xl relative overflow-hidden"
                  >
                    <FlagStar
                        variant={selectedPrizeIndex === 0 ? 'yellow' : selectedPrizeIndex === 1 ? 'blueberry' : 'pink'}
                        size={36}
                        spinDuration={16}
                        className="absolute top-6 right-6 opacity-80"
                    />

                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                      <div className="md:col-span-5 bg-[#e3edfe]/60 rounded-3xl p-7 flex flex-col items-center justify-center">
                        <PrizeIllustration theme={activePrize.theme} />
                        <span className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#4187fb] bg-white px-3.5 py-1 rounded-full shadow-2xs">
                          {activePrize.place}
                        </span>
                      </div>

                      <div className="md:col-span-7 space-y-4">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-[#ee7d31]">
                          {activePrize.badge}
                        </span>
                        <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                          {activePrize.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {activePrize.description}
                        </p>

                        <ul className="space-y-2.5 pt-2">
                          {activePrize.details.map((detail, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm font-semibold text-slate-700">
                                <span className="w-5 h-5 rounded-full bg-[#ee7d31] text-white flex items-center justify-center shrink-0 mt-0.5">
                                  <Check size={12} strokeWidth={3} />
                                </span>
                                <span>{detail}</span>
                              </li>
                          ))}
                        </ul>

                        <div className="pt-4 space-y-3">
                          {activePrize.winner && (
                              <div className="gold-winner-card gold-shimmer p-4 rounded-2xl space-y-1">
                                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#9a670f] flex items-center gap-1.5">
                                  <Trophy size={14} className="text-[#b47b14]" />
                                  Ganador(a) confirmado(a) • {activePrize.place}
                                </span>
                                <p className="text-lg sm:text-xl font-black text-[#1a2542]">
                                  {activePrize.winner.name}
                                </p>
                                <p className="text-xs text-[#5c3d0c]/90">
                                  El comité se pondrá en contacto para coordinar la entrega. Plazo de confirmación hasta el{' '}
                                  <strong>{RAFFLE_RESULTS.claimDeadlineText}</strong>.
                                </p>
                              </div>
                          )}
                          <button
                              type="button"
                              onClick={() => setIsLegalOpen(true)}
                              className="text-xs sm:text-sm font-bold text-[#4187fb] hover:underline cursor-pointer px-1 py-1"
                          >
                            Ver cláusula legal →
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            </div>
          </section>

          {/* COMITÉ ORGANIZADOR ARAGONENES */}
          <section id="comite" className="bg-[#4187fb] text-white py-16 sm:py-24 px-5 sm:px-10 lg:px-16 scroll-mt-28">
            <div className="max-w-[1440px] mx-auto space-y-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <div className="inline-flex items-center gap-2 text-[#fde85f] text-xs sm:text-sm font-extrabold uppercase tracking-widest">
                    <Sparkles size={16} />
                    <span>Atención directa • FES Aragón</span>
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                    Comité Organizador Aragonenes.
                  </h2>
                  <p className="text-base sm:text-lg text-white/95">
                    ¿Resultaste ganador o tienes alguna duda sobre la entrega de premios y el cierre de la campaña? Escríbele por WhatsApp a cualquiera de los integrantes del comité:
                  </p>
                </div>

                <a
                    href={getSafeExternalUrl(RAFFLE_RESULTS.youtubeWatchUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gold-pill-btn gold-shimmer font-extrabold text-sm sm:text-base px-8 py-4 rounded-full shrink-0 inline-flex items-center gap-2 self-start md:self-auto"
                >
                  <PlayCircle size={19} />
                  <span>Ver video oficial del sorteo</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {ARAGONENES_MEMBERS.map((member, index) => {
                  const safeWaUrl = buildSafeWhatsAppUrl(
                      member.whatsappNumber,
                      `¡Hola ${member.name}! Te escribo respecto a los resultados de la rifa Todos para Uno del Comité Aragonenes.`
                  );
                  return (
                      <motion.a
                          key={member.id}
                          href={safeWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          initial={{ opacity: 0, y: 18 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.08 }}
                          className="bg-white text-slate-900 rounded-3xl p-7 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 flex flex-col justify-between group"
                      >
                        <div className="flex items-center justify-between">
                          <div className="w-13 h-13 rounded-2xl bg-[#e3edfe] text-[#4187fb] font-extrabold text-xl flex items-center justify-center">
                            {member.name.charAt(0)}
                          </div>
                          <FlagStar
                              variant={index % 2 === 0 ? 'yellow' : 'pink'}
                              size={30}
                              spinDuration={14 + index * 4}
                              spinReverse={index % 2 === 1}
                          />
                        </div>

                        <div className="my-6">
                          <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">
                            Equipo Aragonenes
                          </span>
                          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                            {member.name}
                          </h3>
                        </div>

                        <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm font-extrabold text-[#4187fb] group-hover:text-[#b47b14] transition">
                          <span className="inline-flex items-center gap-1.5">
                            <MessageCircle size={17} />
                            Enviar WhatsApp
                          </span>
                          <ArrowUpRight size={17} />
                        </div>
                      </motion.a>
                  );
                })}
              </div>
            </div>
          </section>

          {/* PREGUNTAS FRECUENTES */}
          <section id="faqs" className="bg-white py-16 sm:py-24 px-5 sm:px-10 lg:px-16 scroll-mt-28">
            <div className="max-w-4xl mx-auto space-y-10">
              <h2 className="text-3xl sm:text-5xl font-extrabold text-center text-slate-950 tracking-tight">
                Preguntas frecuentes
              </h2>

              <div className="divide-y divide-slate-200 border-y border-slate-200">
                {RAFFLE_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                      <div key={idx} className="py-5 sm:py-6">
                        <button
                            type="button"
                            onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                            className="w-full flex items-center justify-between gap-4 text-left font-bold text-base sm:text-lg text-slate-900 hover:text-[#4187fb] transition cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <span className="text-[#4187fb] shrink-0">
                            {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                          </span>
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                              <motion.p
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="text-sm sm:text-base text-slate-600 leading-relaxed pt-3 overflow-hidden"
                              >
                                {faq.answer}
                              </motion.p>
                          )}
                        </AnimatePresence>
                      </div>
                  );
                })}
              </div>

              <div className="text-center pt-2">
                <button
                    type="button"
                    onClick={() => setIsLegalOpen(true)}
                    className="inline-flex items-center gap-2 text-sm font-extrabold text-[#4187fb] hover:underline cursor-pointer"
                >
                  <ShieldCheck size={19} className="text-[#b47b14]" />
                  <span>Abrir documento íntegro de Términos y Condiciones Oficiales</span>
                </button>
              </div>
            </div>
          </section>

          {/* PRE-FOOTER AMARILLO OFICIAL */}
          <section className="bg-[#fde85f] text-slate-950 py-16 sm:py-24 px-5 sm:px-10 lg:px-16">
            <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16">
              <TodosParaUnoLogo darkText className="w-60 sm:w-72 h-auto shrink-0" />

              <div className="space-y-5 text-center md:text-left max-w-md">
                <p className="text-2xl sm:text-3xl font-normal leading-snug text-slate-950">
                  Cada quien pone una parte. Entre todos hacemos posible el camino.
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  <a
                      href={safeOfficialCampaignUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#4187fb] hover:bg-blue-600 text-white font-bold text-sm sm:text-base px-8 py-3.5 rounded-full shadow-md transition"
                  >
                    Suma tu parte
                  </a>
                  <span className="text-xs sm:text-sm font-bold text-slate-900">
                    ¡Gracias por participar! Sorteo finalizado
                  </span>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* FOOTER OFICIAL */}
        <footer className="bg-[#4187fb] text-white py-14 sm:py-16 px-5 sm:px-10 lg:px-16">
          <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <a
                  href={safeFoundationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:opacity-90 transition"
              >
                <FlagFullWhiteLogo />
              </a>
              <p className="text-xs sm:text-sm text-white/90 max-w-sm leading-relaxed">
                Campaña oficial{' '}
                <a
                    href={safeOfficialCampaignUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-bold hover:text-[#fde85f]"
                >
                  Todos para Uno 2026
                </a>{' '}
                • Rifa con causa organizada por el <strong>{RAFFLE_CONFIG.committeeName}</strong> ({RAFFLE_CONFIG.facultyName}).
              </p>

              <div className="flex items-center gap-3 pt-1">
                <a
                    href={getSafeExternalUrl(RAFFLE_CONFIG.socialLinks.instagram)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram oficial Fundación FLAG"
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white hover:text-[#4187fb] flex items-center justify-center transition"
                >
                  <SocialSvgIcon network="instagram" className="w-5 h-5" />
                </a>
                <a
                    href={getSafeExternalUrl(RAFFLE_CONFIG.socialLinks.facebook)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook oficial Fundación FLAG"
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white hover:text-[#4187fb] flex items-center justify-center transition"
                >
                  <SocialSvgIcon network="facebook" className="w-5 h-5" />
                </a>
                <a
                    href={getSafeExternalUrl(RAFFLE_CONFIG.socialLinks.linkedin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn oficial Fundación FLAG"
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white hover:text-[#4187fb] flex items-center justify-center transition"
                >
                  <SocialSvgIcon network="linkedin" className="w-5 h-5" />
                </a>
                <a
                    href={getSafeExternalUrl(RAFFLE_CONFIG.socialLinks.youtube)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube oficial Fundación FLAG"
                    className="w-10 h-10 rounded-full bg-white/15 hover:bg-white hover:text-[#4187fb] flex items-center justify-center transition"
                >
                  <SocialSvgIcon network="youtube" className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-3 text-sm font-medium">
              <a
                  href={getSafeExternalUrl(RAFFLE_CONFIG.aboutUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/95 hover:text-[#fde85f] hover:underline transition"
              >
                Quiénes somos
              </a>
              <a
                  href={getSafeExternalUrl(RAFFLE_CONFIG.talentUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/95 hover:text-[#fde85f] hover:underline transition"
              >
                Talento FLAG
              </a>
              <a
                  href={getSafeExternalUrl(RAFFLE_CONFIG.newsUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/95 hover:text-[#fde85f] hover:underline transition"
              >
                Novedades
              </a>
              <a
                  href={getSafeExternalUrl(RAFFLE_CONFIG.contactUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/95 hover:text-[#fde85f] hover:underline transition"
              >
                Contacto
              </a>
            </div>

            <div className="lg:col-span-3 space-y-3 text-sm font-medium">
              <a
                  href={getSafeExternalUrl(RAFFLE_CONFIG.socialLinks.email)}
                  className="block text-white/95 hover:text-[#fde85f] hover:underline transition"
              >
                contacto@fundacionflag.org
              </a>
              <a
                  href={getSafeExternalUrl(RAFFLE_CONFIG.socialLinks.instagram)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/95 hover:text-[#fde85f] hover:underline transition"
              >
                <SocialSvgIcon network="instagram" className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a
                  href={getSafeExternalUrl(RAFFLE_CONFIG.socialLinks.linkedin)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/95 hover:text-[#fde85f] hover:underline transition"
              >
                <SocialSvgIcon network="linkedin" className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                  href={getSafeExternalUrl(RAFFLE_CONFIG.socialLinks.facebook)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/95 hover:text-[#fde85f] hover:underline transition"
              >
                <SocialSvgIcon network="facebook" className="w-4 h-4" />
                <span>Facebook</span>
              </a>
            </div>

            <div className="lg:col-span-2 space-y-3 text-sm font-medium">
              <a
                  href={getSafeExternalUrl(RAFFLE_CONFIG.privacyUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-white/95 hover:text-[#fde85f] hover:underline transition"
              >
                Aviso de privacidad
              </a>
              <button
                  type="button"
                  onClick={() => setIsLegalOpen(true)}
                  className="block text-left text-[#fde85f] font-bold hover:underline cursor-pointer transition"
              >
                Bases legales rifa
              </button>
            </div>
          </div>
        </footer>

        <LegalModal isOpen={isLegalOpen} onClose={() => setIsLegalOpen(false)} />
      </div>
  );
}