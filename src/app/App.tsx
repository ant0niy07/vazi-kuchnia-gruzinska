import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import {
  Menu,
  Phone,
  MapPin,
  MessageCircle,
  ExternalLink,
  Star,
  Flame,
  X,
  ChevronDown,
} from "lucide-react";
import { Toaster } from "sonner";
import { business } from "../config/business";
import { delivery } from "../data/delivery";
import { menu, type Lang } from "../data/menu";
import { LanguageSwitcher } from "../components/common/LanguageSwitcher";
import { MotionReveal } from "../components/common/MotionReveal";
import { MenuTabs } from "../components/menu/MenuTabs";
import { ReservationSheet } from "../components/reservation/ReservationSheet";
const recommendations = {
  one: ["kh-meat", "classic"],
  couple: ["popular-kh-meat", "popular-classic", "salad"],
  family: ["popular-imereti", "popular-kh-meat", "kharcho", "medok"],
  group: ["popular-try", "popular-kh-meat", "salad", "medok"],
};
export default function App() {
  const { t, i18n } = useTranslation();
  const loc = useLocation();
  const nav = useNavigate();
  const lang = (loc.pathname.split("/")[1] || "pl") as Lang;
  const [mobile, setMobile] = useState(false);
  const [reservation, setReservation] = useState(false);
  const [rec, setRec] = useState<keyof typeof recommendations>("couple");
  const privacy = loc.pathname.endsWith("/privacy");
  useEffect(() => {
    if (!["pl", "en", "ru"].includes(lang)) {
      nav("/pl", { replace: true });
      return;
    }
    void i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    localStorage.setItem("vazi-language", lang);
    const title = {
      pl: "VAZI Kuchnia Gruzińska | Warszawa Praga-Południe",
      en: "VAZI Georgian Cuisine | Warsaw",
      ru: "VAZI Грузинская кухня | Варшава",
    }[lang];
    document.title = title;
    document.querySelector('meta[name="description"]')?.remove();
    const meta = document.createElement("meta");
    meta.name = "description";
    meta.content = {
      pl: "Chinkali, chaczapuri i gruzińska gościnność w Warszawie.",
      en: "Khinkali, khachapuri and Georgian hospitality in Warsaw.",
      ru: "Хинкали, хачапури и грузинское гостеприимство в Варшаве.",
    }[lang];
    document.head.append(meta);
  }, [lang, i18n, nav]);
  if (privacy) return <Privacy lang={lang} />;
  const featured = menu.filter((x) => x.category === "popular").slice(0, 8);
  const openReservation = () => setReservation(true);
  return (
    <>
      <header>
        <Link className="brand" to={`/${lang}`} aria-label="VAZI homepage">
          <span>VAZI</span>
          <small>Kuchnia Gruzińska</small>
        </Link>
        <nav className="desktop-nav">
          <a href="#menu">{t("nav.menu")}</a>
          <a href="#fire">{t("nav.story")}</a>
          <a href="#delivery">{t("nav.delivery")}</a>
          <a href="#contact">{t("nav.contact")}</a>
        </nav>
        <LanguageSwitcher />
        <a className="phone desktop-only" href={business.phoneHref}>
          <Phone size={17} />
          {business.phone}
        </a>
        <button
          className="button primary desktop-only"
          onClick={openReservation}
        >
          {t("actions.reserve")}
        </button>
        <button
          className="mobile-toggle"
          onClick={() => setMobile((v) => !v)}
          aria-expanded={mobile}
          aria-label="Menu"
        >
          {mobile ? <X /> : <Menu />}
        </button>
      </header>
      <AnimatePresence>
        {mobile && (
          <motion.nav
            className="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <a href="#menu" onClick={() => setMobile(false)}>
              {t("nav.menu")}
            </a>
            <a href="#delivery" onClick={() => setMobile(false)}>
              {t("nav.delivery")}
            </a>
            <a href="#contact" onClick={() => setMobile(false)}>
              {t("nav.contact")}
            </a>
            <button onClick={openReservation}>{t("actions.reserve")}</button>
            <LanguageSwitcher onChange={() => setMobile(false)} />
          </motion.nav>
        )}
      </AnimatePresence>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{t("hero.eyebrow")}</p>
            <h1>{t("hero.title")}</h1>
            <p className="lead">{t("hero.text")}</p>
            <p className="address">
              <MapPin /> {business.address}
            </p>
            <a
              className="rating-pill"
              href={business.maps}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Star fill="currentColor" /> {business.rating} · Google Maps
            </a>
            <div className="hero-actions">
              <a className="button primary" href="#delivery">
                {t("actions.order")}
              </a>
              <button className="button secondary" onClick={openReservation}>
                {t("actions.reserve")}
              </button>
            </div>
            <div className="delivery-mini">
              {delivery.map((d) => (
                <span key={d.name}>{d.name}</span>
              ))}
            </div>
          </div>
          <div className="hero-photo">
            <img
              src="/media/vazi/hero-khachapuri.webp"
              width="920"
              height="920"
              alt={
                {
                  pl: "Gorące adżarskie chaczapuri",
                  en: "Hot Adjarian khachapuri",
                  ru: "Горячее хачапури по-аджарски",
                }[lang]
              }
            />
            <div className="steam" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </div>
        </section>
        <section className="quick">
          <a href="#delivery">
            <ExternalLink />
            {t("actions.order")}
          </a>
          <button onClick={openReservation}>
            <Flame />
            {t("actions.reserve")}
          </button>
          <a href={business.phoneHref}>
            <Phone />
            {t("actions.call")}
          </a>
          <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
            <MessageCircle />
            WhatsApp
          </a>
          <a href={business.maps} target="_blank" rel="noopener noreferrer">
            <MapPin />
            {t("actions.directions")}
          </a>
        </section>
        <MotionReveal className="section popular">
          <p className="eyebrow">{t("popular.eyebrow")}</p>
          <h2>{t("popular.title")}</h2>
          <div className="dish-grid">
            {featured.map((d, i) => (
              <motion.article
                className="dish"
                key={d.id}
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src={
                    d.image ||
                    ["/media/vazi/khinkali.webp", "/media/vazi/banquet.webp"][
                      i % 2
                    ]
                  }
                  width="500"
                  height="380"
                  loading="lazy"
                  alt={d.name[lang]}
                />
                <div>
                  <h3>{d.name[lang]}</h3>
                  <strong>{d.price} zł</strong>
                </div>
              </motion.article>
            ))}
          </div>
          <p className="notice">{t("media")}</p>
        </MotionReveal>
        <section id="menu" className="section menu-section">
          <p className="eyebrow">{t("menu.eyebrow")}</p>
          <h2>{t("menu.title")}</h2>
          <MenuTabs lang={lang} availability={t("menu.availability")} />
          <p className="price-note">{t("menu.notice")}</p>
        </section>
        <section id="fire" className="fire">
          <div className="fire-images">
            <img
              src="/media/vazi/mangal.webp"
              width="700"
              height="520"
              loading="lazy"
              alt="Mangal"
            />
            <img
              src="/media/vazi/imeretian.webp"
              width="420"
              height="340"
              loading="lazy"
              alt="Khachapuri"
            />
          </div>
          <MotionReveal>
            <p className="eyebrow">{t("fire.eyebrow")}</p>
            <h2>{t("fire.title")}</h2>
            <p>{t("fire.text")}</p>
          </MotionReveal>
        </section>
        <section className="section recommend">
          <p className="eyebrow">{t("recommend.eyebrow")}</p>
          <h2>{t("recommend.title")}</h2>
          <div className="choice-row">
            {(["one", "couple", "family", "group"] as const).map((k) => (
              <button
                className={rec === k ? "active" : ""}
                onClick={() => setRec(k)}
                key={k}
              >
                {t(`recommend.${k}`)}
              </button>
            ))}
          </div>
          <div className="recommend-result">
            <strong>{t("recommend.result")}:</strong>{" "}
            {recommendations[rec]
              .map((id) => menu.find((d) => d.id === id)?.name[lang])
              .filter(Boolean)
              .join(" · ")}
            <div>
              <a className="button primary" href="#delivery">
                {t("actions.order")}
              </a>
              <button className="button secondary" onClick={openReservation}>
                {t("actions.reserve")}
              </button>
            </div>
          </div>
        </section>
        <section id="delivery" className="delivery section">
          <p className="eyebrow">{t("delivery.eyebrow")}</p>
          <h2>{t("delivery.title")}</h2>
          <p>{t("delivery.text")}</p>
          <div className="delivery-grid">
            {delivery.map((d) => (
              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                key={d.name}
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("actions.order")} — ${d.name}`}
              >
                <span>{d.name}</span>
                <ExternalLink />
              </motion.a>
            ))}
          </div>
        </section>
        <section className="hospitality">
          <img
            src="/media/vazi/banquet.webp"
            width="800"
            height="650"
            loading="lazy"
            alt="Georgian table"
          />
          <div>
            <p className="eyebrow">{t("hospitality.eyebrow")}</p>
            <h2>{t("hospitality.title")}</h2>
            <p>{t("hospitality.text")}</p>
            <a
              className="button primary"
              href={business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("hospitality.ask")}
            </a>
          </div>
        </section>
        <section className="rating-section">
          <div>
            <span>{business.rating}</span>
            <Star fill="currentColor" />
            <p>{t("rating.title")} · Google Maps</p>
          </div>
          <a
            className="button secondary"
            href={business.maps}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("rating.maps")}
          </a>
        </section>
        <Faq lang={lang} />
        <section id="contact" className="contact section">
          <div>
            <p className="eyebrow">{t("contact.eyebrow")}</p>
            <h2>{t("contact.title")}</h2>
            <p>{business.address}</p>
            <a href={business.phoneHref}>{business.phone}</a>
            <a
              href={business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a
              href={business.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              @vazi.kuchniagruzinska
            </a>
            <button className="button primary" onClick={openReservation}>
              {t("actions.reserve")}
            </button>
          </div>
          <iframe
            src={business.mapEmbed}
            title="Google Maps — VAZI"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </section>
      </main>
      <Footer lang={lang} />
      <div className="mobile-dock">
        <a href="#delivery">{t("actions.order")}</a>
        <button onClick={openReservation}>{t("actions.reserve")}</button>
        <a href={business.phoneHref}>
          <Phone />
          <span className="sr-only">{t("actions.call")}</span>
        </a>
      </div>
      <ReservationSheet open={reservation} onOpenChange={setReservation} />
      <Toaster richColors position="bottom-center" />
    </>
  );
}
function Faq({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(0);
  const data = {
    pl: [
      [
        "Jak zarezerwować stolik?",
        "Użyj formularza na stronie, zadzwoń lub napisz przez WhatsApp albo Instagram. Prośba wymaga potwierdzenia restauracji.",
      ],
      [
        "Czy jest dostępne jedzenie na wynos?",
        "Tak, VAZI oferuje dania na wynos i dostawę.",
      ],
      [
        "Gdzie zamówić dostawę?",
        "Na Pyszne.pl, Wolt, Glovo, Uber Eats lub Bolt Food.",
      ],
      [
        "Jak dotrzeć do restauracji?",
        "Skorzystaj z przycisku trasy do ul. Podskarbińskiej 21/U1.",
      ],
      [
        "Czy można omówić bankiet?",
        "Tak — napisz przez WhatsApp lub Instagram, aby omówić szczegóły.",
      ],
      [
        "Jak potwierdzić ceny?",
        "Aktualną cenę dostawy zawsze pokazuje wybrana platforma.",
      ],
      [
        "Jak działa prośba na Instagramie?",
        "Strona kopiuje treść, a Ty wklejasz ją w Instagram Direct.",
      ],
    ],
    en: [
      [
        "How do I reserve?",
        "Use the form, call, or message us on WhatsApp or Instagram. The restaurant must confirm the request.",
      ],
      ["Is takeaway available?", "Yes, VAZI offers takeaway and delivery."],
      [
        "Where can I order delivery?",
        "Use Pyszne.pl, Wolt, Glovo, Uber Eats or Bolt Food.",
      ],
      ["How do I get there?", "Use directions to Podskarbińska 21/U1."],
      [
        "Can I discuss a banquet?",
        "Yes — message us on WhatsApp or Instagram.",
      ],
      [
        "How are prices confirmed?",
        "The selected delivery platform always shows the current final price.",
      ],
      [
        "How do Instagram requests work?",
        "The website copies your message for you to paste into Instagram Direct.",
      ],
    ],
    ru: [
      [
        "Как забронировать столик?",
        "Используйте форму, позвоните или напишите в WhatsApp или Instagram. Запрос должен подтвердить ресторан.",
      ],
      ["Есть ли еда навынос?", "Да, VAZI предлагает блюда навынос и доставку."],
      [
        "Где заказать доставку?",
        "На Pyszne.pl, Wolt, Glovo, Uber Eats или Bolt Food.",
      ],
      ["Как добраться?", "Откройте маршрут до ul. Podskarbińska 21/U1."],
      ["Можно обсудить банкет?", "Да — напишите в WhatsApp или Instagram."],
      [
        "Как подтвердить цены?",
        "Актуальную итоговую цену показывает выбранная платформа.",
      ],
      [
        "Как работает запрос в Instagram?",
        "Сайт копирует сообщение, которое нужно вставить в Instagram Direct.",
      ],
    ],
  }[lang];
  return (
    <section className="section faq">
      <p className="eyebrow">{useTranslation().t("faq.eyebrow")}</p>
      <h2>{useTranslation().t("faq.title")}</h2>
      {data.map(([q, a], i) => (
        <div className="faq-item" key={q}>
          <button
            onClick={() => setOpen(open === i ? -1 : i)}
            aria-expanded={open === i}
          >
            {q}
            <ChevronDown />
          </button>
          {open === i && <p>{a}</p>}
        </div>
      ))}
    </section>
  );
}
function Footer({ lang }: { lang: Lang }) {
  const { t } = useTranslation();
  return (
    <footer>
      <div>
        <div className="brand">
          <span>VAZI</span>
          <small>Kuchnia Gruzińska</small>
        </div>
        <p>
          {business.address}
          <br />
          {business.phone}
        </p>
      </div>
      <div>
        {delivery.map((d) => (
          <a
            key={d.name}
            href={d.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {d.name}
          </a>
        ))}
      </div>
      <div>
        <a href={business.instagram} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        <Link to={`/${lang}/privacy`}>{t("footer.privacy")}</Link>
      </div>
      <div className="footer-lang">
        <LanguageSwitcher />
      </div>
      <a
        className="credit"
        href="https://instagram.com/ant0niy07"
        target="_blank"
        rel="noopener noreferrer"
      >
        {t("footer.credit")}
      </a>
    </footer>
  );
}
function Privacy({ lang }: { lang: Lang }) {
  const { t } = useTranslation();
  return (
    <main className="privacy">
      <Link to={`/${lang}`}>← {t("privacy.back")}</Link>
      <h1>{t("privacy.title")}</h1>
      <p>{t("privacy.text")}</p>
      <p>{t("privacy.external")}</p>
      <p>
        VAZI Kuchnia Gruzińska
        <br />
        {business.address}
        <br />
        {business.phone}
      </p>
    </main>
  );
}
