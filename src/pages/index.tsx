import React from "react";
import Link from "@docusaurus/Link";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import Layout from "@theme/Layout";
import Head from "@docusaurus/Head";
import { FI_TO_EN } from "../utils/localePaths";
import { OptimizedHeroImage, OptimizedCardImage } from "../components/OptimizedImage";

type HomeLocale = "fi" | "en";

interface SectionCard {
  title: string;
  description: string;
  href: string;
  imgAlt: string;
  imgSrc: string;
}

const HOME_COPY: Record<
  HomeLocale,
  {
    heroAlt: string;
    heroSubtitle: string;
    cardsHeading: string;
    readMore: string;
    cardAria: (title: string) => string;
    layoutDescription: string;
    ogTitle: string;
    ogDescription: string;
    jsonLdDescription: string;
    cards: SectionCard[];
  }
> = {
  fi: {
    heroAlt: "Perinteisiä Ryukyu-kobudon aseita harjoitussalin seinää vasten",
    heroSubtitle:
      "Ryukyu-saarten asetaidot: historia, sukulinjat, aseet ja katat. Tutkimussivusto, joka seuraa perinteitä Ryukyu-kuningaskunnan ajoista nykypäivään.",
    cardsHeading: "Tutustu sivustoon",
    readMore: "Lue lisää →",
    cardAria: (title) => `Siirry osioon: ${title}`,
    layoutDescription:
      "Ryukyu-saarten asetaidot: historia, tyylit ja katat. Tutkimussivusto, jonka tiedot perustuvat tarkistettaviin lähteisiin.",
    ogTitle: "Ryukyu Kobudo — Ryukyu-saarten asetaidot",
    ogDescription:
      "Ryukyu-saarten asetaitojen historia, sukulinjat, aseet ja katat — tutkimussivusto.",
    jsonLdDescription: "Ryukyu-saarten asetaidot: historia, tyylit ja katat",
    cards: [
      {
        title: "Historia",
        description:
          "Ryukyu-kuningaskunnasta pechin-sotilasluokan kautta Taira Shinkenin nykyaikaiseen perinteen säilyttämistyöhön. Tutustu siihen, miten asetaidot säilyivät vuosisatojen poliittisten murrosten yli.",
        href: "/historia/",
        imgAlt: "Ryukyu-saarten kuviteltu kartta vanhalla kalligrafialla",
        imgSrc: "/img/card-ryukyu-map.png",
      },
      {
        title: "Tyylit ja koulukunnat",
        description:
          "Ryūkyū Kobujutsu, Matayoshi Kobudō, Yamane-ryū ja muut — jokaisella linjalla on omat tekniikkansa ja nimettyjen opettajien välittämä perinteensä.",
        href: "/tyylit/",
        imgAlt: "Ryukyu-kobudon tyylien sukulinjakaavio",
        imgSrc: "/img/card-lineage-scroll.png",
      },
      {
        title: "Perinteiset aseet",
        description:
          "Kahdeksan keskeistä asetta Taira-linjan opetusohjelmassa: bō, sai, tonfa, nunchaku, kama, tekkō, tinbē-rochin ja surujin. Jokaisella on oma historiansa, tekniikkansa ja katansa.",
        href: "/aseet/",
        imgAlt: "Kahdeksan perinteistä Ryukyu-kobudon asetta seinällä",
        imgSrc: "/img/card-weapons-display.png",
      },
      {
        title: "Kata",
        description:
          "Katanimet ylittävät tyylirajat: sellaiset kataperheet kuin Sakugawa no Kon ja Hamahiga no Sai esiintyvät Taira-linjan, Matayoshi Kobudōn ja karaten aseopetuksessa.",
        href: "/kata/",
        imgAlt: "Kalligrafisesti kirjoitetut katanimet",
        imgSrc: "/img/card-kata-scroll.png",
      },
      {
        title: "Tutkimus",
        description:
          "Keskeisiä japaninkielisiä teoksia ja hakuteoksia Ryukyu-saarten asetaitojen tutkimiseen — sotaa edeltävistä kokoelmista nykyajan okinawalaisen karaten ja kobudon tietosanakirjoihin.",
        href: "/tutkimus",
        imgAlt: "Pino japanilaisia kamppailulajien tutkimus- ja hakuteoksia",
        imgSrc: "/img/card-research-books.png",
      },
      {
        title: "Tietoja",
        description:
          "Tietoa sivuston tarkoituksesta ja laajuudesta sekä tavoista osallistua jatkuvaan tutkimushankkeeseen korjauksilla tai lisälähteillä.",
        href: "/tietoja",
        imgAlt: "Tutkimusta ja dokumentointia kuvaava abstrakti sommitelma",
        imgSrc: "/img/card-about-journal.png",
      },
    ],
  },
  en: {
    heroAlt: "Traditional Ryukyu kobudo weapons against a training-hall wall",
    heroSubtitle:
      "The weapon arts of the Ryukyu Islands: their history, lineages, weapons and kata. A research resource tracing these traditions from the Ryukyu Kingdom to the present day.",
    cardsHeading: "Explore the site",
    readMore: "Read more →",
    cardAria: (title) => `Go to the ${title} section`,
    layoutDescription:
      "The weapon arts of the Ryukyu Islands: history, styles and kata. A research resource supported by verifiable sources.",
    ogTitle: "Ryukyu Kobudo — Weapon Arts of the Ryukyu Islands",
    ogDescription:
      "The history, lineages, weapons and kata of the Ryukyu Islands' weapon arts — a research resource.",
    jsonLdDescription: "The weapon arts of the Ryukyu Islands: history, styles and kata",
    cards: [
      {
        title: "History",
        description:
          "From the Ryukyu Kingdom and the pechin warrior class to the modern preservation work of Taira Shinken. Trace how these weapon arts survived centuries of political change.",
        href: "/historia/",
        imgAlt: "Imagined map of the Ryukyu Islands with historic calligraphy",
        imgSrc: "/img/card-ryukyu-map.png",
      },
      {
        title: "Styles and Schools",
        description:
          "Ryūkyū Kobujutsu, Matayoshi Kobudō, Yamane-ryū and others — each lineage has its own techniques and traditions passed down by named teachers.",
        href: "/tyylit/",
        imgAlt: "Lineage chart of Ryukyu kobudo styles",
        imgSrc: "/img/card-lineage-scroll.png",
      },
      {
        title: "Traditional Weapons",
        description:
          "Eight core weapons form the Taira-line curriculum: bō, sai, tonfa, nunchaku, kama, tekkō, tinbē-rochin and surujin. Each has its own history, techniques and kata.",
        href: "/aseet/",
        imgAlt: "Eight traditional Ryukyu kobudo weapons displayed on a wall",
        imgSrc: "/img/card-weapons-display.png",
      },
      {
        title: "Kata",
        description:
          "Kata names cross style boundaries: families such as Sakugawa no Kon and Hamahiga no Sai recur in Taira-line, Matayoshi and karate weapon traditions.",
        href: "/kata/",
        imgAlt: "Kata names rendered in calligraphy",
        imgSrc: "/img/card-kata-scroll.png",
      },
      {
        title: "Research",
        description:
          "Key Japanese-language books and reference works for researching the weapon arts of the Ryukyu Islands — from pre-war anthologies to modern encyclopaedias of Okinawan karate and kobudo.",
        href: "/tutkimus",
        imgAlt: "Stack of Japanese martial arts research and reference books",
        imgSrc: "/img/card-research-books.png",
      },
      {
        title: "About",
        description:
          "Learn about the site's purpose and scope, and how to contribute corrections or additional sources to this ongoing research project.",
        href: "/tietoja",
        imgAlt: "Abstract composition representing research and documentation",
        imgSrc: "/img/card-about-journal.png",
      },
    ],
  },
};

function useHomeCopy(): (typeof HOME_COPY)["fi"] {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  return currentLocale === "en" ? HOME_COPY.en : HOME_COPY.fi;
}

function HeroSection(): React.ReactElement {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const isEn = currentLocale === "en";
  const copy = useHomeCopy();
  return (
    <section className="kb-hero">
      <OptimizedHeroImage
        src="/img/hero-dojo-wall.png"
        alt={copy.heroAlt}
        width={1184}
        height={448}
      />
      <h1 className="kb-hero__title">Ryukyu Kobudo</h1>
      <p className="kb-hero__subtitle">{copy.heroSubtitle}</p>
      <div className="kb-hero__actions">
        <Link
          to={isEn ? FI_TO_EN["/historia/"] : "/historia/"}
          className="kb-hero__cta kb-hero__cta--primary"
        >
          {isEn ? "Explore history" : "Tutustu historiaan"}
        </Link>
        <Link
          to={isEn ? FI_TO_EN["/aseet/"] : "/aseet/"}
          className="kb-hero__cta kb-hero__cta--secondary"
        >
          {isEn ? "Browse weapons" : "Katso aseet"}
        </Link>
      </div>
    </section>
  );
}

function CardGrid(): React.ReactElement {
  const {
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const isEn = currentLocale === "en";
  const copy = useHomeCopy();
  return (
    <section className="kb-cards">
      <p className="kb-cards__heading">{copy.cardsHeading}</p>
      <div className="kb-grid">
        {copy.cards.map((card) => (
          <article key={card.href} className="kb-card">
            <Link
              to={isEn ? (FI_TO_EN[card.href] ?? card.href) : card.href}
              className="kb-card__link"
              aria-label={copy.cardAria(card.title)}
            >
              <OptimizedCardImage src={card.imgSrc} alt={card.imgAlt} width={384} height={256} />
              <div className="kb-card__body">
                <h2 className="kb-card__title">{card.title}</h2>
                <p className="kb-card__desc">{card.description}</p>
                <span className="kb-card__arrow" aria-hidden="true">
                  {copy.readMore}
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function Home(): React.ReactElement {
  const {
    siteConfig,
    i18n: { currentLocale },
  } = useDocusaurusContext();
  const copy = currentLocale === "en" ? HOME_COPY.en : HOME_COPY.fi;
  return (
    <Layout title={siteConfig.title} description={copy.layoutDescription}>
      <Head>
        <meta property="og:title" content={copy.ogTitle} />
        <meta property="og:description" content={copy.ogDescription} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://kobudo.fi/img/hero-dojo-wall.png" />
        <meta property="og:image:width" content="1184" />
        <meta property="og:image:height" content="448" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://kobudo.fi/img/hero-dojo-wall.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Ryukyu Kobudo",
            url: "https://kobudo.fi",
            description: copy.jsonLdDescription,
            inLanguage: ["fi", "en"],
          })}
        </script>
      </Head>
      <main>
        <HeroSection />
        <CardGrid />
      </main>
    </Layout>
  );
}
