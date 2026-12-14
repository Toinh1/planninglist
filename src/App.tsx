import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useLenis } from 'lenis/react';
import SmoothScroll from './lib/SmoothScroll';
import SplitText from './components/reactbits/SplitText/SplitText';
import LightRays from './components/reactbits/LightRays/LightRays';
import SpotlightCard from './components/reactbits/SpotlightCard/SpotlightCard';
import ScrollReveal from './components/reactbits/ScrollReveal/ScrollReveal';
import Magnet from './components/reactbits/Magnet/Magnet';
import { nav, heroStats, procedures, features, steps, testimonial, plans, planPerks, faq } from './content';
import heroImg from './assets/img/hero.jpg';
import appImg from './assets/img/app.jpg';
import doctorImg from './assets/img/doctor.jpg';
import avatarImg from './assets/img/doctor-avatar.jpg';
import logoIcon from './assets/img/logo-icon.png';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOTION = '(prefers-reduced-motion: no-preference)';
const CHECKOUT = '#planos';

/* ---------- small pieces ---------- */

const icons: Record<string, ReactNode> = {
  screen: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></>,
  target: <><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="4" /><circle cx="12" cy="12" r="0.6" fill="currentColor" /></>,
  pen: <><path d="M4 20l4-1 11-11-3-3L5 16z" /><path d="M14 6l3 3" /></>,
  shield: <><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>,
  cloud: <><path d="M7 18a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.4 1.6A3.8 3.8 0 0 1 17 18z" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  play: <path d="M9 7l8 5-8 5z" fill="currentColor" stroke="none" />,
  chat: <><path d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.6z" /><path d="M9.2 8.6c.3 3.2 2.9 5.9 6.2 6.2l.9-1.4-1.9-1-.9.8a4.6 4.6 0 0 1-2.7-2.7l.8-.9-1-1.9z" /></>,
};

function Icon({ name, size = 22 }: { name: keyof typeof icons; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

function Logo() {
  return (
    <a href="#top" className="logo" aria-label="Planninglist, início">
      <img src={logoIcon} alt="" />
      <b>Planning</b>
      <span>list</span>
    </a>
  );
}

/** Anchor links scroll through Lenis so the smooth scroll and the pinned sections stay in sync. */
function useAnchor() {
  const lenis = useLenis();
  return (e: MouseEvent<HTMLAnchorElement>) => {
    const href = e.currentTarget.getAttribute('href');
    if (!lenis || !href?.startsWith('#')) return;
    e.preventDefault();
    lenis.scrollTo(href === '#top' ? 0 : href, { offset: -72, duration: 1.4 });
  };
}

/* ---------- sections ---------- */

function Header() {
  const ref = useRef<HTMLElement>(null);
  const onAnchor = useAnchor();

  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: self => {
        const y = self.scroll();
        ref.current?.classList.toggle('is-scrolled', y > 40);
        ref.current?.classList.toggle('is-hidden', self.direction === 1 && y > 700);
      },
    });
    gsap.to('.progress', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });
    gsap.matchMedia().add(MOTION, () => {
      gsap.from('.header-inner', { yPercent: -100, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 0.2 });
    });
  });

  return (
    <>
      <div className="progress" aria-hidden="true" />
      <header ref={ref} className="header">
        <div className="container header-inner">
          <Logo />
          <nav className="nav" aria-label="Principal">
            {nav.map(l => (
              <a key={l.href} href={l.href} onClick={onAnchor}>
                {l.label}
              </a>
            ))}
          </nav>
          <div className="header-cta">
            <a href="#app" className="btn btn-ghost btn-sm" onClick={onAnchor}>
              Veja o App por dentro
            </a>
            <a href={CHECKOUT} className="btn btn-primary btn-sm" onClick={onAnchor}>
              Começar por R$47
            </a>
          </div>
        </div>
      </header>
    </>
  );
}

function Hero() {
  const scope = useRef<HTMLElement>(null);
  const onAnchor = useAnchor();

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .from('.hero-photo', { clipPath: 'inset(0% 0% 0% 100%)', duration: 1.8, ease: 'expo.inOut' }, 0)
          .from('.hero-photo img', { scale: 1.3, duration: 2.4 }, 0)
          .from('.pill', { y: 24, opacity: 0, duration: 1 }, 0.25)
          .from(['.hero-lead', '.hero-actions', '.hero-stats > div'], { y: 32, opacity: 0, duration: 1.3, stagger: 0.09 }, 1)
          .from('.hero .float-card', { scale: 0.85, opacity: 0, duration: 1.2, stagger: 0.2 }, 1.4)
          .from('.scroll-hint', { opacity: 0, duration: 1 }, 2);

        // Leaving the hero: copy drifts up, photo sinks slower, cards float at their own depth.
        const out = { trigger: scope.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.hero-copy', { yPercent: -12, opacity: 0, ease: 'power1.in', scrollTrigger: out });
        gsap.to('.hero-photo-inner', { yPercent: 12, ease: 'none', scrollTrigger: out });
        gsap.to('.float-layer-a', { y: -160, ease: 'none', scrollTrigger: out });
        gsap.to('.float-layer-b', { y: -80, ease: 'none', scrollTrigger: out });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} className="hero" id="top">
      <div className="hero-rays" aria-hidden="true">
        <LightRays
          raysOrigin="top-left"
          raysColor="#a78bfa"
          lightSpread={0.9}
          rayLength={2.4}
          intensity={0.85}
          glow={0.5}
          haze={0.3}
          fadeDistance={1.1}
          mouseInfluence={0.08}
          cursorShadow={false}
          clickPulse={false}
          noiseAmount={0.04}
        />
      </div>

      <div className="hero-photo">
        <div className="hero-photo-inner">
          <img src={heroImg} alt="Profissional apresenta o planejamento facial na tela para a paciente durante a consulta" />
        </div>
      </div>

      <div className="float-layer float-layer-a" aria-hidden="true">
        <div className="float-card float-a bob">
          <img src={logoIcon} alt="" />
          <div>
            <small>Planninglist · agora</small>
            <strong>Plano de tratamento montado</strong>
            <span>O paciente acompanhou na tela</span>
          </div>
        </div>
      </div>
      <div className="float-layer float-layer-b" aria-hidden="true">
        <div className="float-card float-b bob bob-slow">
          <span className="check">
            <Icon name="check" size={20} />
          </span>
          <div>
            <strong>PDF + assinatura digital</strong>
            <span>Entregue no WhatsApp</span>
          </div>
        </div>
      </div>

      <div className="container hero-content">
        <div className="hero-copy">
          <span className="pill">
            <span className="pulse-dot" />
            Para profissionais de harmonização facial
          </span>
          <h1 className="hero-title">
            <SplitText
              tag="span"
              text="Você explica. O paciente vê acontecer na tela."
              splitType="words"
              textAlign="left"
              mask
              delay={70}
              duration={1.2}
              ease="expo.out"
              from={{ yPercent: 110, opacity: 0 }}
              to={{ yPercent: 0, opacity: 1, delay: 0.35 }}
              accentColor="#a78bfa"
              trigger="load"
            />
            <SplitText
              tag="span"
              className="line-accent"
              text="O planejamento facial mais didático da estética."
              splitType="words"
              textAlign="left"
              mask
              delay={60}
              duration={1.2}
              ease="expo.out"
              from={{ yPercent: 110, opacity: 0 }}
              to={{ yPercent: 0, opacity: 1, delay: 0.85 }}
              trigger="load"
            />
          </h1>
          <p className="hero-lead">
            Toxina, fios, preenchedores, bioestimuladores. Você marca região por região na tela e o paciente acompanha o
            próprio plano tomando forma. Não é rabisco em papel que vai pra gaveta.
          </p>
          <div className="hero-actions">
            <Magnet padding={70} magnetStrength={4}>
              <a href={CHECKOUT} className="btn btn-primary" onClick={onAnchor}>
                Começar por R$47
              </a>
            </Magnet>
            <a href="#app" className="btn btn-ghost" onClick={onAnchor}>
              <span className="play">
                <Icon name="play" size={14} />
              </span>
              Veja o App por dentro
            </a>
          </div>
          <div className="hero-stats">
            {heroStats.map(s => (
              <div key={s.title}>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="scroll-hint" aria-hidden="true">
        Role
        <i />
      </div>
    </section>
  );
}

function Marquee() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const loop = gsap.to('.marquee-group', { xPercent: -100, duration: 30, ease: 'none', repeat: -1 });
        loop.totalTime(30 * 200); // room to run backwards when the page scrolls up
        let dir = 1;
        ScrollTrigger.create({
          start: 0,
          end: 'max',
          onUpdate: self => {
            dir = self.direction;
            const boost = Math.min(Math.abs(self.getVelocity()) / 250, 7);
            gsap.to(loop, {
              timeScale: dir * (1 + boost),
              duration: 0.25,
              overwrite: true,
              onComplete: () => void gsap.to(loop, { timeScale: dir, duration: 1.2, overwrite: true }),
            });
          },
        });
      });
    },
    { scope },
  );

  const group = (hidden: boolean) => (
    <div className="marquee-group" aria-hidden={hidden || undefined}>
      {procedures.map(p => (
        <span className="marquee-item" key={p}>
          <span className="marquee-word">{p}</span>
          <span className="marquee-star">✦</span>
        </span>
      ))}
    </div>
  );

  return (
    <div ref={scope} className="marquee">
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
}

function Preview() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.from('.section-head > *', {
          y: 40,
          opacity: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.section-head', start: 'top 85%' },
        });
        gsap
          .timeline({ scrollTrigger: { trigger: '.tablet-stage', start: 'top 95%', end: 'top 20%', scrub: 1 } })
          .fromTo('.tablet', { rotateX: 34, scale: 0.82, y: 80 }, { rotateX: 0, scale: 1, y: 0, ease: 'none' }, 0)
          .fromTo('.tablet-glow', { opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1, ease: 'none' }, 0)
          .from('.tablet .float-card', { x: -80, opacity: 0, ease: 'power2.out', duration: 0.4 }, 0.6)
          .from('.tablet .float-chip', { x: 80, opacity: 0, ease: 'power2.out', duration: 0.4 }, 0.7);
      });
    },
    { scope },
  );

  return (
    <section ref={scope} className="section preview" id="app">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">
            Veja o Planninglist <span className="accent">por dentro</span>
          </h2>
          <p className="section-sub">Passe por cada etapa e sinta como é conduzir uma consulta 100% digital.</p>
        </div>

        <div className="tablet-stage">
          <div className="tablet-glow" aria-hidden="true" />
          <div className="tablet">
            <span className="tablet-cam" aria-hidden="true" />
            <div className="tablet-screen">
              <img src={appImg} alt="Tela de procedimentos do Planninglist com marcações de toxina, fios, preenchedores e bioestimuladores" />
            </div>
            <div className="float-card">
              <img src={logoIcon} alt="" />
              <div>
                <small>Planninglist · agora</small>
                <strong>Plano de tratamento montado</strong>
                <span>O paciente acompanhou na tela</span>
              </div>
            </div>
            <div className="float-chip">5 categorias de procedimento</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const scope = useRef<HTMLElement>(null);
  const onAnchor = useAnchor();

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.from('.features-aside > *', {
          y: 40,
          opacity: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.features-aside', start: 'top 80%' },
        });
        gsap.set('.feature', { y: 70, opacity: 0 });
        ScrollTrigger.batch('.feature', {
          start: 'top 88%',
          once: true,
          onEnter: els => gsap.to(els, { y: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: 'expo.out' }),
        });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} className="section" id="recursos">
      <div className="container features-grid">
        <div className="features-aside">
          <h2 className="section-title">
            Mais experiência.
            <br />
            <span className="accent">Mais organização.</span>
          </h2>
          <p>Tudo o que acontece na consulta, da primeira marcação à assinatura, num só lugar.</p>
          <a href={CHECKOUT} className="btn btn-primary" onClick={onAnchor}>
            Quero assinar
          </a>
        </div>

        <div className="features-list">
          {features.map((f, i) => (
            <SpotlightCard
              key={f.title}
              className="feature"
              spotlightColor="rgba(167, 139, 250, 0.35)"
              style={{ '--spotlight-card-surface': '#0f0f1a' } as CSSProperties}
            >
              <span className="feature-num">0{i + 1}</span>
              <span className="feature-icon">
                <Icon name={f.icon} />
              </span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const cards = gsap.utils.toArray<HTMLElement>('.step');
      const mm = gsap.matchMedia();

      // Desktop: the section pins and the five steps slide sideways as you scroll.
      mm.add(`(min-width: 901px) and ${MOTION}`, () => {
        const track = scope.current!.querySelector<HTMLElement>('.steps-track')!;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        gsap
          .timeline({
            scrollTrigger: {
              trigger: '.steps-pin',
              start: 'top top',
              end: () => `+=${distance() * 1.4 + 200}`,
              pin: true,
              scrub: 0.8,
              invalidateOnRefresh: true,
              onUpdate: self => {
                const active = Math.min(cards.length - 1, Math.floor(self.progress * cards.length));
                cards.forEach((c, k) => c.classList.toggle('is-active', k <= active));
              },
            },
          })
          .to(track, { x: () => -distance(), ease: 'none' }, 0)
          .to('.steps-bar i', { scaleX: 1, ease: 'none' }, 0);
        cards[0]?.classList.add('is-active');
      });

      // Narrow screens: stacked cards that light up as they reach the middle of the screen.
      mm.add(`(max-width: 900px) and ${MOTION}`, () => {
        cards.forEach(c => {
          gsap.from(c, { y: 50, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 88%' } });
          ScrollTrigger.create({ trigger: c, start: 'top 60%', toggleClass: { targets: c, className: 'is-active' }, end: 'max' });
        });
      });

      gsap.from('.steps .section-head > *', {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.steps .section-head', start: 'top 85%' },
      });
    },
    { scope },
  );

  return (
    <section ref={scope} className="steps" id="como-funciona">
      <div className="steps-pin">
        <div className="container">
          <div className="section-head">
            <h2 className="section-title">
              5 Etapas.
              <br />
              Da Anamnese ao <span className="accent">Fechamento.</span>
            </h2>
            <p className="section-sub">Do momento em que o paciente chega até o plano entregue no celular dele.</p>
          </div>
        </div>
        <div className="steps-rail">
          <div className="steps-track">
            {steps.map((s, i) => (
              <article className="step" key={s.tag}>
                <span className="step-big" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="step-num">0{i + 1}</span>
                <span className="step-tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
          <div className="container">
            <div className="steps-bar" aria-hidden="true">
              <i />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Proof() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.fromTo(
          '.proof-photo',
          { clipPath: 'inset(18% 14% 18% 14% round 24px)' },
          { clipPath: 'inset(0% 0% 0% 0% round 24px)', ease: 'none', scrollTrigger: { trigger: '.proof-photo', start: 'top 90%', end: 'top 30%', scrub: true } },
        );
        gsap.fromTo(
          '.proof-photo img',
          { yPercent: -7 },
          { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.proof-photo', start: 'top bottom', end: 'bottom top', scrub: true } },
        );
        gsap.from('.proof h2, .proof hr', {
          y: 30,
          opacity: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.proof h2', start: 'top 85%' },
        });
        scope.current!.querySelectorAll<HTMLElement>('[data-count]').forEach(el => {
          const target = Number(el.dataset.count);
          const n = { v: 0 };
          el.textContent = '+0';
          gsap.to(n, {
            v: target,
            duration: 2.2,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
            onUpdate: () => void (el.textContent = `+${Math.round(n.v).toLocaleString('pt-BR')}`),
          });
        });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} className="section proof">
      <div className="container proof-grid">
        <div className="proof-photo">
          <img src={doctorImg} alt={testimonial.name} />
          <span className="proof-badge">
            <Icon name="shield" size={16} /> Parceiro do Planninglist
          </span>
        </div>
        <div>
          <h2>
            Aprovado por quem
            <br />
            forma harmonizadores
          </h2>
          <hr />
          <ScrollReveal
            as="blockquote"
            baseOpacity={0.14}
            baseRotation={0}
            blurStrength={3}
            highlightColor="#a78bfa"
            wordAnimationEnd="bottom 55%"
          >
            {testimonial.quote}
          </ScrollReveal>
          <div className="proof-stats">
            {testimonial.stats.map(s => (
              <div key={s.label}>
                <b data-count={s.value}>+{s.value.toLocaleString('pt-BR')}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
          <div className="author">
            <img src={avatarImg} alt="" />
            <div>
              <b>{testimonial.name}</b>
              <span>{testimonial.role}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const scope = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLDivElement>(null);
  const [plan, setPlan] = useState<keyof typeof plans>('mensal');
  const [thumb, setThumb] = useState({ x: 6, w: 0 });
  const onAnchor = useAnchor();
  const p = plans[plan];

  useLayoutEffect(() => {
    const place = () => {
      const btn = toggleRef.current?.querySelector<HTMLElement>('[aria-pressed="true"]');
      if (btn) setThumb({ x: btn.offsetLeft, w: btn.offsetWidth });
    };
    place();
    document.fonts.ready.then(place);
    window.addEventListener('resize', place);
    return () => window.removeEventListener('resize', place);
  }, [plan]);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.from('.pricing .section-head > *, .toggle', {
          y: 36,
          opacity: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.pricing .section-head', start: 'top 85%' },
        });
        gsap.from('.price-card', {
          y: 140,
          rotateX: 20,
          scale: 0.92,
          opacity: 0,
          transformPerspective: 1400,
          ease: 'none',
          scrollTrigger: { trigger: '.price-card', start: 'top 100%', end: 'top 55%', scrub: 1 },
        });
        gsap.from('.perks li', {
          x: -18,
          opacity: 0,
          duration: 0.8,
          stagger: 0.08,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.perks', start: 'top 85%' },
        });
        gsap.to('.pricing-aura', { scale: 1.15, opacity: 0.75, duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} className="section pricing" id="planos">
      <div className="pricing-aura" aria-hidden="true" />
      <div className="container" style={{ textAlign: 'center' }}>
        <div className="section-head">
          <span className="eyebrow">Preço</span>
          <h2 className="section-title" style={{ marginTop: 10 }}>
            Tudo liberado, <span className="accent">do primeiro dia.</span>
          </h2>
          <p className="section-sub">Sem plano básico nem recurso escondido. Você só escolhe como prefere pagar.</p>
        </div>

        <div className="toggle" ref={toggleRef} role="group" aria-label="Forma de pagamento">
          <span className="toggle-thumb" style={{ width: thumb.w, transform: `translateX(${thumb.x}px)` }} />
          <button type="button" aria-pressed={plan === 'mensal'} onClick={() => setPlan('mensal')}>
            Mensal
          </button>
          <button type="button" aria-pressed={plan === 'trimestral'} onClick={() => setPlan('trimestral')}>
            Trimestral <span className="badge">menor preço</span>
          </button>
        </div>

        <div className="price-card">
          <div className="price-swap" key={plan}>
            <div className="price">
              <sup>R$</sup>
              <b>{p.price ?? 'XX'}</b>
              <small>{p.period}</small>
            </div>
            <p className="price-after">{p.after}</p>
          </div>
          <p className="price-note">Sem fidelidade. Cancele quando quiser, direto no app.</p>
          <p className="price-hl">{p.highlight}</p>
          <hr />
          <ul className="perks">
            {planPerks.map(perk => (
              <li key={perk}>
                <Icon name="check" size={18} />
                {perk}
              </li>
            ))}
          </ul>
          <a href={CHECKOUT} className="btn btn-primary" onClick={onAnchor}>
            Começar por R$47
          </a>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const scope = useRef<HTMLElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.from('.faq .section-head > *', {
          y: 36,
          opacity: 0,
          duration: 1.1,
          stagger: 0.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.faq .section-head', start: 'top 85%' },
        });
        gsap.from('.faq-item', {
          y: 30,
          opacity: 0,
          duration: 0.9,
          stagger: 0.07,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.faq-list', start: 'top 85%' },
        });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} className="section faq" id="ajuda">
      <div className="container">
        <div className="section-head">
          <h2 className="section-title">Perguntas frequentes</h2>
          <p className="section-sub">Tudo o que você precisa saber antes de começar.</p>
        </div>
        <div className="faq-list">
          {faq.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq-item${isOpen ? ' is-open' : ''}`} key={item.q}>
                <button
                  type="button"
                  className="faq-q"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  {item.q}
                  <span className="faq-plus" aria-hidden="true" />
                </button>
                <div className="faq-a" id={`faq-${i}`} role="region">
                  <div>
                    {item.a ? <p>{item.a}</p> : <p className="todo">Resposta igual à do site atual.</p>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  const scope = useRef<HTMLElement>(null);
  const onAnchor = useAnchor();

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.fromTo(
          '.final-orb',
          { scale: 0.4, opacity: 0.3 },
          { scale: 1, opacity: 1, ease: 'none', scrollTrigger: { trigger: scope.current, start: 'top bottom', end: 'bottom bottom', scrub: true } },
        );
        gsap.from('.final p, .final .hero-actions', {
          y: 30,
          opacity: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.final p', start: 'top 92%' },
        });
      });
    },
    { scope },
  );

  return (
    <section ref={scope} className="section final">
      <div className="final-grid" aria-hidden="true" />
      <div className="final-orb" aria-hidden="true" />
      <div className="container">
        <h2>
          <SplitText tag="span" text="Sua próxima consulta" splitType="words" mask effect="rise" delay={70} textAlign="center" />
          <br />
          <SplitText
            tag="span"
            className="accent"
            text="já pode ser 100% digital."
            splitType="words"
            mask
            effect="rise"
            delay={70}
            textAlign="center"
          />
        </h2>
        <p>Tudo liberado, do primeiro dia. Sem fidelidade: cancele quando quiser, direto no app.</p>
        <div className="hero-actions">
          <Magnet padding={70} magnetStrength={4}>
            <a href={CHECKOUT} className="btn btn-primary" onClick={onAnchor}>
              Começar por R$47
            </a>
          </Magnet>
          <a href="#app" className="btn btn-ghost" onClick={onAnchor}>
            Veja o App por dentro
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const onAnchor = useAnchor();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <Logo />
        <nav className="nav" aria-label="Rodapé" style={{ display: 'flex' }}>
          {nav.map(l => (
            <a key={l.href} href={l.href} onClick={onAnchor}>
              {l.label}
            </a>
          ))}
        </nav>
        <span>© Planninglist</span>
      </div>
    </footer>
  );
}

export default function App() {
  useGSAP(() => {
    // Positions shift once the photos and fonts are in; re-measure every trigger.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts.ready.then(refresh);
    gsap.matchMedia().add(MOTION, () => {
      gsap.from('.wa', { y: 90, opacity: 0, duration: 1.2, ease: 'expo.out', delay: 2.2 });
    });
    return () => window.removeEventListener('load', refresh);
  });

  return (
    <SmoothScroll>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Preview />
        <Features />
        <Steps />
        <Proof />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      {/* shortcut: número do WhatsApp desconhecido; troque o href por https://wa.me/55DDDNUMERO */}
      <a className="wa" href="#" aria-label="Dúvidas? Fale com a gente no WhatsApp">
        <Icon name="chat" size={24} />
        <span>Dúvidas? Fale com a gente</span>
      </a>
    </SmoothScroll>
  );
}
