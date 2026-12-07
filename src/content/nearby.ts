import type { Locale } from "@/i18n/translations";
import places from "./nearby-places.json";
import photos from "./nearby-photos.json";

export const nearby = places;
export type NearbyPlace = (typeof nearby)[number];

export const nearbyPath = (locale: Locale, slug?: string) => `/${locale}/nearby${slug ? `/${slug}` : ""}`;
export const nearbyLanguages = (slug?: string) => ({
  en: nearbyPath("en", slug),
  es: nearbyPath("es", slug),
  zh: nearbyPath("zh", slug),
  "x-default": nearbyPath("en", slug),
});

export const placeCity = (place: NearbyPlace) =>
  ("city" in place ? place.city : undefined) ?? (place.slug === "teatro-sanchez-aguilar" ? "Samborondón" : "Guayaquil");

const chineseCities: Partial<Record<string, string>> = {
  Guayaquil: "瓜亚基尔",
  "Samborondón": "桑博龙东",
  "Durán": "杜兰",
  Yaguachi: "亚瓜奇",
};

export const nearbyCityLabel = (locale: Locale, city: string) =>
  locale === "zh" ? chineseCities[city] ?? city : city;

export const placeMapQuery = (place: NearbyPlace) =>
  [place.names.es, place.address, placeCity(place), "Ecuador"].join(", ");

export const placeMap = (place: NearbyPlace) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(placeMapQuery(place))}`;

const authorities: Record<string, { name: string; url: string }> = {
  carmel: { name: "Carmelitas Descalzos · Parroquia Nuestra Señora del Carmen", url: "https://ocdcolombia.org/nuestras-casas/conventos/" },
  uartesLibrary: { name: "Universidad de las Artes · Biblioteca de las Artes", url: "https://biblioteca.uartes.edu.ec/inicio/ayuda/horarios/" },
  cristoParish: { name: "Parroquia Cristo del Consuelo", url: "https://www.rts.com.ec/noticia/padre-benigno-reyes-semana-santa-es-el-centro-de-nuestra-fe-el-corazon-del-cristiano/" },
  muegano: { name: "Muégano Teatro", url: "https://sensorial.org.ec/mapeo/teatro/espacios-de-presentacion-teatro/" },
  uartes: { name: "Universidad de las Artes · MZ14", url: "https://mz14.uartes.edu.ec/inicio/programacion/" },
  orchestra: { name: "Orquesta Sinfónica de Guayaquil", url: "https://osg.gob.ec/eventos/" },
  augustine: { name: "Orden de San Agustín Ecuador", url: "https://agustinos.ec/parroquia-san-agustin-guayaquil/" },
  sanAlejo: { name: "Parroquia San Alejo · Arquidiócesis de Guayaquil", url: "https://communio.arquidiocesisdeguayaquil.org.ec/info/directorio/" },
  sanJacinto: { name: "Diócesis de San Jacinto", url: "https://diocesisdesanjacinto.org/directorio-de-sacerdotes/" },
  ingeArts: { name: "Fundación Inge Brückmann – Promotora de Arte y Cultura", url: "https://www.teatrocentrodearte.org/contacto" },
  plazaLagos: { name: "Plaza Lagos Town Center", url: "https://www.plazalagos.com.ec/" },
  parksSambo: { name: "Empresa Pública Municipal de Parques de Samborondón", url: "https://epmpsamborondon.gob.ec/" },
  dase: { name: "Empresa Pública de Desarrollo, Acción Social y Educación (DASE EP)", url: "https://guayaquil.gob.ec/polifuncional-viernes-santo-recuperacion-espacio-onu/" },
  schoenstatt: { name: "Schoenstatt Ecuador", url: "https://schoenstatt.ec/santuarios" },
  sambo: { name: "Municipio de Samborondón", url: "https://www.samborondon.gob.ec/" },
  samboparish: { name: "Parroquia Santa Ana de Samborondón", url: "https://www.samborondon.gob.ec/lugares-que-visitar-en-ciudad-samborondon/" },
  uees: { name: "Universidad Espíritu Santo (UEES)", url: "https://uees.edu.ec/" },
  hipo: { name: "Hipódromo Miguel Salem Dibo", url: "https://www.samborondon.gob.ec/lugares-que-visitar-en-la-puntilla/hipodromo-miguel-salemn-dibo/" },
  junta: { name: "Junta de Beneficencia de Guayaquil", url: "https://www.juntadebeneficencia.org.ec/cementerios/" },
  barcelona: { name: "Barcelona Sporting Club", url: "https://barcelonasc.com.ec/" },
  emelec: { name: "Club Sport Emelec", url: "https://emelec.com.ec/" },
  fedeguayas: { name: "Federación Deportiva del Guayas", url: "https://fedeguayas.com.ec/" },
  atm: { name: "Agencia de Tránsito y Movilidad (ATM)", url: "https://atm.gob.ec/movilidad/aerovia/" },
  yaguachi: { name: "Municipio de San Jacinto de Yaguachi", url: "https://municipiodeyaguachi.gob.ec/municipio/" },
  "yaguachi-diocese": { name: "Diócesis de San Jacinto", url: "https://diocesisdesanjacinto.org/" },
  duran: { name: "Municipio de Durán", url: "https://duran.gob.ec/" },
  gobguayas: { name: "Gobernación del Guayas", url: "https://www.gobernacionguayas.gob.ec/" },
  cultura: { name: "Casa de la Cultura Ecuatoriana, Núcleo del Guayas", url: "https://casadelacultura.gob.ec/" },
  armada: { name: "Instituto de Historia Marítima, Armada del Ecuador", url: "https://www.armada.mil.ec/blog/armada-en-la-comunidad-3/el-complejo-civico-naval-jambeli-en-constante-actividad-al-servicio-de-la-comunidad-nacional-e-internacional-552" },
  botanical: { name: "Asociación Ecuatoriana de Orquideología · Jardín Botánico de Guayaquil", url: "https://www.orquideasecuador.org.ec/jardínbotánico" },
  "pro-bosque": { name: "Fundación Pro-Bosque", url: "https://www.bosqueprotectorcerroblanco.org/" },
  "environment-park": { name: "Autoridad ambiental del Área Nacional de Recreación Parque Lago", url: "https://www.ambiente.gob.ec/" },
  pantanal: { name: "Zoológico El Pantanal", url: "https://turismo.guayaquil.gob.ec/es/experiencias/naturaleza" },
  river: { name: "Fundación Malecón 2000", url: "https://malecon.org.ec/fundacion.php" },
  city: { name: "Municipio de Guayaquil", url: "https://guayaquil.gob.ec/" },
  parks: { name: "Parques EP Guayaquil", url: "https://parquesep.gob.ec/" },
  maac: { name: "Museo Antropológico y de Arte Contemporáneo", url: "https://turismo.guayaquil.gob.ec/es/experiencias/cultura" },
  nahim: { name: "Museo Nahim Isaías", url: "https://turismo.guayaquil.gob.ec/es/experiencias/cultura" },
  presley: { name: "Museo Presley Norton", url: "https://turismo.guayaquil.gob.ec/es/experiencias/cultura" },
  fire: { name: "Benemérito Cuerpo de Bomberos de Guayaquil", url: "https://www.bomberosguayaquil.gob.ec/acerca-del-museo/" },
  church: { name: "Arquidiócesis de Guayaquil", url: "https://www.conferenciaepiscopal.ec/arquidiocesis-de-guayaquil.html" },
  environment: { name: "Administración del Área Nacional de Recreación Isla Santay", url: "https://www.ambiente.gob.ec/wp-content/uploads/downloads/2024/11/COSTA-2-OK.pdf" },
  theatre: { name: "Fundación Sánchez Aguilar", url: "https://teatrosanchezaguilar.org/terminos.html" },
};

const sources: Record<string, string> = {
  oldhall: "https://www.samborondon.gob.ec/lugares-que-visitar-en-ciudad-samborondon/",
  sambocenter: "https://www.samborondon.gob.ec/antiguo-palacio-municipal-casa-museo/",
  uees: "https://www.samborondon.gob.ec/lugares-que-visitar-en-la-puntilla/museo-uess/",
  hipo: authorities.hipo.url,
  buijo: "https://www.primicias.ec/noticias/patrocinado/buijo-historico-espacio-clave-para-potenciar-el-turismo/",
  inventory: "https://www.geoportaligm.gob.ec/geodescargas/guayaquil/mt_guayaquil_socioeconomico.pdf",
  sanfrancisco: "https://guayaquil.gob.ec/plaza-san-francisco-plaza-rocafuerte-historia-detras-espacios-emblematicos/",
  faith: "https://guayas.gob.ec/wp-content/uploads/dmdocuments/turismo/GUIA-TURISTICA-GUAYAS-2024-Espanol.pdf",
  cemetery: authorities.junta.url,
  carmen: "https://www.primicias.ec/guayaquil/sagrado-corazon-jesus-monumentos-cristo-fiestas-julianas-fundacion-99962/",
  craft: "https://visita.guayas.gob.ec/que-hacer",
  barcelona: authorities.barcelona.url,
  emelec: authorities.emelec.url,
  fedeguayas: "https://www.elcomercio.com/deportes/futbol/monumento-alberto-spencer-estadio-modelo/",
  atm: authorities.atm.url,
  rail: "https://ec.viajandox.com/duran/estacion-del-tren-de-duran-A3596",
  library: "https://biblioteca.guayaquil.gob.ec/visitas-solicitudes/",
  culturehouse: "https://www.goraymi.com/es-ec/guayas/guayaquil/museos/museo-casa-cultura-carlos-zevallos-menendez-aec814d0a",
  naval: authorities.armada.url,
  naturecity: "https://turismo.guayaquil.gob.ec/es/experiencias/naturaleza",
  cerroblanco: authorities["pro-bosque"].url,
  conservation: "https://guayaquil.gob.ec/ocho-areas-conservacion-biodiversidad-guayaquil/",
  kennedy: "https://guayaquil.gob.ec/fundacion-siglo-xxi-ejecuto-mantenimiento-parque-lineal-ciudadela-kennedy-norte/",
  parquelago: "https://www.ambiente.gob.ec/wp-content/uploads/downloads/2024/11/COSTA-2-OK.pdf",
  lighthouse: "https://guayaquil.gob.ec/faro-cerro-santa-ana-renueva-obra-artistica-limita-ingreso-mes/",
  miniature: "https://malecon.org.ec/educacion.php",
  malecon: "https://malecon.org.ec/turismo.php",
  monuments: "https://guayaquil.gob.ec/monumentos-sitios-historicos-proyectan-identidad-guayaquil-mundo/",
  route: "https://servicios.turismo.gob.ec/wp-content/uploads/2023/04/Manual_generacion_rutas_itinerarios_sub2021_compressed.pdf",
  culture: "https://turismo.guayaquil.gob.ec/es/experiencias/cultura",
  museums: "https://guayaquil.gob.ec/descubre-cultura-historia-guayaquil-caminando-museos/",
  cacao: "https://guayaquil.gob.ec/museo-cacao-abre-puertas-manera-gratuita-bajo-administracion-municipio/",
  fire: authorities.fire.url,
  panama: "https://guayaquil.gob.ec/calle-panama-puerta-turistica-guayaquil-rincon-magico/",
  colon: "https://www.goraymi.com/es-ec/guayas/guayaquil/parques-plazas/plaza-colon-a31e23a37",
  foundation: authorities.river.url,
  parks: authorities.parks.url,
  guayarte: "https://parquesep.gob.ec/plaza-guayarte/",
  nature: authorities.environment.url,
  samborondon: "https://www.samborondon.gob.ec/lugares-que-visitar-en-la-puntilla/",
};

export const placeAuthority = (place: NearbyPlace) => authorities[place.manager];
export const placeSource = (place: NearbyPlace) => sources[place.source] ?? place.source;

type Photo = { src: string; source: string };
export const placePhoto = (slug: string): Photo | undefined => (photos as Record<string, Photo>)[slug];

export const nearbyLabels = {
  en: { title: "Nearby attractions", intro: "Pair Guayaquil Historical Park with a visit to Samborondón, the Guayas riverfront, the historic centre or the Salado estuary.", all: "View all nearby attractions", history: "History and features", about: "About this attraction", authority: "Visitor information and site management", facts: "Basic information", officialName: "Local name", address: "Address or visitor entrance", hours: "Opening hours and admission", current: "Check the visitor information before departing. Access and prices can change for events or individual facilities.", transport: "Getting there", cityTransit: "From Guayaquil Historical Park, set the destination using the address below. By car or taxi, allow for traffic between La Puntilla and Guayaquil. For public transit, check the current route and walking connection in Maps.", localTransit: "From Guayaquil Historical Park, use the theatre entrance on Vía a Samborondón as your destination. Check the available transfers or arrange a taxi if attending an evening performance.", route: "Suggested walking route", photo: "Photo spot", faq: "Frequently asked question", reviews: "Visitor ratings and reviews", reviewLink: "See current reviews on Google Maps", source: "Visitor information source", photoSource: "Photo source", map: "Open this attraction in Google Maps", back: "Guayaquil Historical Park" },
  es: { title: "Atractivos cercanos", intro: "Combina el Parque Histórico con una visita a Samborondón, la ribera del Guayas, el centro histórico o el Estero Salado.", all: "Ver todos los atractivos cercanos", history: "Historia y características", about: "Acerca de este atractivo", authority: "Gestión e información para visitantes", facts: "Datos básicos", officialName: "Nombre local", address: "Dirección o acceso para visitantes", hours: "Horarios y entradas", current: "Consulta la información para visitantes antes de salir. El acceso y las tarifas pueden variar según los eventos o las instalaciones.", transport: "Cómo llegar", cityTransit: "Desde el Parque Histórico, marca como destino la dirección indicada. En auto o taxi, deja margen para el tráfico entre La Puntilla y Guayaquil. Para transporte público, consulta la ruta vigente y el tramo a pie en Maps.", localTransit: "Desde el Parque Histórico, usa como destino la entrada del teatro en la vía a Samborondón. Consulta las conexiones vigentes o reserva un taxi para una función nocturna.", route: "Recorrido a pie sugerido", photo: "Punto para fotografías", faq: "Pregunta frecuente", reviews: "Valoraciones y reseñas", reviewLink: "Consultar reseñas actuales en Google Maps", source: "Fuente de información para visitantes", photoSource: "Fuente de la fotografía", map: "Abrir este lugar en Google Maps", back: "Parque Histórico de Guayaquil" },
  zh: { title: "周边游览", intro: "从瓜亚基尔历史公园出发，可搭配桑博龙东、瓜亚斯河岸、历史中心或萨拉多河口的景点。", all: "查看全部周边景点", history: "历史背景与特色", about: "关于景点", authority: "管理机构与访客咨询", facts: "基础信息", officialName: "当地名称", address: "地址或访客入口", hours: "开放时间与门票", current: "请出发前查阅访客信息。个别设施及活动的开放和费用可能另有安排。", transport: "交通方式", cityTransit: "从历史公园出发，请按下列地址定位目的地。自驾或搭出租车从拉蓬蒂利亚前往瓜亚基尔时，预留通勤时间。搭公共交通可先在地图核对当日线路和步行接驳。", localTransit: "从历史公园出发，请导航至桑博龙东大道的剧院入口。观看晚间演出时，可先核对公共交通接驳或安排出租车。", route: "建议步行路线", photo: "拍摄机位", faq: "常见问题", reviews: "游客评分与评价", reviewLink: "到 Google 地图查看当前评分和评价", source: "访客资料来源", photoSource: "照片来源", map: "在 Google 地图查看本景点", back: "瓜亚基尔历史公园" },
} satisfies Record<Locale, Record<string, string>>;

const santayTransit = {
  en: "From La Puntilla, head toward the Guayaquil bridge entrance by Calle El Oro. Verify whether the bridge is open. For a boat alternative, check Guayas river departures with the protected-area administration before travelling to a pier.",
  es: "Desde La Puntilla, dirígete al acceso del puente en el sector de la calle El Oro. Confirma que el paso esté abierto. Si prefieres ir en lancha, consulta las salidas con la administración del área protegida antes de ir al muelle.",
  zh: "从拉蓬蒂利亚出发，可先前往瓜亚基尔埃尔奥罗街一带的跨河步行桥入口，出发前查看通行公告。若考虑乘船，先向保护区管理方询问班次，再前往码头。",
};

export function placeTransit(locale: Locale, place: NearbyPlace) {
  if (place.slug === "isla-santay") return santayTransit[locale];
  const city = placeCity(place);
  if (city === "Samborondón" && place.manager !== "theatre") return cantonTransit[locale].samborondon;
  if (city === "Durán") return cantonTransit[locale].duran;
  return place.manager === "theatre" ? nearbyLabels[locale].localTransit : nearbyLabels[locale].cityTransit;
}

const cantonTransit = {
  en: { samborondon: "From Historical Park, use the exact Samborondón destination and visitor entrance. Allow for traffic along Vía a Samborondón and check the return connection.", duran: "From Historical Park, set the attraction’s own address as the destination. If using Aerovía, check the onward connection from the Durán cable-car station; the stations are separate." },
  es: { samborondon: "Desde el Parque Histórico, marca el nombre y acceso del atractivo en Samborondón. Prevé tráfico en la vía y confirma el regreso.", duran: "Desde el Parque Histórico, marca la dirección exacta del atractivo. Si usas la Aerovía, comprueba la conexión terrestre desde la estación del teleférico." },
  zh: { samborondon: "从历史公园出发，请按具体景点与访客入口导航，预留桑博龙东大道的通勤时间，并提前核对回程。", duran: "从历史公园出发，请定位景点的具体入口。若乘空中缆车到杜兰，请另查缆车站到景点的地面接驳。" },
};
