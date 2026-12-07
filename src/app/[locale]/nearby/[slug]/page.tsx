import guidanceData from "@/content/nearby-guidance.json";
import planningData from "@/content/nearby-planning.json";
import transitData from "@/content/nearby-transit.json";
import ratings from "@/content/nearby-ratings.json";
import { nearbyAccessFaq, nearbyManagement } from "@/content/nearby-about";
import { TravelFacts, TravelHero } from "@/components/TravelHero";
import routeLabels from "@/content/route-labels.json";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { nearby, nearbyCityLabel, nearbyLabels, nearbyLanguages, nearbyPath, placeAuthority, placeCity, placeMap, placeMapQuery, placePhoto, placeSource, placeTransit } from "@/content/nearby";
import { areaTransit, areas, getVisit, kinds, operatorNotes, practicalLabels, visitAccess, visitLabels, visitNotice } from "@/content/nearby-visit";
import type { Locale } from "@/i18n/translations";
import { locales, siteUrl } from "@/i18n/guides";

const faqPrompts = {
  en: { heading: "Frequently asked questions", time: "How much time should I set aside?", route: "How should I plan my route?", photo: "Where can I take a photo?", hours: "When can I go?" },
  es: { heading: "Preguntas frecuentes", time: "¿Cuánto tiempo conviene reservar?", route: "¿Cómo organizo el recorrido?", photo: "¿Desde dónde puedo tomar una foto?", hours: "¿Cuándo puedo ir?" },
  zh: { heading: "常见问题", time: "建议留多少时间？", route: "怎样安排游览顺序？", photo: "在哪里拍照合适？", hours: "什么时候可以去？" },
};

type Props = { params: Promise<{ locale: string; slug: string }> };

async function resolve(params: Props["params"]) {
  const { locale, slug } = await params;
  const lang = locales.find((value) => value === locale);
  const place = nearby.find((value) => value.slug === slug);
  if (!lang || !place) notFound();
  return { lang, place };
}

export function generateStaticParams() {
  return nearby.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, place } = await resolve(params);
  const url = nearbyPath(lang, place.slug);
  const title = place.names[lang];
  const description = place.text[lang].history;
  const photo = placePhoto(place.slug);
  return {
    title, description,
    alternates: { canonical: url, languages: nearbyLanguages(place.slug) },
    openGraph: { type: "article", title, description, url, images: photo ? [photo.src] : [] },
    twitter: { card: photo ? "summary_large_image" : "summary", title, description, images: photo ? [photo.src] : [] },
  };
}

const guidance: Partial<Record<string, Record<"en" | "es" | "zh", {
  management: string;
  question: string;
  answer: string;
}>>> = guidanceData;

const planning: Partial<Record<string, Record<Locale, string>>> = planningData;
const transit: Partial<Record<string, Record<Locale, string>>> = transitData;

const visitorRatings: Partial<Record<string, number[]>> = ratings;
const ratingSource = "https://www.tripadvisor.com/Tourism-g2651587-Guayas_Province-Vacations.html";
const ratingObserved = new Date("2026-12-07T12:00:00Z");
const reviewCountLabels = { en: "reviews", es: "reseñas", zh: "条评价" };

const sectionCopy = {
  en: {
    about: (name: string) => `About ${name}`,
    history: "History and features",
    observe: "What to look for",
    plan: "How to fit this stop into your day",
    entrance: "Where should I start?",
    admission: "How does admission work?",
    gettingIn: "Find the start of the walk",
    more: "More nearby attraction guides",
    lookFor: "For recent visitor reports, look at the date and check whether the report covers the entrance, the walk or an event you plan to attend.",
  },
  es: {
    about: (name: string) => `Acerca de ${name}`,
    history: "Historia y características",
    observe: "En qué fijarse",
    plan: "Cómo encajar esta parada en el día",
    entrance: "¿Por dónde empiezo la visita?",
    admission: "¿Cómo funciona el acceso?",
    gettingIn: "Ubica el punto de partida",
    more: "Más guías de lugares cercanos",
    lookFor: "Al leer comentarios recientes, fíjate en la fecha y en si se refieren al acceso, al recorrido o a un evento que te interese.",
  },
  zh: {
    about: (name: string) => `关于${name}`,
    history: "历史与景区特色",
    observe: "现场观察重点",
    plan: "这一站怎么安排",
    entrance: "从哪里开始游览？",
    admission: "入场和买票怎么安排？",
    gettingIn: "找到步行起点",
    more: "更多周边专页",
    lookFor: "看近期评价时，可留意评价日期，以及游客说的是哪个入口、哪段路线或哪场活动。",
  },
};

export default async function NearbyAttraction({ params }: Props) {
  const { lang, place } = await resolve(params);
  const labels = nearbyLabels[lang];
  const text = place.text[lang];
  const manager = placeAuthority(place);
  const map = placeMap(place);
  const source = placeSource(place);
  const photo = placePhoto(place.slug);
  const name = place.names[lang];
  const copy = visitLabels[lang];
  const visit = getVisit(place.slug);
  const practical = practicalLabels[lang];
  const faq = faqPrompts[lang];
  const operatorNote = operatorNotes[place.slug]?.[lang];
  const extra = guidance[place.slug]?.[lang];
  const management = nearbyManagement[place.slug]?.[lang];
  const accessFaq = nearbyAccessFaq[place.slug]?.[lang];
  const plan = planning[place.slug]?.[lang];
  const arrival = transit[place.slug]?.[lang];
  const rating = visitorRatings[place.slug];
  const number = new Intl.NumberFormat(lang);
  const ratingLabel = rating
    ? `${number.format(rating[0])}/5 · ${number.format(rating[1])} ${reviewCountLabels[lang]}`
    : null;
  const ratingDate = new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeZone: "UTC" }).format(ratingObserved);
  const sections = sectionCopy[lang];
  const visitText = visit.text[lang];
  const firstStop = visit.route[0];
  const tagline = "tagline" in visitText ? visitText.tagline : text.history;
  const area = areas[lang][visit.area];
  const kind = kinds[lang][visit.kind];
  const { hours, price, operator } = visitAccess(lang, visit.access);
  const accessSource = operator ?? source;
  const city = placeCity(place);
  const relatedPlaces = nearby.filter(({ slug, related }) => place.related.includes(slug) || related.includes(place.slug));
  const cityLabel = nearbyCityLabel(lang, city);
  const directions = new URL("https://www.google.com/maps/dir/");
  directions.search = new URLSearchParams({
    api: "1",
    origin: "Parque Histórico de Guayaquil, Av. Río Esmeraldas, Samborondón, Ecuador",
    destination: placeMapQuery(place),
  }).toString();
  const url = siteUrl + nearbyPath(lang, place.slug);
  const details = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name,
    url,
    description: text.history,
    hasMap: map,
    inLanguage: lang,
    address: { "@type": "PostalAddress", streetAddress: place.address, addressLocality: city, addressCountry: "EC" },
    ...(photo && { image: new URL(photo.src, siteUrl).href }),
  };
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(details).replace(/</g, "\\u003c") }} />
      <TravelHero photo={photo?.src} title={name} tagline={tagline} eyebrow={`${kind} · ${area[0]}`}
        breadcrumb={{ label: labels.title, href: nearbyPath(lang) }}
        action={{ label: labels.map, href: map }}>
        <dl className="attraction-hero-hours">
          <dt>{copy.hour}</dt>
          <dd>{hours}</dd>
        </dl>
        <a className="travel-review-link" href={ratingLabel ? "#reviews" : map}>{ratingLabel ?? copy.rating}</a>
      </TravelHero>
      <TravelFacts items={[
        { label: copy.hour, value: hours },
        { label: copy.ticket, value: price },
        { label: practical.time, value: `${visit.duration} ${copy.minutes}` },
        { label: practical.location, value: <span lang="es">{place.address}</span> },
      ]} />
      <nav className="travel-shell travel-jump-links" aria-label={practical.overview}>
        <a href="#about-attraction">{labels.about}</a>
        <a href="#basics">{labels.facts}</a>
        <a href="#opening-hours">{copy.hour}</a>
        <a href="#admission">{copy.ticket}</a>
        <a href="#transport">{labels.transport}</a>
        <a href="#walking-route">{labels.route}</a>
        <a href="#reviews">{labels.reviews}</a>
        <a href="#faq">{faq.heading}</a>
      </nav>
      <div className="travel-shell guide-body travel-body">
        <section>
          <h2>{copy.intro} · {name}</h2>
          <p>{text.history}</p>
          <h3>{practical.overview}</h3>
          <ul>
            <li>{practical.location} · <span lang="es">{place.address}</span></li>
            <li>{practical.time} · {visit.duration} {copy.minutes}</li>
            <li>{copy.ticket} · {price}</li>
          </ul>
          <h3>{copy.advice}</h3>
          <p>{visitText.tip}</p>
          {plan && <><h3>{sections.plan}</h3><p>{plan}</p></>}
          <h3>{copy.highlights}</h3>
          <ul>{visit.route.slice(1).map((stop) => <li key={stop}><RouteStop label={stop} locale={lang} /></li>)}</ul>
        </section>
        <section id="about-attraction" className="travel-panel">
          <h2>{sections.about(name)}</h2>
          {extra && <p>{extra.management}</p>}
          {management && <>
            <p>{management} <a href={manager.url}><span lang="es">{manager.name}</span></a>{lang === "zh" ? "。" : "."}</p>
            <p>{visitText.detail}</p>
          </>}
          {!management && <p>{labels.authority} · <a href={manager.url}><span lang="es">{manager.name}</span></a></p>}
          {operatorNote && <p>{operatorNote}</p>}
          <p><a href={accessSource}>{practical.source}</a></p>
        </section>
        <section className="travel-panel" id="basics">
          <h2>{labels.facts}</h2>
          <table className="guide-info-table">
            <tbody>
              <tr><th scope="row">{labels.officialName}</th><td lang="es">{place.names.es}</td></tr>
              <tr><th scope="row">{copy.kind}</th><td>{kind}</td></tr>
              <tr><th scope="row">{copy.country}</th><td>{copy.countryName}</td></tr>
              <tr><th scope="row">{copy.city}</th><td>{cityLabel}</td></tr>
              <tr><th scope="row">{copy.area}</th><td>{area[0]}</td></tr>
              <tr><th scope="row">{labels.address}</th><td><span lang="es">{place.address}</span> · {cityLabel}, {copy.countryName}</td></tr>
              {firstStop && <tr><th scope="row">{sections.gettingIn}</th><td><RouteStop label={firstStop} locale={lang} /></td></tr>}
              <tr><th scope="row">{copy.manager}</th><td><a href={manager.url}><span lang="es">{manager.name}</span></a></td></tr>
              <tr><th scope="row">{copy.duration}</th><td>{visit.duration} {copy.minutes}. {copy.editorial}</td></tr>
              <tr><th scope="row">{copy.hour}</th><td>{hours}</td></tr>
              <tr><th scope="row">{copy.ticket}</th><td>{price}</td></tr>
              <tr><th scope="row">{copy.directions}</th><td><a href={map}>{labels.map}</a></td></tr>
              <tr><th scope="row">{labels.reviews}</th><td><a href={map}>{labels.reviewLink}</a></td></tr>
            </tbody>
          </table>
        </section>
        <div className="travel-pair">
        <section id="opening-hours"><h2>{copy.hour}</h2><p>{hours}</p><p>{copy.info} <a href={accessSource}>{labels.source}</a></p></section>
        <section id="admission"><h2>{copy.ticket}</h2><p>{price}</p><a href={accessSource}>{labels.source}</a></section>
        </div>
        <section id="transport">
          <h2>{labels.transport}</h2>
          {arrival ? <p>{arrival}</p> : (
            <>
              <p>{placeTransit(lang, place)}</p>
              <p>{areaTransit[lang][visit.area]}</p>
            </>
          )}
          {firstStop && <p><strong>{sections.gettingIn}</strong> · <RouteStop label={firstStop} locale={lang} /></p>}
          <a href={directions.href}>{practical.route}</a>
        </section>
        <section>
          <h2>{copy.discovery}</h2>
          {!management && <><h3>{sections.history}</h3><p>{visitText.detail}</p></>}
          <h3>{sections.observe}</h3>
          <p>{visitText.experience}</p>
          <p><a href={source}>{labels.source}</a></p>
        </section>
        <section className="travel-panel" id="walking-route">
          <h2>{labels.route}</h2>
          <ol className="travel-route">{visit.route.map((stop, index) => <li key={stop}><strong>{practical.arrival[index === 0 ? 0 : index === visit.route.length - 1 ? 2 : 1]}</strong> · <RouteStop label={stop} locale={lang} /></li>)}</ol>
          <p>{text.walk}</p>
        </section>
        <section>
          <h2>{copy.notice}</h2>
          <p>{visitNotice(lang, visit.kind)}</p>
        </section>
        <section id="photo-spot">
          <h2>{labels.photo}</h2><p>{text.photo}</p>
          {photo && (
            <figure className="nearby-photo travel-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={name} loading="lazy" />
              <figcaption><a href={photo.source}>{labels.photoSource}</a></figcaption>
            </figure>
          )}
        </section>
        <section><h2>{copy.stay}</h2><p>{area[1]}</p></section>
        <section id="reviews">
          <h2>{labels.reviews}</h2>
          {ratingLabel && <p>{ratingLabel} · <a href={ratingSource}>Tripadvisor</a> · <time dateTime="2026-12-07">{ratingDate}</time></p>}
          <p>{sections.lookFor}</p>
          <p><a href={map}>{labels.reviewLink}</a></p>
        </section>
        <section><h2>{copy.directions}</h2><p><span lang="es">{place.address}</span> · {cityLabel}, {copy.countryName}</p><ul><li><a href={map}>{labels.map}</a></li><li><a href={directions.href}>{practical.route}</a></li></ul></section>
        <section id="faq">
          <h2>{faq.heading}</h2>
          <h3>{text.question}</h3><p>{text.answer}</p>
          {(arrival || plan) && <><h3>{sections.entrance}</h3><p>{arrival ?? plan}</p></>}
          {extra && <><h3>{extra.question}</h3><p>{extra.answer}</p></>}
          {accessFaq && <><h3>{accessFaq.question}</h3><p>{accessFaq.answer}</p></>}
          <h3>{sections.admission}</h3><p>{price} <a href="#admission">{copy.ticket}</a></p>
          <h3>{faq.hours}</h3><p>{hours}</p>
          <h3>{faq.time}</h3><p>{visit.duration} {copy.minutes}. {copy.editorial}</p>
          <h3>{faq.route}</h3><p>{text.walk} <a href="#walking-route">{labels.route}</a></p>
          <h3>{faq.photo}</h3><p>{text.photo} <a href="#photo-spot">{labels.photo}</a></p>
        </section>
        {relatedPlaces.length > 0 && (
          <section>
            <h2>{sections.more}</h2>
            <ul className="nearby-cards">
              {relatedPlaces.map((related) => (
                <li key={related.slug}>
                  <Link className="info-card nearby-card" href={nearbyPath(lang, related.slug)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={placePhoto(related.slug)?.src} alt="" loading="lazy" />
                    <span className="info-card-content">{related.names[lang]}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        <p><Link href={`/${lang}`}>{labels.back}</Link></p>
      </div>
    </main>
  );
}


function RouteStop({ label, locale }: { label: string; locale: "en" | "es" | "zh" }) {
  const translated = locale === "es" ? undefined : routeLabels[label as keyof typeof routeLabels]?.[locale];
  return <span lang={translated ? locale : "es"}>{translated ?? label}</span>;
}
