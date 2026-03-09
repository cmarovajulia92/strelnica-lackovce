'use client'

import { useEffect } from 'react'
import dynamic from 'next/dynamic'

const MapClient = dynamic(() => import('@/components/MapClient'), { ssr: false })

const reviews = [
  { stars: '★★★★★', text: 'Skvelé miesto, tichá príroda a výborná atmosféra. Vrátim sa určite znova.', author: 'Martin K.', city: 'Humenné' },
  { stars: '★★★★★', text: 'Konečne strelnica, kde je cítiť príroda. Krásne prostredie, priateľský prístup.', author: 'Petra V.', city: 'Michalovce' },
  { stars: '★★★★★', text: 'Ideálne na firemný team building. Všetci odchádzali spokojní a s úsmevom.', author: 'Jakub S.', city: 'Košice' },
  { stars: '★★★★☆', text: 'Pekné stanovištia v lese, pokojné a bezpečné. Odporúčam aj pre úplných začiatočníkov.', author: 'Lucia M.', city: 'Prešov' },
  { stars: '★★★★★', text: 'Bol som tu po prvý raz a hneď som si rezervoval ďalší termín. Proste paráda.', author: 'Tomáš R.', city: 'Vranov' },
  { stars: '★★★★★', text: 'Nádherná lúka pri lese. Cítiš sa tu uvoľnene a súčasne sústredene. Top zážitok.', author: 'Zuzana H.', city: 'Snina' },
]

export default function Home() {
  // Scroll restore
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    if (window.location.hash) history.replaceState(null, '', window.location.pathname)
    window.scrollTo(0, 0)
  }, [])

  // Hide loader
  useEffect(() => {
    const hide = () => {
      setTimeout(() => {
        document.getElementById('loader')?.classList.add('hidden')
      }, 1800)
    }
    if (document.readyState === 'complete') hide()
    else window.addEventListener('load', hide)
    return () => window.removeEventListener('load', hide)
  }, [])

  // Custom cursor
  useEffect(() => {
    const cur = document.getElementById('cursor')
    if (!cur) return
    const move = (e: MouseEvent) => {
      cur.style.left = e.clientX + 'px'
      cur.style.top = e.clientY + 'px'
    }
    const down = () => cur.classList.add('clicking')
    const up = () => cur.classList.remove('clicking')
    document.addEventListener('mousemove', move)
    document.addEventListener('mousedown', down)
    document.addEventListener('mouseup', up)
    return () => {
      document.removeEventListener('mousemove', move)
      document.removeEventListener('mousedown', down)
      document.removeEventListener('mouseup', up)
    }
  }, [])

  // Nav scroll class
  useEffect(() => {
    const nav = document.getElementById('nav')
    if (!nav) return
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll reveal
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      {/* LOADER */}
      <div id="loader">
        <svg className="loader-svg" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <circle cx="200" cy="200" r="136" stroke="#251900" strokeWidth="1.5" />
          <circle cx="200" cy="200" r="108" stroke="#302000" strokeWidth="1" />
          <circle cx="200" cy="200" r="80" stroke="#3e2a00" strokeWidth="1" />
          <circle cx="200" cy="200" r="52" stroke="#5a3c00" strokeWidth="1.2" />
          <circle cx="200" cy="200" r="24" stroke="#c9a84c" strokeWidth="1.8" opacity="0.5" />
          <g className="lch-spin-ccw">
            <circle cx="200" cy="200" r="155" stroke="#3a2800" strokeWidth="1.2" strokeDasharray="5 18" />
          </g>
          <g className="lch-spin-cw">
            <line x1="200" y1="64" x2="200" y2="136" stroke="#7a5c18" strokeWidth="1.5" />
            <line x1="200" y1="264" x2="200" y2="336" stroke="#7a5c18" strokeWidth="1.5" />
            <line x1="64" y1="200" x2="136" y2="200" stroke="#7a5c18" strokeWidth="1.5" />
            <line x1="264" y1="200" x2="336" y2="200" stroke="#7a5c18" strokeWidth="1.5" />
            <line x1="200" y1="142" x2="200" y2="152" stroke="#7a5c18" strokeWidth="1" opacity="0.6" />
            <line x1="200" y1="248" x2="200" y2="258" stroke="#7a5c18" strokeWidth="1" opacity="0.6" />
            <line x1="142" y1="200" x2="152" y2="200" stroke="#7a5c18" strokeWidth="1" opacity="0.6" />
            <line x1="248" y1="200" x2="258" y2="200" stroke="#7a5c18" strokeWidth="1" opacity="0.6" />
          </g>
          <circle cx="200" cy="200" r="170" stroke="#1e1400" strokeWidth="1" />
          <g className="lch-orbit" filter="url(#glow)">
            <g transform="translate(200,30)">
              <rect x="-16" y="-6" width="30" height="8" rx="2" fill="#b08828" />
              <rect x="13" y="-4" width="5" height="6" rx="1" fill="#b08828" />
              <rect x="-14" y="2" width="8" height="14" rx="2" fill="#9a7420" />
            </g>
            <g transform="translate(347,115) rotate(60)">
              <path d="M-4,7 L-4,-2 Q0,-13 4,-2 L4,7 Z" fill="#e0b84e" />
              <rect x="-4.5" y="7" width="9" height="4" rx="1" fill="#c9a84c" opacity="0.7" />
            </g>
            <g transform="translate(347,285) rotate(120)">
              <rect x="-16" y="-6" width="30" height="8" rx="2" fill="#b08828" />
              <rect x="13" y="-4" width="5" height="6" rx="1" fill="#b08828" />
              <rect x="-14" y="2" width="8" height="14" rx="2" fill="#9a7420" />
            </g>
            <g transform="translate(200,370) rotate(180)">
              <path d="M-4,7 L-4,-2 Q0,-13 4,-2 L4,7 Z" fill="#e0b84e" />
              <rect x="-4.5" y="7" width="9" height="4" rx="1" fill="#c9a84c" opacity="0.7" />
            </g>
            <g transform="translate(53,285) rotate(240)">
              <rect x="-16" y="-6" width="30" height="8" rx="2" fill="#b08828" />
              <rect x="13" y="-4" width="5" height="6" rx="1" fill="#b08828" />
              <rect x="-14" y="2" width="8" height="14" rx="2" fill="#9a7420" />
            </g>
            <g transform="translate(53,115) rotate(300)">
              <path d="M-4,7 L-4,-2 Q0,-13 4,-2 L4,7 Z" fill="#e0b84e" />
              <rect x="-4.5" y="7" width="9" height="4" rx="1" fill="#c9a84c" opacity="0.7" />
            </g>
          </g>
          <circle cx="200" cy="200" r="4.5" fill="#c9a84c" className="lch-pulse" />
          <circle cx="200" cy="200" r="1.5" fill="#f0d860" />
        </svg>
        <div className="loader-bottom">
          <div className="loader-title">Strelnica Lackovce</div>
          <div className="loader-label">Načítava sa</div>
          <div className="loader-progress"><div className="loader-progress-bar" /></div>
        </div>
      </div>

      {/* NAV */}
      <nav id="nav">
        <a href="#" className="nav-logo">Lackovce</a>
        <ul className="nav-links">
          <li><a href="#o-nas">O nás</a></li>
          <li><a href="#cennik">Cenník</a></li>
          <li><a href="#galeria">Strelba</a></li>
          <li><a href="#pravidla">Pravidlá</a></li>
          <li><a href="#zakony">Zákony</a></li>
          <li><a href="#kontakt">Kontakt</a></li>
        </ul>
      </nav>

      {/* HERO */}
      <header className="hero">
        <div className="hero-bg-forest" />
        <div className="hero-content">
          <svg className="crosshair" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="100" cy="100" r="96" stroke="#c9a84c" strokeWidth="1.2" opacity="0.9" />
            <line x1="100" y1="4" x2="100" y2="24" stroke="#c9a84c" strokeWidth="2.5" />
            <line x1="100" y1="176" x2="100" y2="196" stroke="#c9a84c" strokeWidth="2.5" />
            <line x1="4" y1="100" x2="24" y2="100" stroke="#c9a84c" strokeWidth="2.5" />
            <line x1="176" y1="100" x2="196" y2="100" stroke="#c9a84c" strokeWidth="2.5" />
            <line x1="31" y1="31" x2="42" y2="42" stroke="#c9a84c" strokeWidth="1.5" opacity="0.55" />
            <line x1="169" y1="31" x2="158" y2="42" stroke="#c9a84c" strokeWidth="1.5" opacity="0.55" />
            <line x1="31" y1="169" x2="42" y2="158" stroke="#c9a84c" strokeWidth="1.5" opacity="0.55" />
            <line x1="169" y1="169" x2="158" y2="158" stroke="#c9a84c" strokeWidth="1.5" opacity="0.55" />
            <circle cx="100" cy="100" r="68" stroke="#c9a84c" strokeWidth="1" opacity="0.45" />
            <line x1="100" y1="32" x2="100" y2="42" stroke="#c9a84c" strokeWidth="1.5" opacity="0.7" />
            <line x1="100" y1="158" x2="100" y2="168" stroke="#c9a84c" strokeWidth="1.5" opacity="0.7" />
            <line x1="32" y1="100" x2="42" y2="100" stroke="#c9a84c" strokeWidth="1.5" opacity="0.7" />
            <line x1="158" y1="100" x2="168" y2="100" stroke="#c9a84c" strokeWidth="1.5" opacity="0.7" />
            <circle cx="100" cy="100" r="38" stroke="#c9a84c" strokeWidth="1.8" opacity="0.85" />
            <line x1="100" y1="44" x2="100" y2="76" stroke="#c9a84c" strokeWidth="1.8" />
            <line x1="100" y1="124" x2="100" y2="156" stroke="#c9a84c" strokeWidth="1.8" />
            <line x1="44" y1="100" x2="76" y2="100" stroke="#c9a84c" strokeWidth="1.8" />
            <line x1="124" y1="100" x2="156" y2="100" stroke="#c9a84c" strokeWidth="1.8" />
            <circle cx="100" cy="100" r="4.5" fill="#c9a84c" />
          </svg>
          <h1>Lackovce<span>Strelnica</span></h1>
          <p className="hero-sub"><em>Šport &amp; príroda</em></p>
        </div>
        <div className="scroll-hint">
          <span>Scroll</span>
          <div className="scroll-line" />
        </div>
      </header>

      {/* O NÁS */}
      <section id="o-nas">
        <div className="reveal">
          <div className="section-label">// O strelnici</div>
          <h2>Kde les<br />stretáva terč</h2>
        </div>
        <div className="about-grid">
          <div className="about-text reveal reveal-delay-1">
            <p>Strelnica Lackovce sa nachádza <strong>v tichom lese pri Humennom</strong>. Ponúkame moderné strelecké stanovištia pre začiatočníkov aj pokročilých.</p>
            <p>Či prídeš <strong>sám alebo so skupinou</strong>, strelnica je pripravená na tvoj príchod. Vlastnú strelnú zbraň si prines so sebou.</p>
            <p style={{ color: 'var(--muted)', fontStyle: 'italic', fontSize: '0.9em' }}>Otvorené na objednávku · Rezervácia vopred nutná</p>
          </div>
          <div className="about-stats reveal reveal-delay-2">
            <div className="stat-card"><div className="stat-num">6</div><div className="stat-label">Streleckých stavov</div></div>
            <div className="stat-card"><div className="stat-num">25m</div><div className="stat-label">Vzdialenosť terčov</div></div>
            <div className="stat-card"><div className="stat-num">∞</div><div className="stat-label">Zážitkov v prírode</div></div>
            <div className="stat-card"><div className="stat-num">1v1</div><div className="stat-label">Na objednávku</div></div>
          </div>
        </div>
      </section>

      <div className="divider"><div className="divider-line" /><div className="divider-icon" /><div className="divider-line" /></div>

      {/* CENNÍK */}
      <section id="cennik">
        <div className="section-label reveal">// Cenník služieb</div>
        <h2 className="reveal">Transparentné<br />ceny</h2>
        <div className="price-grid">
          <div className="price-card reveal reveal-delay-1">
            <div className="price-name">Prenájom stavu</div>
            <div className="price-amount">15<sup>€</sup></div>
            <div className="price-desc">60 minút · jedno stanovište</div>
          </div>
          <div className="price-card reveal reveal-delay-4">
            <div className="price-name">Terč papierový</div>
            <div className="price-amount">0.50<sup>€</sup></div>
            <div className="price-desc">štandardný strelecký terč</div>
          </div>
        </div>
      </section>

      <div className="divider"><div className="divider-line" /><div className="divider-icon" /><div className="divider-line" /></div>

      {/* GALÉRIA */}
      <section id="galeria">
        <div className="reveal">
          <div className="section-label">// Druhy strelby</div>
          <h2>Čo tu<br />môžeš strieľať</h2>
        </div>
        <div className="gallery reveal">
          {[
            { id: '6204731', label: 'Brokovnica v prírode' },
            { id: '8105788', label: 'Pistolová strelba' },
            { id: '18708193', label: 'Dynamická strelba' },
            { id: '17043880', label: 'Krátke zbrane' },
            { id: '6204468', label: 'Príprava na strelbu' },
            { id: '6204737', label: 'Poľovnícka puška' },
          ].map((item, i) => (
            <div key={item.id} className="gallery-item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`https://images.pexels.com/photos/${item.id}/pexels-photo-${item.id}.jpeg?auto=compress&cs=tinysrgb&w=800`}
                alt={item.label}
              />
              <div className="gallery-num">{String(i + 1).padStart(2, '0')}</div>
              <span className="gallery-label">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="divider"><div className="divider-line" /><div className="divider-icon" /><div className="divider-line" /></div>

      {/* PRAVIDLÁ */}
      <section id="pravidla">
        <div className="reveal">
          <div className="section-label">// Bezpečnosť</div>
          <h2>Pravidlá<br />strelnice</h2>
        </div>
        <div className="rules-grid">
          {[
            { title: 'Základné pravidlo', text: 'Každú zbraň vždy považuj za nabitú — aj keď si istý, že nie je.' },
            { title: 'Smer hlavne', text: 'Nikdy nemier na osobu ani na nič, čo nechceš zasiahnuť.' },
            { title: 'Prst na spúšti', text: 'Prst drž mimo spúšte, kým si vedome nepripravený vystreliť.' },
            { title: 'Za cieľom', text: 'Vždy si vedom, čo sa nachádza za tvojím cieľom a v jeho okolí.' },
            { title: 'Ochrana sluchu a zraku', text: 'Počas streľby je povinné používať chrániče sluchu a ochranné okuliare.' },
            { title: 'Alkohol a omamné látky', text: 'Na strelnici je prísne zakázaný vstup pod vplyvom alkoholu alebo omamných látok.' },
            { title: 'Pokyny správcu', text: 'Všetky pokyny správcu strelnice sú záväzné a musia byť bezodkladne splnené.' },
            { title: 'Vybíjanie zbrane', text: 'Po skončení streľby sa zbraň musí okamžite vybiť a zásobník vybrať.' },
            { title: 'Pohyb na strelnici', text: 'Zbraň sa nosí len v určených priestoroch, vždy s hlavňou smerujúcou k zemi alebo k terču.' },
            { title: 'Zodpovednosť', text: 'Každý strelec zodpovedá za škody spôsobené nedodržaním pravidiel strelnice.' },
          ].map((rule, i) => (
            <div key={i} className={`rule-item reveal${i % 4 !== 0 ? ` reveal-delay-${(i % 4)}` : ''}`}>
              <div className="rule-num">{String(i + 1).padStart(2, '0')}</div>
              <div className="rule-text"><strong>{rule.title}</strong>{rule.text}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="divider"><div className="divider-line" /><div className="divider-icon" /><div className="divider-line" /></div>

      {/* ZÁKONY */}
      <section id="zakony">
        <div className="reveal">
          <div className="section-label">// Legislatíva SR</div>
          <h2>Platné<br />zákony</h2>
        </div>
        <div className="laws-grid">
          {[
            { num: 'Zákon č. 190/2003 Z.z.', title: 'O strelných zbraniach a strelive', desc: 'Základný zákon upravujúci nadobúdanie, držanie, nosenie a používanie strelných zbraní a streliva na území SR. Definuje kategórie zbraní A, B, C, D a podmienky ich legálneho vlastníctva.' },
            { num: 'Zákon č. 300/2005 Z.z.', title: 'Trestný zákon — zbrane', desc: 'Ustanovenia Trestného zákona týkajúce sa neoprávneného držania, výroby a obchodovania so strelnými zbraňami. Vymedzuje trestné činy spojené s nelegálnym nakladaním so zbraňami.' },
            { num: 'Vyhláška MV SR č. 9/2009 Z.z.', title: 'Podmienky prevádzky strelníc', desc: 'Vyhláška Ministerstva vnútra SR, ktorá stanovuje technické a bezpečnostné požiadavky na prevádzku strelníc, vrátane podmienok pre vonkajšie a vnútorné strelnice.' },
            { num: 'Zákon č. 145/1995 Z.z.', title: 'O správnych poplatkoch', desc: 'Zákon upravujúci správne poplatky súvisiace s vydávaním zbrojných preukazov, zbrojných licencií a iných povolení spojených s legálnym vlastníctvom zbraní na Slovensku.' },
          ].map((law, i) => (
            <div key={i} className={`law-card reveal reveal-delay-${i + 1}`}>
              <div className="law-num">{law.num}</div>
              <div className="law-title">{law.title}</div>
              <p className="law-desc">{law.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* RECENZIE */}
      <div className="reviews-wrap reveal">
        <div className="reviews-header">
          <div className="section-label">// Recenzie</div>
          <h2>Čo hovoria<br />naši strelci</h2>
        </div>
        <div className="ticker-track">
          {[...reviews, ...reviews].map((r, i) => (
            <div key={i} className="review-card">
              <div className="review-quote">&ldquo;</div>
              <div className="review-stars">{r.stars}</div>
              <p className="review-text">{r.text}</p>
              <div className="review-author">{r.author}&nbsp;·&nbsp;{r.city}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="divider"><div className="divider-line" /><div className="divider-icon" /><div className="divider-line" /></div>

      {/* KONTAKT */}
      <section id="kontakt">
        <div className="reveal">
          <div className="section-label">// Kontaktujte nás</div>
          <h2>Nájdite<br />nás</h2>
        </div>
        <div className="contact-grid">
          <div className="contact-info reveal reveal-delay-1">
            <div className="contact-row"><span className="contact-key">Adresa</span><span className="contact-val">Lackovce, okres Humenné</span></div>
            <div className="contact-row"><span className="contact-key">Telefón</span><span className="contact-val"><a href="tel:+421900000000">+421 900 000 000</a></span></div>
            <div className="contact-row"><span className="contact-key">Email</span><span className="contact-val"><a href="mailto:info@strelnica-lackovce.sk">info@strelnica-lackovce.sk</a></span></div>
            <div className="contact-row"><span className="contact-key">Otvorené</span><span className="contact-val">Na objednávku</span></div>
          </div>
          <div className="map-frame reveal reveal-delay-2">
            <MapClient />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">Strelnica Lackovce</div>
        <div className="footer-dot" />
        <div className="footer-copy">&copy; 2026 &nbsp;·&nbsp; Všetky práva vyhradené</div>
      </footer>

      {/* CURSOR */}
      <div id="cursor">
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="22" cy="22" r="20" stroke="#c9a84c" strokeWidth="1" opacity="0.75" />
          <circle cx="22" cy="22" r="9" stroke="#c9a84c" strokeWidth="1" opacity="0.9" />
          <line x1="22" y1="2" x2="22" y2="12" stroke="#c9a84c" strokeWidth="1.2" />
          <line x1="22" y1="32" x2="22" y2="42" stroke="#c9a84c" strokeWidth="1.2" />
          <line x1="2" y1="22" x2="12" y2="22" stroke="#c9a84c" strokeWidth="1.2" />
          <line x1="32" y1="22" x2="42" y2="22" stroke="#c9a84c" strokeWidth="1.2" />
          <circle cx="22" cy="22" r="1.5" fill="#c9a84c" />
        </svg>
      </div>
    </>
  )
}
