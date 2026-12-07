"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { useLang } from "@/components/LangProvider";
import { nearby, nearbyLabels, nearbyPath } from "@/content/nearby";
import { ui } from "@/i18n/ui";
import galleryImagesData from "@/gallery-data.json";

const MAPS_URL = "https://maps.app.goo.gl/ze1Vao4UNpSs79hY8";

const GOOGLE_REVIEWS = [
  { name: "María Fernanda", avatar: "MF", rating: 5, date: "2024-06-10", original: "es", text: {"en": "A wonderful place that combines history, nature and culture. The historic area recreates nineteenth-century Guayaquil beautifully. Highly recommended for families.", "zh": "这里融合了历史、自然与文化。历史区生动再现了十九世纪的瓜亚基尔，很适合全家游览。", "es": "Un lugar maravilloso que combina historia, naturaleza y cultura. La zona histórica recrea perfectamente la Guayaquil del siglo XIX. Muy recomendado para familias."} },
  { name: "John Smith", avatar: "JS", rating: 5, date: "2024-05-20", original: "en", text: {"es": "¡Un parque histórico estupendo! Los edificios reconstruidos ayudan a imaginar el antiguo Guayaquil. La zona de animales nativos también es fantástica. Una visita imprescindible en Samborondón.", "zh": "这座历史公园很棒！重建的建筑让人想象老瓜亚基尔的样子，本土动物区也很精彩，是桑博龙东值得一去的地方。", "en": "Amazing historical park! The reconstructed historical buildings give you a real sense of old Guayaquil. The wildlife section with native animals is also fantastic. A must-visit in Samborondón."} },
  { name: "李明", avatar: "李", rating: 5, date: "2024-07-05", original: "zh", text: {"en": "A wonderful historical park. It recreates the look of nineteenth-century Guayaquil and has exhibits of Ecuadorian native animals. It is great for families, and the children especially loved it.", "es": "Un parque histórico magnífico. Recrea el aspecto del Guayaquil del siglo XIX y presenta animales nativos del Ecuador. Es ideal para familias y a los niños les encantó.", "zh": "非常棒的历史公园！这里完美重现了19世纪瓜亚基尔的风貌，还有厄瓜多尔本土动物的展示区。非常适合全家出游，孩子们特别喜欢。"} },
  { name: "Carlos Ramírez", avatar: "CR", rating: 4, date: "2024-04-15", original: "es", text: {"en": "An excellent choice for a day of walking and learning. The botanical area has fascinating plants and well-kept gardens. The staff are very friendly.", "zh": "这里很适合边散步边学习。植物区的植物很有意思，花园也维护得很好，工作人员十分友善。", "es": "Excelente opción para un día de caminata y aprendizaje. La zona botánica tiene plantas fascinantes y los jardines están muy bien cuidados. El personal es muy amable."} },
  { name: "Emma Wilson", avatar: "EW", rating: 5, date: "2024-03-28", original: "en", text: {"es": "¡Una joya! El Parque Histórico de Guayaquil está muy bien cuidado. Me encantaron las reconstrucciones arquitectónicas y el jardín botánico. Buena relación calidad-precio y educativo para los niños.", "zh": "这真是一处好地方！瓜亚基尔历史公园维护得很好。我很喜欢重建的建筑和植物园，性价比高，孩子也能学到东西。", "en": "What a gem! The Historical Park of Guayaquil is beautifully maintained. Loved the architectural reconstructions and the botanical garden. Great value for money and educational for kids."} },
  { name: "Sofia Vargas", avatar: "SV", rating: 5, date: "2024-06-25", original: "es", text: {"en": "A lovely park to visit with family. I learned a lot about Guayaquil’s history and saw Ecuadorian animals in a natural setting. I’ll be back soon.", "zh": "这里很适合全家同游。我了解了许多瓜亚基尔的历史，还在自然环境中看到了厄瓜多尔的动物。我会再来。", "es": "Hermoso parque para compartir en familia. Aprendí mucho sobre la historia de Guayaquil y pude ver animales ecuatorianos en un entorno natural. Volveré pronto."} },
];

function ScrollReveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.unobserve(el); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}

function Hero() {
  const { t } = useLang();
  return (
    <section className="hero">
      <div className="hero-bg" />
      <div className="hero-texture" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="hero-tagline">{t.hero.tagline}</p>
        <h1 className="hero-title">{t.hero.title}</h1>
        <p className="hero-subtitle">{t.hero.subtitle}</p>
        <a href="#about" className="hero-cta">
          {t.hero.cta}
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M7 17L17 7M17 7H7M17 7V17" />
          </svg>
        </a>
      </div>
      <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="hero-meta">
          <div className="hero-rating">4.6</div>
          <div className="hero-stars">★★★★☆</div>
          <div className="hero-reviews">11,700 {t.rating.reviews} · {t.rating.source}</div>
        </div>
      </a>
    </section>
  );
}

function About() {
  const { t } = useLang();

  return (
    <section id="about" className="section">
      <ScrollReveal>
        <p className="section-label">01</p>
        <h2 className="section-title">{t.about.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ marginBottom: "3rem", padding: "1.5rem", background: "#f8f9fa", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.05)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1rem" }}>
            {t.about.highlights.title}
          </h3>
          <div className="highlights-grid">
            {t.about.highlights.items.map((item: string, i: number) => (
              <div className="highlight-item" key={i}>
                <div className="highlight-icon" />
                <span className="highlight-text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <p className="about-text" style={{ whiteSpace: "pre-line" }}>{t.about.p1}</p>
        <p className="about-text" style={{ whiteSpace: "pre-line" }}>{t.about.p2}</p>
      </ScrollReveal>
      <ScrollReveal>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", fontWeight: 600, color: "var(--color-deep)", marginTop: "4rem", marginBottom: "2rem" }}>
          {t.about.timeline.title}
        </h3>
        <div className="timeline" style={{ position: "relative", borderLeft: "2px solid rgba(0,0,0,0.1)", paddingLeft: "2rem", marginLeft: "1rem" }}>
          {t.about.timeline.events.map((evt: {period: string, description: string}, i: number) => (
            <div key={i} style={{ position: "relative", marginBottom: "2rem" }}>
              <div style={{ position: "absolute", left: "-2.45rem", top: "0.2rem", width: "14px", height: "14px", borderRadius: "50%", background: "var(--color-gold)", border: "3px solid #fff" }} />
              <strong style={{ display: "block", color: "var(--color-teal)", marginBottom: "0.25rem", fontSize: "0.9rem", textTransform: "uppercase", letterSpacing: "1px" }}>{evt.period}</strong>
              <p style={{ fontSize: "0.95rem", color: "var(--color-earth-soft)", lineHeight: "1.6" }}>{evt.description}</p>
            </div>
          ))}
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ marginTop: "3rem", padding: "2rem", background: "#f8f9fa", borderRadius: "8px", borderLeft: "4px solid var(--color-teal)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "0.5rem" }}>
            {t.about.management.title}
          </h3>
          <p style={{ fontSize: "0.95rem", lineHeight: "1.7", color: "var(--color-stone)" }}>
            {t.about.management.content}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}

function History() {
  const { t } = useLang();
  return (
    <section id="history" className="section" style={{ background: "linear-gradient(180deg, #eee8dd 0%, var(--color-cream) 100%)" }}>
      <ScrollReveal>
        <p className="section-label">02</p>
        <h2 className="section-title">{t.history.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <p className="about-text" style={{ whiteSpace: "pre-line", marginBottom: "3rem" }}>{t.history.intro}</p>
      </ScrollReveal>
      <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        {t.history.sections.map((sec: { subtitle: string; content: string }, i: number) => (
          <ScrollReveal key={i}>
            <div style={{ padding: "2rem", background: "#fff", borderRadius: "8px", borderLeft: "4px solid var(--color-gold)", boxShadow: "0 2px 12px rgba(0,0,0,0.04)" }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.3rem", fontWeight: 600, color: "var(--color-deep)", marginBottom: "1rem" }}>{sec.subtitle}</h3>
              <p style={{ fontSize: "1rem", lineHeight: "1.8", color: "var(--color-earth-soft)", whiteSpace: "pre-line" }}>{sec.content}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal>
        <div style={{ marginTop: "4rem", padding: "2.5rem", background: "var(--color-deep)", borderRadius: "8px", color: "rgba(255,255,255,0.9)" }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", fontWeight: 600, color: "var(--color-gold)", marginBottom: "1.5rem" }}>
            {t.history.buildings.title}
          </h3>
          <ul style={{ display: "flex", flexDirection: "column", gap: "1rem", paddingLeft: "1.5rem", marginBottom: "2rem" }}>
            {t.history.buildings.items.map((item: string, i: number) => (
              <li key={i} style={{ fontSize: "0.95rem", lineHeight: "1.6" }}>{item}</li>
            ))}
          </ul>
          <p style={{ fontSize: "1.05rem", lineHeight: "1.8", color: "#fff", fontStyle: "italic" }}>
            {t.history.buildings.conclusion}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}

function Ecology() {
  const { t } = useLang();
  return (
    <section id="ecology" className="section">
      <ScrollReveal>
        <p className="section-label">03</p>
        <h2 className="section-title">{t.ecology.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
        {t.ecology.sections.map((sec: { subtitle: string; content: string }, i: number) => (
          <ScrollReveal key={i}>
            <div className="info-card" style={{ height: "100%" }}>
              <div className="info-card-title" style={{ color: "var(--color-mountain)", fontSize: "0.9rem", marginBottom: "1rem" }}>{sec.subtitle}</div>
              <p style={{ fontSize: "1rem", lineHeight: "1.7", color: "var(--color-earth-soft)", whiteSpace: "pre-line" }}>{sec.content}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

function Visiting() {
  const { t } = useLang();
  const cards = [
    { title: t.visiting.hours.title, content: t.visiting.hours.content, note: t.visiting.hours.note },
    { title: t.visiting.price.title, content: t.visiting.price.content, note: t.visiting.price.note },
    { title: t.visiting.duration.title, content: t.visiting.duration.content, note: t.visiting.duration.note },
  ];

  return (
    <section id="visiting" style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, #eee8dd 100%)" }}>
      <div className="section">
        <ScrollReveal>
          <p className="section-label">04</p>
          <h2 className="section-title">{t.visiting.title}</h2>
          <div className="section-divider" />
        </ScrollReveal>
        <ScrollReveal>
          <div className="info-grid">
            {cards.map((c, i) => (
              <div className="info-card" key={i}>
                <div className="info-card-title">{c.title}</div>
                <div className="info-card-content">{c.content}</div>
                <div className="info-card-note">{c.note}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="bring-section" style={{ marginTop: "3rem" }}>
            <div className="bring-title">{t.visiting.animals.title}</div>
            <p style={{ fontSize: "0.95rem", lineHeight: "1.7", color: "var(--color-earth-soft)", background: "rgba(255,255,255,0.5)", padding: "1.5rem", borderRadius: "8px", borderLeft: "4px solid var(--color-gold)" }}>
              {t.visiting.animals.content}
            </p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="bring-section">
            <div className="bring-title">{t.visiting.bring.title}</div>
            <ul className="bring-list">
              {t.visiting.bring.items.map((item: string, i: number) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Transportation() {
  const { t } = useLang();

  return (
    <section id="transportation" className="section">
      <ScrollReveal>
        <p className="section-label">05</p>
        <h2 className="section-title">{t.transportation.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ display: "grid", gap: "2rem", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))" }}>
          
          <div className="transport-card">
            <div className="transport-icon">✈️</div>
            <h3 className="transport-title">{t.transportation.airport.title}</h3>
            <p className="transport-content" style={{ marginBottom: "1rem" }}>{t.transportation.airport.content}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {t.transportation.airport.options.map((opt: { name: string; price: string; time: string; steps: string[] }, i: number) => (
                <div key={i} style={{ padding: "1.25rem", background: "rgba(0,0,0,0.03)", borderRadius: "6px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
                    <strong style={{ color: "var(--color-deep)", fontSize: "1.05rem" }}>{opt.name}</strong>
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", display: "flex", gap: "1rem", marginBottom: "1rem" }}>
                    <span style={{ color: "var(--color-gold)", fontWeight: 600 }}>{opt.price}</span>
                    <span>⏱️ {opt.time}</span>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    {opt.steps.map((step: string, j: number) => (
                      <div key={j} style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", lineHeight: "1.5" }}>
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
            <div className="transport-card">
              <div className="transport-icon">🚗</div>
              <h3 className="transport-title">{t.transportation.city.title}</h3>
              <p className="transport-content" style={{ marginBottom: "1rem" }}>{t.transportation.city.content}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", background: "rgba(0,0,0,0.02)", padding: "1.25rem", borderRadius: "6px" }}>
                {t.transportation.city.steps.map((step: string, i: number) => (
                  <div key={i} style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", lineHeight: "1.5" }}>
                    {step}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="transport-card">
              <div className="transport-icon">🚌</div>
              <h3 className="transport-title">{t.transportation.selfDrive.title}</h3>
              <p className="transport-content" style={{ marginBottom: "1rem" }}>{t.transportation.selfDrive.content}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", background: "rgba(0,0,0,0.02)", padding: "1.25rem", borderRadius: "6px" }}>
                {t.transportation.selfDrive.steps.map((step: string, i: number) => (
                  <div key={i} style={{ fontSize: "0.9rem", color: "var(--color-earth-soft)", lineHeight: "1.5" }}>
                    {step}
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </ScrollReveal>
    </section>
  );
}

function Tips() {
  const { t } = useLang();
  return (
    <section id="tips" style={{ background: "linear-gradient(180deg, var(--color-cream) 0%, #e8e2d6 100%)" }}>
      <div className="section">
        <ScrollReveal>
          <p className="section-label">06</p>
          <h2 className="section-title">{t.tips.title}</h2>
          <div className="section-divider" />
        </ScrollReveal>
        <ScrollReveal>
          <ul className="tips-list">
            {t.tips.items.map((tip: string, i: number) => (
              <li className="tip-item" key={i}>
                <span className="tip-number">{String(i + 1).padStart(2, "0")}</span>
                <span className="tip-text">{tip}</span>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Gallery() {
  const { locale, t } = useLang();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const galleryImages = galleryImagesData;

  useEffect(() => {
    if (lightboxIndex !== null && galleryImages.length > 0) {
      const handleKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setLightboxIndex(null);
        if (e.key === "ArrowRight") setLightboxIndex((i) => (i !== null ? (i + 1) % galleryImages.length : null));
        if (e.key === "ArrowLeft") setLightboxIndex((i) => (i !== null ? (i - 1 + galleryImages.length) % galleryImages.length : null));
      };
      window.addEventListener("keydown", handleKey);
      return () => window.removeEventListener("keydown", handleKey);
    }
  }, [lightboxIndex, galleryImages.length]);

  return (
    <section id="gallery" className="section">
      <ScrollReveal>
        <p className="section-label">07</p>
        <h2 className="section-title">{t.gallery.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="gallery-grid">
          {galleryImages.map((src, i) => (
            <div className="gallery-item" key={i} onClick={() => setLightboxIndex(i)}>
              <img src={src} alt={`${t.hero.title} ${i + 1}`} loading="lazy" />
            </div>
          ))}
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="google-maps-btn">
            {t.gallery.viewMore}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </ScrollReveal>
      {lightboxIndex !== null && galleryImages.length > 0 && (
        <div className="lightbox" onClick={() => setLightboxIndex(null)}>
          <button className="lightbox-close" aria-label={ui[locale].photoClose} onClick={() => setLightboxIndex(null)}>×</button>
          <button className="lightbox-prev" aria-label={ui[locale].previous} onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + galleryImages.length) % galleryImages.length); }}>‹</button>
          <img src={galleryImages[lightboxIndex]} alt={`${t.hero.title} ${lightboxIndex + 1}`} className="lightbox-img" />
          <button className="lightbox-next" aria-label={ui[locale].next} onClick={(e) => { e.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % galleryImages.length); }}>›</button>
        </div>
      )}
    </section>
  );
}

function Reviews() {
  const { locale, t } = useLang();

  return (
    <section id="reviews" className="section">
      <ScrollReveal>
        <p className="section-label">08</p>
        <h2 className="section-title">{t.reviews.title}</h2>
        <p className="section-subtitle">{t.reviews.subtitle}</p>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="reviews-grid">
          {GOOGLE_REVIEWS.map((review, i) => (
            <div className="review-card" key={i}>
              <div className="review-header">
                <div className="review-avatar">{review.avatar}</div>
                <div className="review-info">
                  <div className="review-name">{review.name}</div>
                  <div className="review-date">{review.date}</div>
                </div>
                <div className="review-rating">
                  {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                </div>
              </div>
              <p className="review-text">{review.text[locale]}</p>
              {review.original !== locale && <small>{ui[locale].translated}</small>}
              <div className="review-source">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#4285F4"/>
                </svg>
                Google
              </div>
            </div>
          ))}
        </div>
      </ScrollReveal>
      <ScrollReveal>
        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="google-maps-btn">
            {t.reviews.viewMore}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        </div>
      </ScrollReveal>
    </section>
  );
}

function FAQ() {
  const { t } = useLang();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const faqItems = t.faq.items;

  return (
    <section id="faq" className="section">
      <div className="section">
        <ScrollReveal>
          <p className="section-label">09</p>
          <h2 className="section-title">{t.faq.title}</h2>
          <p className="section-subtitle">{t.faq.subtitle}</p>
          <div className="section-divider" />
        </ScrollReveal>
        <ScrollReveal>
          <div className="faq-list">
            {faqItems.map((item: { question: string; answer: string }, i: number) => (
              <div className={`faq-item ${expandedIndex === i ? "expanded" : ""}`} key={i}>
                <button
                  className="faq-question"
                  onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                >
                  <span style={{ color: "var(--color-deep)", fontWeight: 600 }}>{item.question}</span>
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`faq-icon ${expandedIndex === i ? "rotated" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
                {expandedIndex === i && (
                  <div className="faq-answer">
                    {item.answer.split("\n\n").map((paragraph: string, j: number) => (
                      <p key={j}>{paragraph}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function Location() {
  const { locale, t } = useLang();
  return (
    <section id="location" className="section">
      <ScrollReveal>
        <p className="section-label">10</p>
        <h2 className="section-title">{t.location.title}</h2>
        <div className="section-divider" />
      </ScrollReveal>
      <ScrollReveal>
        <div className="location-section">
          <div className="location-map-container">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.377864514757!2d-79.883333!3d-2.016667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91d38f4b0b0b0b0b%3A0x0!2sParque%20Hist%C3%B3rico%20de%20Guayaquil!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
              width="800"
              height="600"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={ui[locale].map}
            />
          </div>
          <div className="location-info">
            <p className="location-address">{t.location.address}</p>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="maps-link">
              {t.location.openMaps}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </a>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

const nearbyHomeSlugs = ["teatro-sanchez-aguilar", "puerto-santa-ana", "las-penas", "malecon-2000", "museo-cacao", "parque-seminario"];

const newNearbyHomeSlugs = [
  "parque-bicentenario-samborondon", "santuario-schoenstatt-ciudad-celeste", "biblioteca-de-las-artes",
  "centro-cultural-mz14", "palacio-de-cristal", "malecon-roberto-gilbert",
  "parque-lineal-jardines-del-salado", "malecon-tarifa", "malecon-siglo-xxi-samborondon", "malecon-alfredo-palacios",
];
const newNearbyHeading = { en: "New visitor guides", es: "Nuevas guías de visita", zh: "新增景点攻略" };

function Nearby() {
  const { locale } = useLang();
  const labels = nearbyLabels[locale];
  return (
    <section id="nearby" className="section">
      <ScrollReveal>
        <h2 className="section-title">{labels.title}</h2>
        <p className="section-subtitle">{labels.intro}</p>
        <div className="section-divider" />
        <div className="footer-links-grid">
          {nearby.filter(({ slug }) => nearbyHomeSlugs.includes(slug)).map((place) => (
            <Link className="info-card" key={place.slug} href={nearbyPath(locale, place.slug)}>
              <span className="info-card-title">{place.names[locale]}</span>
            </Link>
          ))}
        </div>
        <h3>{newNearbyHeading[locale]}</h3>
        <div className="footer-links-grid">
          {nearby.filter(({ slug }) => newNearbyHomeSlugs.includes(slug)).map((place) => (
            <Link className="info-card" key={place.slug} href={nearbyPath(locale, place.slug)}>
              <span className="info-card-title">{place.names[locale]}</span>
            </Link>
          ))}
        </div>
        <p><Link href={nearbyPath(locale)}>{labels.all}</Link></p>
      </ScrollReveal>
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <History />
      <Ecology />
      <Visiting />
      <Transportation />
      <Tips />
      <Gallery />
      <Reviews />
      <FAQ />
      <Location />
      <Nearby />
    </main>
  );
}
