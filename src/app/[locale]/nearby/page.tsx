import { TravelHero } from "@/components/TravelHero";
import gallery from "@/gallery-data.json";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { nearby, nearbyCityLabel, nearbyLabels, nearbyLanguages, nearbyPath, placeCity, placePhoto } from "@/content/nearby";
import { getVisit, kinds, visitLabels } from "@/content/nearby-visit";
import { locales } from "@/i18n/guides";

type Props = { params: Promise<{ locale: string }> };

async function getLocale(params: Props["params"]) {
  const { locale } = await params;
  return locales.find((lang) => lang === locale) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await getLocale(params);
  const { title, intro } = nearbyLabels[locale];
  return {
    title,
    description: intro,
    alternates: { canonical: nearbyPath(locale), languages: nearbyLanguages() },
  };
}

export default async function NearbyPage({ params }: Props) {
  const locale = await getLocale(params);
  const labels = nearbyLabels[locale];
  const copy = visitLabels[locale];
  const cities = [...new Set(nearby.map(placeCity))];
  return (
    <main>
      <TravelHero photo={gallery[0]} title={labels.title} tagline={labels.intro}
        breadcrumb={{ label: labels.back, href: `/${locale}` }} />
      <div className="travel-shell guide-body travel-body">
        {cities.map((city) => (
          <section key={city}>
            <h2>{nearbyCityLabel(locale, city)}</h2>
            <ul className="nearby-cards">
              {nearby.filter((place) => placeCity(place) === city).map((place) => {
                const visit = getVisit(place.slug);
                return <li key={place.slug}>
                  <Link className="info-card nearby-card" href={nearbyPath(locale, place.slug)}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={placePhoto(place.slug)?.src} alt="" loading="lazy" />
                    <span className="info-card-content">{place.names[locale]}</span>
                    <p>{kinds[locale][visit.kind]} · {visit.duration} {copy.minutes}</p>
                    <p>{place.text[locale].history}</p>
                  </Link>
                </li>;
              })}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
