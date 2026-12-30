import { useMemo, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  ArrowRight,
  CheckCircle2,
  X,
  Menu,
} from 'lucide-react';
import BrandLogo from './components/BrandLogo';
import { PROJECTS, SERVICES } from './data/projects';

const PHONE_DISPLAY = '069 887 2436';
const PHONE_TEL = '0698872436';
const WHATSAPP_URL = 'https://wa.me/27698872436';
const EMAIL = 'info@mancinzaconsultingengineers';
const LOCATION = 'Pretoria, Gauteng';

const CATEGORIES = ['All', 'Civil Infrastructure', 'Structural', 'Turnkey Builds'];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'Civil & Municipal Infrastructure',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  }

  const whatsappInquiryHref = `${WHATSAPP_URL}?text=${encodeURIComponent(
    `Hi Mancinza Consulting Engineers, my name is ${form.name || 'a client'} (${form.phone || ''}). I'd like to discuss ${form.service}. ${form.notes}`
  )}`;

  return (
    <div id="top" className="min-h-screen flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F7F6F2]/95 backdrop-blur border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
          <BrandLogo />

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-stone-700">
            <a href="#services" className="hover:text-[#C06C2B] transition-colors">
              Services
            </a>
            <a href="#projects" className="hover:text-[#C06C2B] transition-colors">
              Projects
            </a>
            <a href="#about" className="hover:text-[#C06C2B] transition-colors">
              About
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2F3640] text-white hover:bg-[#1E242B] transition-colors"
            >
              Request Consultation
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg border border-stone-300 text-stone-800"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-stone-200 bg-[#F7F6F2] px-4 py-4 space-y-3 text-sm font-medium">
            <a
              href="#services"
              onClick={() => setMenuOpen(false)}
              className="block py-1.5 text-stone-800"
            >
              Services
            </a>
            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
              className="block py-1.5 text-stone-800"
            >
              Projects
            </a>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="block py-1.5 text-stone-800"
            >
              About
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="block text-center py-2.5 rounded-lg bg-[#2F3640] text-white"
            >
              Request Consultation
            </a>
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="relative bg-[#1E242B] text-white overflow-hidden">
        <img
          src="/images/hero-engineers.jpg"
          alt="Mancinza civil engineers inspecting reinforcement steel on site"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-28">
          <div className="max-w-2xl space-y-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E59A5E]">
              <MapPin className="w-4 h-4" />
              {LOCATION}
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-black leading-tight">
              Civil engineering and turnkey delivery built to last.
            </h1>
            <p className="text-stone-200 text-base sm:text-lg leading-relaxed">
              Mancinza Consulting Engineers supports municipalities, developers, and
              commercial clients across Pretoria and Gauteng with practical design,
              site supervision, and accountable execution.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#C06C2B] hover:bg-[#a85b20] text-white font-semibold text-sm transition-colors"
              >
                Book Site Consultation
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={`tel:${PHONE_TEL}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" />
                {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-xl mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C06C2B]">
            Capabilities
          </p>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E242B] mt-2">
            Engineering & Construction Services
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-xl border border-stone-200 p-6 shadow-xs"
            >
              <h3 className="font-serif font-bold text-lg text-[#2F3640]">
                {service.title}
              </h3>
              <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-16 bg-white border-y border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C06C2B]">
                Track Record
              </p>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E242B] mt-2">
                Selected Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#2F3640] text-white'
                        : 'bg-[#F7F6F2] text-stone-700 border border-stone-200 hover:bg-stone-200/60'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="rounded-xl border border-stone-200 overflow-hidden bg-[#F7F6F2] flex flex-col"
              >
                <div className="aspect-16/10 bg-stone-800 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-[#C06C2B]">
                      {project.category} · {project.location}
                    </div>
                    <h3 className="font-serif font-bold text-lg text-[#1E242B] mt-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-stone-600 mt-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="self-start text-xs font-bold uppercase tracking-wider text-[#2F3640] hover:text-[#C06C2B] inline-flex items-center gap-1.5"
                  >
                    View Case Study
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About / Field Operations */}
      <section id="about" className="py-16 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <div className="rounded-2xl overflow-hidden border border-stone-200 bg-stone-900">
            <img
              src="/images/site-office.jpg"
              alt="Engineer reviewing drawings inside site office"
              className="w-full h-full object-cover aspect-16/10"
            />
          </div>
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C06C2B]">
              About Mancinza
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E242B]">
              Hands-on oversight from drawing board to handover.
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Operating out of {LOCATION}, we bridge consulting engineering and
              practical site delivery. Clients get clear documentation, realistic
              timelines, and direct engineering supervision where it matters most.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 bg-white border-t border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10">
          <div className="space-y-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#C06C2B]">
              Get In Touch
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#1E242B]">
              Request a Consultation
            </h2>
            <p className="text-stone-600 leading-relaxed">
              Share your site location, scope, and timeline. We respond directly by
              phone, WhatsApp, or email.
            </p>

            <div className="space-y-3 text-sm">
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center gap-3 text-stone-800 hover:text-[#C06C2B]"
              >
                <Phone className="w-4 h-4 text-[#C06C2B]" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3 text-stone-800 hover:text-[#C06C2B]"
              >
                <Mail className="w-4 h-4 text-[#C06C2B]" />
                {EMAIL}
              </a>
              <div className="flex items-center gap-3 text-stone-800">
                <MapPin className="w-4 h-4 text-[#C06C2B]" />
                {LOCATION}
              </div>
            </div>
          </div>

          <div className="bg-[#F7F6F2] rounded-2xl border border-stone-200 p-6">
            {submitted ? (
              <div className="space-y-4 py-4">
                <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-5 h-5" />
                  Inquiry prepared
                </div>
                <p className="text-sm text-stone-600">
                  Send your brief directly via WhatsApp or reset the form to edit.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={whatsappInquiryHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#2F3640] text-white text-sm font-semibold"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-4 py-2.5 rounded-lg border border-stone-300 text-sm font-semibold text-stone-800"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Full Name / Organization
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-stone-300 text-sm"
                    placeholder="e.g. Thabo Dlamini / Metro Developments"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Phone or WhatsApp
                  </label>
                  <input
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-stone-300 text-sm"
                    placeholder="069 887 2436"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Service Needed
                  </label>
                  <select
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-stone-300 text-sm"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Project Notes
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-stone-300 text-sm"
                    placeholder="Suburb, approximate scope, or timeline..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#C06C2B] hover:bg-[#a85b20] text-white font-semibold text-sm transition-colors"
                >
                  Continue to Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-[#1E242B] text-stone-300 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <BrandLogo dark />
          <div className="text-xs space-y-1 sm:text-right">
            <div>{LOCATION} · {PHONE_DISPLAY}</div>
            <div>{EMAIL}</div>
          </div>
        </div>
      </footer>

      {/* Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/60 p-4 flex items-center justify-center">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-xl">
            <div className="aspect-16/9 bg-stone-900">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold text-[#C06C2B]">
                    {selectedProject.category} · {selectedProject.location}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#1E242B]">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg hover:bg-stone-100"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-sm text-stone-600">
                <strong className="text-stone-900">Challenge:</strong>{' '}
                {selectedProject.challenge}
              </p>
              <p className="text-sm text-stone-600">
                <strong className="text-stone-900">Outcome:</strong>{' '}
                {selectedProject.outcome}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}