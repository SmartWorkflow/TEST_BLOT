/* ============================================================================
   Smart Acquisition Solutions — Full Website
   Single JSX file containing all components

   Dependencies: react, react-dom, lucide-react, tailwindcss
   Font: Inter (Google Fonts)
   ============================================================================ */

import React, { useState, useEffect } from 'react';
import {
  Menu, X, ChevronDown, Phone, ArrowRight, Play, TrendingUp, Users,
  MapPin, Zap, Shield, Award, BarChart3, Mail, MessageSquare, Radio,
  Send, Database, Search, DollarSign, Bot, LayoutDashboard, Crosshair,
  List, Rocket, Star, TrendingDown, Calendar, CheckCircle2, Download,
  Quote, Building2, Target, Globe, Linkedin, Twitter, Facebook, Instagram,
} from 'lucide-react';


/* ──────────────────────────────────────────────
   NAVBAR
   ────────────────────────────────────────────── */

const serviceLinks = [
  'Direct Mail Marketing', 'Cold Calling Systems', 'SMS Campaigns',
  'Voice Broadcasting', 'Email Blast Campaigns', 'Lead List Building',
  'Skip Tracing', 'Cash Buyer Research', 'AI Receptionist', 'Acquisition CRM Setup',
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0a0f1e]/95 backdrop-blur-md shadow-2xl border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0ea5e9] to-[#0369a1] flex items-center justify-center">
              <span className="text-white font-black text-sm">SAS</span>
            </div>
            <div>
              <span className="text-white font-bold text-lg leading-tight block">Smart Acquisition</span>
              <span className="text-[#0ea5e9] text-xs font-medium tracking-widest uppercase">Solutions</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <a href="#services" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Services</a>
            <div className="relative group">
              <button
                className="flex items-center gap-1 text-gray-300 hover:text-white text-sm font-medium transition-colors"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                Solutions <ChevronDown size={14} />
              </button>
              {servicesOpen && (
                <div
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-[#0f172a] border border-white/10 rounded-xl shadow-2xl p-2"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  {serviceLinks.map((s) => (
                    <a key={s} href="#services" className="block px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors">{s}</a>
                  ))}
                </div>
              )}
            </div>
            <a href="#process" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">How It Works</a>
            <a href="#results" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">Results</a>
            <a href="#about" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">About</a>
          </div>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+18005550000" className="flex items-center gap-2 text-gray-300 hover:text-white text-sm font-medium transition-colors">
              <Phone size={14} /> <span>(800) 555-0000</span>
            </a>
            <a href="#contact" className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-sky-500/25">
              Book Free Strategy Call
            </a>
          </div>

          <button className="lg:hidden text-white p-2" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#0a0f1e] border-t border-white/10 px-6 py-6 space-y-4">
          {['Services', 'How It Works', 'Results', 'About'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} className="block text-gray-300 hover:text-white font-medium transition-colors" onClick={() => setMobileOpen(false)}>{item}</a>
          ))}
          <a href="#contact" className="block bg-[#0ea5e9] text-white text-center font-semibold px-5 py-3 rounded-lg mt-4" onClick={() => setMobileOpen(false)}>Book Free Strategy Call</a>
        </div>
      )}
    </nav>
  );
}


/* ──────────────────────────────────────────────
   HERO
   ────────────────────────────────────────────── */

const heroStats = [
  { value: '2.4M+', label: 'Leads Delivered' },
  { value: '12K+', label: 'Campaigns Launched' },
  { value: '48', label: 'States Covered' },
  { value: '9 Yrs', label: 'Industry Experience' },
];

const heroLeads = [
  { name: 'Robert M.', location: 'Phoenix, AZ', type: 'Absentee Owner', score: 94, status: 'Hot' },
  { name: 'Sarah T.', location: 'Dallas, TX', type: 'Tax Delinquent', score: 88, status: 'Warm' },
  { name: 'James K.', location: 'Atlanta, GA', type: 'Probate Lead', score: 97, status: 'Hot' },
  { name: 'Linda W.', location: 'Orlando, FL', type: 'Vacant Property', score: 82, status: 'Warm' },
  { name: 'Carlos R.', location: 'Houston, TX', type: 'Pre-Foreclosure', score: 91, status: 'Hot' },
];

const heroChannels = [
  { label: 'Direct Mail', pct: 78, color: '#0ea5e9' },
  { label: 'Cold Calling', pct: 91, color: '#10b981' },
  { label: 'SMS', pct: 85, color: '#f59e0b' },
  { label: 'Email', pct: 72, color: '#6366f1' },
];

function Hero() {
  return (
    <section className="relative min-h-screen bg-[#0a0f1e] overflow-hidden flex items-center pt-20">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-[#0ea5e9]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#10b981]/6 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 rounded-full px-4 py-2 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#0ea5e9] animate-pulse" />
              <span className="text-[#0ea5e9] text-xs font-semibold tracking-wider uppercase">U.S. Real Estate Acquisition Systems</span>
            </div>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              Done-For-You{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]">Acquisition</span>{' '}
              Systems That Generate Off-Market Seller Leads
            </h1>

            <p className="text-gray-400 text-lg lg:text-xl leading-relaxed mb-10 max-w-xl">
              We help investors, wholesalers, and acquisition teams scale with direct mail, cold calling, SMS, email, and data-driven outbound marketing — all managed under one roof.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <a href="#contact" className="group flex items-center gap-2 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold px-7 py-4 rounded-xl transition-all duration-200 hover:shadow-xl hover:shadow-sky-500/30 hover:-translate-y-0.5">
                Book Free Strategy Call <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#leads" className="group flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white font-bold px-7 py-4 rounded-xl transition-all duration-200">
                <Play size={16} className="text-[#0ea5e9]" /> Get Sample Leads
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10">
              {heroStats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl lg:text-3xl font-black text-white mb-1">{s.value}</div>
                  <div className="text-gray-500 text-xs font-medium uppercase tracking-wide">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Dashboard Visual */}
          <div className="relative">
            <div className="bg-[#0f172a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="text-gray-500 text-xs font-medium">SAS Acquisition CRM — Live Pipeline</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-emerald-400 text-xs">Live</span>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { icon: Users, label: 'New Leads Today', val: '247', trend: '+18%', color: 'text-sky-400' },
                    { icon: TrendingUp, label: 'Appointments', val: '38', trend: '+24%', color: 'text-emerald-400' },
                    { icon: Zap, label: 'Campaigns Active', val: '12', trend: 'Running', color: 'text-amber-400' },
                  ].map(({ icon: Icon, label, val, trend, color }) => (
                    <div key={label} className="bg-white/4 rounded-xl p-4">
                      <Icon size={16} className={`${color} mb-2`} />
                      <div className="text-xl font-black text-white">{val}</div>
                      <div className="text-gray-500 text-xs">{label}</div>
                      <div className={`text-xs font-semibold ${color} mt-1`}>{trend}</div>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Channel Performance</div>
                  <div className="space-y-2.5">
                    {heroChannels.map((c) => (
                      <div key={c.label} className="flex items-center gap-3">
                        <span className="text-gray-400 text-xs w-24">{c.label}</span>
                        <div className="flex-1 bg-white/5 rounded-full h-2">
                          <div className="h-2 rounded-full transition-all duration-1000" style={{ width: `${c.pct}%`, backgroundColor: c.color }} />
                        </div>
                        <span className="text-gray-300 text-xs w-8 text-right">{c.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-3">Recent Leads</div>
                  <div className="space-y-2">
                    {heroLeads.map((lead, i) => (
                      <div key={i} className="flex items-center justify-between bg-white/3 hover:bg-white/6 rounded-xl px-4 py-3 transition-colors cursor-default">
                        <div className="flex items-center gap-3">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center text-white text-xs font-bold">{lead.name[0]}</div>
                          <div>
                            <div className="text-white text-sm font-semibold">{lead.name}</div>
                            <div className="flex items-center gap-1 text-gray-500 text-xs"><MapPin size={10} />{lead.location}</div>
                          </div>
                        </div>
                        <div className="text-center hidden sm:block"><div className="text-gray-400 text-xs">{lead.type}</div></div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-300 text-xs font-semibold">{lead.score}</span>
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${lead.status === 'Hot' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'}`}>{lead.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-[#10b981] rounded-2xl px-5 py-3 shadow-xl shadow-emerald-500/20">
              <div className="text-white text-lg font-black">47%</div>
              <div className="text-emerald-100 text-xs">Avg. Response Rate</div>
            </div>
            <div className="absolute -top-4 -right-4 bg-[#0f172a] border border-white/10 rounded-2xl px-5 py-3 shadow-xl">
              <div className="text-white text-lg font-black">$4.12</div>
              <div className="text-gray-400 text-xs">Avg. Cost Per Lead</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ──────────────────────────────────────────────
   TRUST BAR
   ────────────────────────────────────────────── */

const trustBadges = [
  { icon: Shield, text: 'TCPA Compliant' },
  { icon: Award, text: 'DNC Scrubbed Lists' },
  { icon: Users, text: 'U.S.-Based Operations' },
  { icon: BarChart3, text: 'Verified Data Sources' },
];

const integrationLogos = ['PropStream', 'BatchLeads', 'REIPro', 'DealMachine', 'FreedomSoft', 'Podio'];

function TrustBar() {
  return (
    <section className="bg-[#050810] border-y border-white/5 py-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          {trustBadges.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-2 text-gray-400">
              <Icon size={14} className="text-[#0ea5e9]" />
              <span className="text-xs font-semibold uppercase tracking-wider">{text}</span>
            </div>
          ))}
        </div>
        <div className="flex flex-col items-center gap-4">
          <p className="text-gray-600 text-xs uppercase tracking-widest font-semibold">Integrates & Works Alongside</p>
          <div className="flex flex-wrap justify-center gap-8">
            {integrationLogos.map((logo) => (
              <span key={logo} className="text-gray-600 hover:text-gray-400 font-bold text-sm tracking-wide transition-colors cursor-default">{logo}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


/* ──────────────────────────────────────────────
   SERVICES
   ────────────────────────────────────────────── */

const services = [
  { icon: Mail, title: 'Direct Mail Marketing', color: 'text-sky-400', bg: 'bg-sky-400/10', border: 'border-sky-400/20', tagline: 'Dominate your farm area with targeted mail.', solve: 'Low seller response from digital-only outreach.', benefit: 'Postcards and letters that get opened, read, and responded to by motivated sellers.', roi: 'Avg. 3–8% response rates on highly targeted lists', for: 'Wholesalers, fix-and-flip investors, acquisition teams' },
  { icon: Phone, title: 'Cold Calling Systems', color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20', tagline: 'Scale human outreach without the overhead.', solve: 'Building and managing a calling operation from scratch.', benefit: 'Fully managed cold calling with scripts, dialing infrastructure, and trained callers targeting your market.', roi: 'Up to 120+ calls/hour per agent with multi-line dialing', for: 'Acquisition managers, investors scaling deal flow' },
  { icon: MessageSquare, title: 'SMS Campaigns', color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20', tagline: 'The highest open-rate channel in real estate.', solve: 'Getting seller responses within 24 hours.', benefit: 'Compliant SMS campaigns with A/B tested copy, real-time replies, and CRM follow-up automation.', roi: '98% open rate, 45% reply rate on motivated seller lists', for: 'Investors, agents, property acquisition firms' },
  { icon: Radio, title: 'Voice Broadcasting / RVM', color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/20', tagline: 'Drop personalized messages into voiceboxes at scale.', solve: 'Reaching thousands of sellers without live dial time.', benefit: 'Ringless voicemail drops and voice broadcasts that reach sellers directly with your custom message.', roi: '10,000+ drops per hour with zero agent time', for: 'High-volume wholesalers, national investors' },
  { icon: Send, title: 'Email Blast Campaigns', color: 'text-violet-400', bg: 'bg-violet-400/10', border: 'border-violet-400/20', tagline: 'Automated email nurture at enterprise scale.', solve: 'Converting leads that don\'t respond to calls or text.', benefit: 'Email sequences targeting sellers, cash buyers, agents, and investors with segmented copy and deliverability optimization.', roi: 'Avg. 28% open rates on investor-targeted lists', for: 'Acquisition teams, agents, investment firms' },
  { icon: Database, title: 'Lead List Building', color: 'text-cyan-400', bg: 'bg-cyan-400/10', border: 'border-cyan-400/20', tagline: 'The data foundation of every successful campaign.', solve: 'Wasting money on cold, unqualified leads.', benefit: 'Absentee owner, probate, tax delinquent, pre-foreclosure, vacant property, and cash buyer lists — built, verified, and deduplicated for your target market.', roi: '95%+ data accuracy on verified lists', for: 'All investors and acquisition professionals' },
  { icon: Search, title: 'Skip Tracing', color: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20', tagline: 'Find seller contact info when no one else can.', solve: 'Missing phone numbers and emails for off-market sellers.', benefit: 'Multi-source skip tracing that appends verified phone numbers, emails, and social profiles to your property lists.', roi: 'Up to 92% match rate across residential properties', for: 'Wholesalers, flippers, national acquisition teams' },
  { icon: DollarSign, title: 'Cash Buyer Research', color: 'text-teal-400', bg: 'bg-teal-400/10', border: 'border-teal-400/20', tagline: 'Build your buyer pipeline as fast as your deal flow.', solve: 'Not having buyers ready when you have a contract.', benefit: 'Verified cash buyer lists sourced from public records — filtered by purchase history, price point, and market area.', roi: 'Close deals faster by matching buyers to inventory', for: 'Wholesalers, bird dogs, real estate agents' },
  { icon: Bot, title: 'AI Receptionist Solutions', color: 'text-pink-400', bg: 'bg-pink-400/10', border: 'border-pink-400/20', tagline: 'Never miss a motivated seller call again.', solve: 'Leads calling after hours with zero follow-up.', benefit: 'AI-powered inbound call handling that qualifies sellers, collects property details, and routes hot leads to your acquisition team 24/7.', roi: '100% lead capture rate regardless of business hours', for: 'Investors, wholesalers, acquisition managers' },
  { icon: LayoutDashboard, title: 'Acquisition CRM Setup', color: 'text-indigo-400', bg: 'bg-indigo-400/10', border: 'border-indigo-400/20', tagline: 'Your entire deal flow in one command center.', solve: 'Losing leads in spreadsheets and missed follow-ups.', benefit: 'Full CRM buildout and integration with your existing tools — pipeline stages, automated follow-up sequences, and campaign tracking dashboards.', roi: 'Average 3x improvement in lead-to-deal conversion', for: 'Acquisition teams, investment firms, agents' },
];

function Services() {
  return (
    <section id="services" className="bg-[#0a0f1e] py-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 rounded-full px-4 py-2 mb-6">
            <span className="text-[#0ea5e9] text-xs font-semibold tracking-wider uppercase">Full-Service Acquisition</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            Every Channel. Every List.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]">All Under One Roof.</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Stop piecing together vendors. We run your entire outbound acquisition engine — from raw data to booked appointments.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div key={svc.title} className={`group relative bg-[#0f172a] border ${svc.border} rounded-2xl p-7 hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl overflow-hidden`}>
                <div className={`absolute inset-0 ${svc.bg} opacity-0 group-hover:opacity-30 transition-opacity duration-300 rounded-2xl`} />
                <div className="relative">
                  <div className={`inline-flex items-center justify-center w-11 h-11 ${svc.bg} rounded-xl mb-5`}>
                    <Icon size={20} className={svc.color} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{svc.title}</h3>
                  <p className={`${svc.color} text-sm font-medium mb-4`}>{svc.tagline}</p>
                  <div className="space-y-3 mb-5">
                    <div><span className="text-gray-500 text-xs uppercase tracking-wider font-semibold">Solves</span><p className="text-gray-400 text-sm mt-1">{svc.solve}</p></div>
                    <div><span className="text-gray-500 text-xs uppercase tracking-wider font-semibold">ROI</span><p className="text-gray-300 text-sm mt-1 font-medium">{svc.roi}</p></div>
                    <div><span className="text-gray-500 text-xs uppercase tracking-wider font-semibold">Best For</span><p className="text-gray-400 text-sm mt-1">{svc.for}</p></div>
                  </div>
                  <a href="#contact" className={`group/cta inline-flex items-center gap-2 ${svc.color} text-sm font-semibold hover:opacity-80 transition-opacity`}>
                    Get Started <ArrowRight size={14} className="group-hover/cta:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


/* ──────────────────────────────────────────────
   WHY US
   ────────────────────────────────────────────── */

const whyReasons = [
  { icon: Database, title: 'Hand-Built, Human-Verified Data', desc: 'Every list is manually reviewed and verified against multiple public and private data sources. We don\'t resell recycled databases.' },
  { icon: Globe, title: 'U.S. Property Research Expertise', desc: 'Deep knowledge of county records, MLS data, tax rolls, and probate court filings across all 48 contiguous states.' },
  { icon: Layers, title: 'True Multi-Channel Execution', desc: 'Direct mail, cold calling, SMS, RVM, and email working in coordinated sequences — not siloed campaigns.' },
  { icon: BarChart2, title: 'Full Campaign Tracking & Reporting', desc: 'Real-time dashboards showing response rates, cost-per-lead, appointments booked, and ROI by channel.' },
  { icon: Target, title: 'Custom Audience Targeting', desc: 'Hyper-segmented lists built around your exact criteria: zip code, equity position, ownership duration, property type, and more.' },
  { icon: Settings2, title: 'CRM Integration & Automation', desc: 'We plug directly into your existing CRM or build you a turnkey acquisition pipeline with automated follow-up sequences.' },
  { icon: TrendingUp, title: 'Scalable Outbound Infrastructure', desc: 'From 500 touches/month to 500,000 — our infrastructure scales with your acquisition goals without breaking your systems.' },
  { icon: Headphones, title: 'Dedicated Acquisition Support', desc: 'Your dedicated account manager understands real estate investing — not just marketing. We speak your language.' },
];

const whyMetrics = [
  { val: '2.4M+', label: 'Records Researched', sub: 'Across 48 U.S. states' },
  { val: '12,000+', label: 'Campaigns Launched', sub: 'For investors nationwide' },
  { val: '94%', label: 'Contact Accuracy', sub: 'On verified lists' },
  { val: '48 hrs', label: 'Avg. Turnaround', sub: 'From order to delivery' },
];

function WhyUs() {
  return (
    <section id="why-us" className="bg-[#050810] py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#0ea5e9]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 rounded-full px-4 py-2 mb-6">
            <span className="text-[#10b981] text-xs font-semibold tracking-wider uppercase">The Smart Acquisition Difference</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            Why Serious Investors Work With{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] to-[#34d399]">Smart Acquisition Solutions</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">We don't sell lists and disappear. We build complete acquisition systems that generate consistent, predictable off-market deal flow.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {whyMetrics.map((m) => (
            <div key={m.label} className="bg-[#0a0f1e] border border-white/8 rounded-2xl p-6 text-center hover:border-[#10b981]/30 transition-colors">
              <div className="text-4xl font-black text-white mb-2">{m.val}</div>
              <div className="text-white font-semibold text-sm mb-1">{m.label}</div>
              <div className="text-gray-500 text-xs">{m.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {whyReasons.map((r) => {
            const Icon = r.icon;
            return (
              <div key={r.title} className="group bg-[#0a0f1e] border border-white/8 rounded-2xl p-6 hover:border-[#0ea5e9]/30 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 bg-[#0ea5e9]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0ea5e9]/20 transition-colors">
                  <Icon size={18} className="text-[#0ea5e9]" />
                </div>
                <h3 className="text-white font-bold text-sm mb-2 leading-snug">{r.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{r.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-[#0ea5e9]/10 to-[#10b981]/10 border border-white/8 rounded-2xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-2xl font-black mb-2">Ready to build your off-market deal flow system?</h3>
            <p className="text-gray-400">Book a free 30-minute strategy call with an acquisition expert.</p>
          </div>
          <div className="flex gap-4 shrink-0">
            <a href="#contact" className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold px-7 py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-sky-500/25 whitespace-nowrap">Book Strategy Call</a>
            <a href="#leads" className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold px-7 py-3.5 rounded-xl transition-all whitespace-nowrap">Get Sample Leads</a>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ──────────────────────────────────────────────
   PROCESS
   ────────────────────────────────────────────── */

const processSteps = [
  { number: '01', icon: Crosshair, title: 'Strategy & Targeting', desc: 'We start with a deep-dive consultation to understand your market, investment criteria, budget, and goals. Then we map out the exact data segments and channels that will drive the highest ROI for your specific situation.', bullets: ['Market area analysis', 'Seller motivation profiling', 'Channel strategy planning', 'KPI benchmarking'], color: 'text-sky-400', bg: 'bg-sky-400/10', border: 'border-sky-400/20' },
  { number: '02', icon: List, title: 'List Building & Verification', desc: 'Our data team pulls, cleanses, and verifies your prospect lists from multiple sources including county records, MLS data, tax rolls, and proprietary databases — then runs skip tracing to append contact information.', bullets: ['Multi-source data pull', 'Deduplication & cleansing', 'Skip tracing & contact append', 'DNC scrubbing & compliance'], color: 'text-emerald-400', bg: 'bg-emerald-400/10', border: 'border-emerald-400/20' },
  { number: '03', icon: Rocket, title: 'Campaign Launch', desc: 'We execute your multi-channel outreach campaign — direct mail printed and mailed, dialers activated, SMS sequences queued, email automation live. Everything runs on a coordinated cadence to maximize touchpoints.', bullets: ['Creative design & copywriting', 'Multi-channel coordination', 'Automated follow-up sequences', 'Real-time campaign monitoring'], color: 'text-amber-400', bg: 'bg-amber-400/10', border: 'border-amber-400/20' },
  { number: '04', icon: TrendingUp, title: 'Lead Delivery & Optimization', desc: 'Qualified leads flow directly into your CRM with full contact details, property information, and motivation notes. We continuously A/B test and optimize based on response data to lower your cost-per-lead.', bullets: ['CRM-ready lead delivery', 'Appointment setting support', 'Performance reporting', 'Continuous A/B optimization'], color: 'text-rose-400', bg: 'bg-rose-400/10', border: 'border-rose-400/20' },
];

function Process() {
  return (
    <section id="process" className="bg-[#0a0f1e] py-28 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#10b981]/4 rounded-full blur-[140px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-6">
            <span className="text-gray-400 text-xs font-semibold tracking-wider uppercase">Our Proven Process</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            From Strategy to Signed Contracts —<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]">A Repeatable 4-Step System</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Every client goes through our structured onboarding and campaign framework. No guesswork, no wasted ad spend.</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-20 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-sky-400/30 via-emerald-400/30 via-amber-400/30 to-rose-400/30" />
          {processSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative group">
                <div className={`bg-[#0f172a] border ${step.border} rounded-2xl p-6 h-full hover:-translate-y-1 transition-all duration-300 hover:shadow-xl`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 ${step.bg} rounded-xl flex items-center justify-center`}>
                      <Icon size={22} className={step.color} />
                    </div>
                    <span className={`text-5xl font-black ${step.color} opacity-20 leading-none`}>{step.number}</span>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{step.desc}</p>
                  <ul className="space-y-2">
                    {step.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${step.color.replace('text-', 'bg-')}`} />
                        <span className="text-gray-400 text-xs">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 items-center justify-center w-6 h-6 bg-[#0a0f1e] rounded-full">
                    <ArrowRight size={12} className="text-gray-600" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center mt-14">
          <p className="text-gray-400 mb-6 text-lg">Most clients are fully onboarded and live within <span className="text-white font-bold">5–7 business days.</span></p>
          <a href="#contact" className="inline-flex items-center gap-2 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-sky-500/25 hover:-translate-y-0.5">
            Start Your Acquisition System <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}


/* ──────────────────────────────────────────────
   RESULTS
   ────────────────────────────────────────────── */

const caseStudies = [
  { name: 'Marcus T.', title: 'Wholesaler — Phoenix Metro', image: 'MT', color: 'from-sky-600 to-blue-800', metrics: [{ label: 'Seller Appointments/mo', val: '28', trend: '+180%' }, { label: 'Cost Per Lead', val: '$6.40', trend: '-62%' }, { label: 'Deals Sourced (Q1)', val: '11', trend: '' }], quote: 'Before SAS, I was buying recycled lists and getting zero responses. Now I have a predictable pipeline. 11 contracts in Q1 alone.', channels: ['Direct Mail', 'SMS', 'Cold Calling'] },
  { name: 'Jennifer K.', title: 'Fix & Flip Investor — Dallas-Fort Worth', image: 'JK', color: 'from-emerald-600 to-teal-800', metrics: [{ label: 'Response Rate', val: '9.2%', trend: 'Avg.' }, { label: 'Appointments Booked', val: '44', trend: 'in 60 days' }, { label: 'Acquisition ROI', val: '4.1x', trend: '' }], quote: 'The multi-channel approach is what makes SAS different. My mail hits, then SMS follows up, then a caller closes the appointment. It\'s a machine.', channels: ['Direct Mail', 'RVM', 'Email'] },
  { name: 'Derek P.', title: 'Acquisition Manager — National Buyer Firm', image: 'DP', color: 'from-amber-600 to-orange-800', metrics: [{ label: 'Monthly Lead Volume', val: '340+', trend: 'Consistent' }, { label: 'Cost Per Appointment', val: '$38', trend: '-49%' }, { label: 'Pipeline Value', val: '$2.1M', trend: 'Active' }], quote: 'We scaled from 2 markets to 9 markets in under 6 months. SAS\'s data infrastructure and outbound systems made it possible without hiring 20 people.', channels: ['Cold Calling', 'Skip Tracing', 'CRM Setup'] },
];

const resultHighlights = [
  { icon: Calendar, val: '38', sub: 'Appointments', detail: 'Booked in 60 days for one DFW investor' },
  { icon: TrendingDown, val: '62%', sub: 'Lower CPL', detail: 'Average cost-per-lead reduction vs. prior vendor' },
  { icon: DollarSign, val: '$4.12', sub: 'Avg Cost/Lead', detail: 'Across all active campaigns' },
  { icon: MapPin, val: '9', sub: 'Markets Scaled', detail: 'By one national acquisition firm in 6 months' },
];

function Results() {
  return (
    <section id="results" className="bg-[#050810] py-28 relative overflow-hidden">
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-[#0ea5e9]/5 rounded-full blur-[130px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 rounded-full px-4 py-2 mb-6">
            <span className="text-[#0ea5e9] text-xs font-semibold tracking-wider uppercase">Client Results</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            Real Numbers From{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]">Real Acquisition Campaigns</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">We measure success by deals sourced and cost-per-lead — not vanity metrics.</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {resultHighlights.map(({ icon: Icon, val, sub, detail }) => (
            <div key={sub} className="bg-[#0a0f1e] border border-white/8 rounded-2xl p-6 text-center group hover:border-[#0ea5e9]/30 transition-colors">
              <Icon size={20} className="text-[#0ea5e9] mx-auto mb-3" />
              <div className="text-3xl font-black text-white mb-1">{val}</div>
              <div className="text-white font-semibold text-sm mb-2">{sub}</div>
              <div className="text-gray-500 text-xs leading-snug">{detail}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-7">
          {caseStudies.map((cs) => (
            <div key={cs.name} className="bg-[#0a0f1e] border border-white/8 rounded-2xl p-7 hover:border-white/15 hover:-translate-y-1 transition-all duration-300">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${cs.color} flex items-center justify-center text-white font-black text-sm`}>{cs.image}</div>
                <div>
                  <div className="text-white font-bold">{cs.name}</div>
                  <div className="text-gray-500 text-xs">{cs.title}</div>
                </div>
                <div className="ml-auto flex">{[...Array(5)].map((_, i) => (<Star key={i} size={12} className="text-amber-400 fill-amber-400" />))}</div>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {cs.metrics.map((m) => (
                  <div key={m.label} className="bg-white/4 rounded-xl p-3 text-center">
                    <div className="text-white font-black text-lg leading-tight">{m.val}</div>
                    {m.trend && <div className="text-[#10b981] text-xs font-semibold">{m.trend}</div>}
                    <div className="text-gray-500 text-[10px] leading-snug mt-1">{m.label}</div>
                  </div>
                ))}
              </div>
              <div className="relative bg-white/3 rounded-xl p-4 mb-5">
                <Quote size={16} className="text-[#0ea5e9]/40 absolute top-3 left-3" />
                <p className="text-gray-300 text-sm leading-relaxed pl-5 italic">{cs.quote}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {cs.channels.map((c) => (<span key={c} className="text-xs bg-white/5 border border-white/10 text-gray-400 px-3 py-1 rounded-full">{c}</span>))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ──────────────────────────────────────────────
   LEAD CAPTURE
   ────────────────────────────────────────────── */

function SampleLeadsForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', market: '', type: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <CheckCircle2 size={48} className="text-[#10b981] mx-auto mb-4" />
        <h3 className="text-white text-xl font-bold mb-2">Sample Leads Are On The Way!</h3>
        <p className="text-gray-400 text-sm">Check your inbox within 24 hours for your free sample lead package.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <input type="text" placeholder="Full Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors col-span-2 sm:col-span-1" />
        <input type="email" placeholder="Work Email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors col-span-2 sm:col-span-1" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors" />
        <input type="text" placeholder="Target Market (City, State)" required value={form.market} onChange={(e) => setForm({ ...form, market: e.target.value })} className="bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors" />
      </div>
      <select required value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-sm outline-none transition-colors text-gray-400">
        <option value="" disabled>Select Lead Type</option>
        <option value="absentee">Absentee Owner Leads</option>
        <option value="probate">Probate Leads</option>
        <option value="tax">Tax Delinquent Leads</option>
        <option value="vacant">Vacant Property Leads</option>
        <option value="cashbuyer">Cash Buyer List</option>
        <option value="preforeclosure">Pre-Foreclosure Leads</option>
      </select>
      <button type="submit" className="w-full flex items-center justify-center gap-2 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold py-3.5 rounded-xl transition-all hover:shadow-lg hover:shadow-sky-500/25">
        <Download size={16} /> Send Me Free Sample Leads
      </button>
      <p className="text-gray-600 text-xs text-center">No credit card required. We respect your privacy.</p>
    </form>
  );
}

function LeadCapture() {
  return (
    <section id="leads" className="bg-[#0a0f1e] py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0ea5e9]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 rounded-full px-4 py-2 mb-6">
              <span className="text-[#0ea5e9] text-xs font-semibold tracking-wider uppercase">Free Sample Leads</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              See the Quality of Our Data{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]">Before You Buy</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">Get 25 free sample leads from your target market — absentee owners, probate, tax delinquent, or pre-foreclosure. See exactly what you'll be working with.</p>
            <div className="space-y-4">
              {['Verified contact information (phone + email)', 'Property address & ownership details', 'Motivation indicators & equity data', 'Skip traced & DNC scrubbed', 'Delivered within 24 hours'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={16} className="text-[#10b981] shrink-0" />
                  <span className="text-gray-300 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-[#0f172a] border border-white/10 rounded-2xl p-8 shadow-2xl">
            <h3 className="text-white text-xl font-bold mb-2">Get Your Free Sample Leads</h3>
            <p className="text-gray-400 text-sm mb-6">Fill out the form below and we'll send your sample package within 24 hours.</p>
            <SampleLeadsForm />
          </div>
        </div>

        <div className="mt-24 bg-gradient-to-r from-[#0f172a] to-[#0a1628] border border-[#0ea5e9]/20 rounded-2xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-[#0ea5e9]/5 to-transparent" />
          <div className="relative grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="text-[#0ea5e9] text-xs font-semibold uppercase tracking-wider mb-3">Free Campaign Audit</div>
              <h3 className="text-white text-3xl font-black mb-4 leading-tight">We'll Review Your Current Outbound Strategy — Free</h3>
              <p className="text-gray-400 mb-6">Not sure if your current campaigns are performing? Our acquisition experts will audit your outbound process and show you exactly where you're leaving money on the table.</p>
              <ul className="space-y-2 mb-8">
                {['List quality assessment', 'Channel mix analysis', 'Cost-per-lead benchmarking', 'Optimization recommendations'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9]" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className="group inline-flex items-center gap-2 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold px-7 py-3.5 rounded-xl transition-all hover:shadow-xl hover:shadow-sky-500/25">
                Request Free Campaign Audit <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            <div className="hidden md:block">
              <div className="bg-[#0a0f1e] border border-white/10 rounded-2xl p-6 space-y-5">
                <div className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Audit Checklist</div>
                {[
                  { label: 'List Freshness & Accuracy', score: 'Critical', color: 'text-red-400 bg-red-400/10' },
                  { label: 'Channel Coordination', score: 'Needs Work', color: 'text-amber-400 bg-amber-400/10' },
                  { label: 'Follow-Up Sequences', score: 'Missing', color: 'text-red-400 bg-red-400/10' },
                  { label: 'Skip Tracing Coverage', score: 'Partial', color: 'text-amber-400 bg-amber-400/10' },
                  { label: 'CRM Integration', score: 'Not Setup', color: 'text-red-400 bg-red-400/10' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <span className="text-gray-300 text-sm">{item.label}</span>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.color}`}>{item.score}</span>
                  </div>
                ))}
                <div className="pt-4 border-t border-white/5">
                  <div className="text-gray-500 text-xs">Most investors are leaving 40–60% of potential leads on the table.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ──────────────────────────────────────────────
   ABOUT
   ────────────────────────────────────────────── */

const aboutPillars = [
  { icon: Building2, title: 'Built by Acquisition Professionals', desc: 'Our team comes from real estate investing, not generic marketing. We\'ve sat on the acquisition side of the table and know what converts.' },
  { icon: Target, title: 'Data-Driven by Design', desc: 'Every decision — from list segmentation to channel mix — is driven by performance data, not opinions or guesswork.' },
  { icon: Globe, title: 'U.S.-Focused Operations', desc: 'We operate exclusively in the U.S. real estate market. Deep expertise in local market nuances, county-level data, and regional seller motivations.' },
  { icon: Users, title: 'Long-Term Partner Approach', desc: 'We don\'t do one-off projects. We build systems that scale with your business, continuously optimizing based on what drives deals.' },
];

const whoWeServe = [
  { type: 'Wholesalers', desc: 'Building consistent off-market deal flow' },
  { type: 'Fix & Flip Investors', desc: 'Scaling acquisition without paid agents' },
  { type: 'National Buyer Firms', desc: 'Multi-market outbound infrastructure' },
  { type: 'Acquisition Managers', desc: 'Running lean teams with maximum output' },
  { type: 'Real Estate Agents', desc: 'Outbound listing acquisition campaigns' },
  { type: 'Investment Funds', desc: 'High-volume pipeline at institutional scale' },
  { type: 'Home Service Companies', desc: 'Outbound marketing to homeowners' },
  { type: 'Property Managers', desc: 'Owner outreach and portfolio acquisition' },
];

function About() {
  return (
    <section id="about" className="bg-[#0a0f1e] py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#10b981]/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#10b981]/10 border border-[#10b981]/20 rounded-full px-4 py-2 mb-6">
              <span className="text-[#10b981] text-xs font-semibold tracking-wider uppercase">About Us</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Your Dedicated{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10b981] to-[#34d399]">Acquisition Partner</span>, Not Just a Vendor
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">Smart Acquisition Solutions was founded by real estate acquisition professionals who were frustrated with the fragmented vendor landscape — separate companies for lists, mail, calling, and CRM, none of whom talked to each other.</p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">We built the infrastructure to handle every piece of the outbound acquisition equation under one roof. Today, we manage acquisition systems for wholesalers, fix-and-flip investors, national buyer firms, and acquisition managers across the country.</p>
            <p className="text-gray-300 font-semibold text-lg border-l-4 border-[#10b981] pl-4">"We build predictable off-market deal flow systems for investors."</p>
          </div>
          <div className="grid grid-cols-2 gap-5">
            {aboutPillars.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-[#0f172a] border border-white/8 rounded-2xl p-6 hover:border-[#10b981]/30 hover:-translate-y-1 transition-all duration-300">
                <div className="w-10 h-10 bg-[#10b981]/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon size={18} className="text-[#10b981]" />
                </div>
                <h3 className="text-white font-bold text-sm mb-2 leading-snug">{title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <div className="text-center mb-10">
            <h3 className="text-white text-2xl font-black mb-3">Who We Work With</h3>
            <p className="text-gray-400">We specialize in outbound acquisition for U.S. real estate operators at every stage.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {whoWeServe.map((item) => (
              <div key={item.type} className="bg-[#0f172a] border border-white/8 rounded-xl px-5 py-4 hover:border-white/15 transition-colors">
                <div className="text-white font-semibold text-sm mb-1">{item.type}</div>
                <div className="text-gray-500 text-xs">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


/* ──────────────────────────────────────────────
   CONTACT SECTION
   ────────────────────────────────────────────── */

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', market: '', message: '', service: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };
  const set = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  return (
    <section id="contact" className="bg-[#050810] py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(14,165,233,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(14,165,233,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[400px] bg-[#0ea5e9]/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0ea5e9]/10 border border-[#0ea5e9]/20 rounded-full px-4 py-2 mb-6">
            <span className="text-[#0ea5e9] text-xs font-semibold tracking-wider uppercase">Let's Build Your System</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
            Book Your Free{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0ea5e9] to-[#38bdf8]">Strategy Call</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">In 30 minutes, we'll map out an acquisition system customized to your market, budget, and investment strategy — no obligation, no sales pressure.</p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-[#0a0f1e] border border-white/8 rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-5">
                <Calendar size={18} className="text-[#0ea5e9]" />
                <span className="text-white font-bold">What We'll Cover</span>
              </div>
              <div className="space-y-3">
                {['Your current acquisition strategy audit', 'Target market and data opportunities', 'Recommended channel mix for your goals', 'Campaign structure and budget planning', 'Timeline to first leads'].map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 size={14} className="text-[#10b981] shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/5 rounded-lg flex items-center justify-center"><Phone size={15} className="text-[#0ea5e9]" /></div>
                <div><div className="text-gray-500 text-xs">Phone</div><a href="tel:+18005550000" className="text-white font-medium hover:text-[#0ea5e9] transition-colors text-sm">(800) 555-0000</a></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/5 rounded-lg flex items-center justify-center"><Mail size={15} className="text-[#0ea5e9]" /></div>
                <div><div className="text-gray-500 text-xs">Email</div><a href="mailto:info@smartacquisitionsolutions.com" className="text-white font-medium hover:text-[#0ea5e9] transition-colors text-sm">info@smartacquisitionsolutions.com</a></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-white/5 rounded-lg flex items-center justify-center"><MapPin size={15} className="text-[#0ea5e9]" /></div>
                <div><div className="text-gray-500 text-xs">Operations</div><div className="text-white font-medium text-sm">U.S.-Based Operations</div></div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-[#0a0f1e] border border-white/8 rounded-2xl p-8">
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle2 size={56} className="text-[#10b981] mx-auto mb-5" />
                  <h3 className="text-white text-2xl font-black mb-3">Request Received!</h3>
                  <p className="text-gray-400 max-w-sm mx-auto">We'll review your information and reach out within 1 business day to schedule your strategy call.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input required type="text" placeholder="Full Name" value={form.name} onChange={set('name')} className="bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors" />
                    <input required type="email" placeholder="Work Email" value={form.email} onChange={set('email')} className="bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="tel" placeholder="Phone Number" value={form.phone} onChange={set('phone')} className="bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors" />
                    <input type="text" placeholder="Company Name" value={form.company} onChange={set('company')} className="bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors" />
                  </div>
                  <input required type="text" placeholder="Target Market(s) (e.g., Dallas TX, Phoenix AZ)" value={form.market} onChange={set('market')} className="w-full bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors" />
                  <select required value={form.service} onChange={set('service')} className="w-full bg-[#0f172a] border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-sm outline-none transition-colors text-gray-400">
                    <option value="" disabled>Primary Service Needed</option>
                    <option value="direct-mail">Direct Mail Marketing</option>
                    <option value="cold-calling">Cold Calling Systems</option>
                    <option value="sms">SMS Campaigns</option>
                    <option value="rvm">Voice Broadcasting / RVM</option>
                    <option value="email">Email Blast Campaigns</option>
                    <option value="list-building">Lead List Building</option>
                    <option value="skip-tracing">Skip Tracing</option>
                    <option value="cash-buyer">Cash Buyer Research</option>
                    <option value="ai">AI Receptionist</option>
                    <option value="crm">Acquisition CRM Setup</option>
                    <option value="full-system">Full Acquisition System</option>
                  </select>
                  <textarea placeholder="Tell us about your current acquisition setup and goals (optional)" value={form.message} onChange={set('message')} rows={4} className="w-full bg-white/5 border border-white/10 focus:border-[#0ea5e9]/50 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm outline-none transition-colors resize-none" />
                  <button type="submit" className="group w-full flex items-center justify-center gap-2 bg-[#0ea5e9] hover:bg-[#0284c7] text-white font-bold py-4 rounded-xl transition-all hover:shadow-xl hover:shadow-sky-500/25">
                    Book My Free Strategy Call <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-gray-600 text-xs text-center">No commitment required. We respond within 1 business day.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


/* ──────────────────────────────────────────────
   FOOTER
   ────────────────────────────────────────────── */

const footerServiceLinks = [
  'Direct Mail Marketing', 'Cold Calling Systems', 'SMS Campaigns',
  'Voice Broadcasting / RVM', 'Email Blast Campaigns', 'Lead List Building',
  'Skip Tracing', 'Cash Buyer Research', 'AI Receptionist Solutions', 'Acquisition CRM Setup',
];

const footerCompanyLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'How It Works', href: '#process' },
  { label: 'Results & Case Studies', href: '#results' },
  { label: 'Free Strategy Call', href: '#contact' },
  { label: 'Get Sample Leads', href: '#leads' },
];

const footerLegalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'TCPA Compliance', href: '#' },
  { label: 'DNC Policy', href: '#' },
];

function Footer() {
  return (
    <footer className="bg-[#030509] border-t border-white/5">
      <div className="bg-gradient-to-r from-[#0284c7] to-[#0369a1] py-14">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-white text-3xl font-black mb-2">Build Your Off-Market Deal Flow System Today</h3>
            <p className="text-sky-200">Book your free strategy call and we'll map out your custom acquisition system.</p>
          </div>
          <a href="#contact" className="group shrink-0 flex items-center gap-2 bg-white text-[#0284c7] font-black px-7 py-4 rounded-xl transition-all hover:bg-sky-50 hover:shadow-xl hover:shadow-black/20">
            Book Free Strategy Call <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-12 mb-12">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0ea5e9] to-[#0369a1] flex items-center justify-center">
                <span className="text-white font-black text-sm">SAS</span>
              </div>
              <div>
                <span className="text-white font-bold text-base leading-tight block">Smart Acquisition</span>
                <span className="text-[#0ea5e9] text-xs font-medium tracking-widest uppercase">Solutions</span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">Done-for-you real estate acquisition systems for investors, wholesalers, and acquisition teams across the U.S.</p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Facebook, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center justify-center transition-colors">
                  <Icon size={14} className="text-gray-400" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">Services</h4>
            <ul className="space-y-3">
              {footerServiceLinks.map((s) => (<li key={s}><a href="#services" className="text-gray-500 hover:text-gray-300 text-sm transition-colors">{s}</a></li>))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">Company</h4>
            <ul className="space-y-3">
              {footerCompanyLinks.map((link) => (<li key={link.label}><a href={link.href} className="text-gray-500 hover:text-gray-300 text-sm transition-colors">{link.label}</a></li>))}
            </ul>
            <h4 className="text-white font-bold text-sm mt-8 mb-5 uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3">
              {footerLegalLinks.map((link) => (<li key={link.label}><a href={link.href} className="text-gray-500 hover:text-gray-300 text-sm transition-colors">{link.label}</a></li>))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-sm mb-5 uppercase tracking-wider">Acquisition Intel</h4>
            <p className="text-gray-500 text-sm mb-5">Get weekly insights on real estate data, campaign strategies, and off-market opportunities.</p>
            <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
              <input type="email" placeholder="Your email" className="flex-1 bg-white/5 border border-white/10 focus:border-[#0ea5e9]/40 rounded-xl px-4 py-2.5 text-white placeholder-gray-600 text-sm outline-none transition-colors" />
              <button type="submit" className="bg-[#0ea5e9] hover:bg-[#0284c7] text-white px-4 py-2.5 rounded-xl transition-colors"><ArrowRight size={15} /></button>
            </form>
            <div className="mt-8 bg-white/3 border border-white/8 rounded-xl p-5">
              <div className="text-white font-bold text-sm mb-1">Talk to an Expert</div>
              <a href="tel:+18005550000" className="text-[#0ea5e9] font-semibold text-sm hover:text-sky-300 transition-colors">(800) 555-0000</a>
              <div className="text-gray-600 text-xs mt-1">Mon–Fri, 9am–6pm EST</div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-xs">© {new Date().getFullYear()} Smart Acquisition Solutions. All rights reserved. U.S. Operations Only.</p>
          <p className="text-gray-700 text-xs text-center max-w-lg">Smart Acquisition Solutions complies with TCPA, CAN-SPAM, and all applicable U.S. federal and state marketing regulations. All lists are DNC-scrubbed prior to delivery.</p>
        </div>
      </div>
    </footer>
  );
}


/* ──────────────────────────────────────────────
   APP (Root Component)
   ────────────────────────────────────────────── */

export default function App() {
  return (
    <div className="bg-[#0a0f1e] antialiased">
      <Navbar />
      <Hero />
      <TrustBar />
      <Services />
      <WhyUs />
      <Process />
      <Results />
      <LeadCapture />
      <About />
      <ContactSection />
      <Footer />
    </div>
  );
}
