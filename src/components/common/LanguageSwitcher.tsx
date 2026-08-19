import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { Lang } from "../../data/menu";
const langs: [Lang, string][] = [
  ["pl", "pl"],
  ["en", "gb"],
  ["ru", "ru"],
];
export function LanguageSwitcher({ onChange }: { onChange?: () => void }) {
  const { i18n } = useTranslation();
  const nav = useNavigate();
  const loc = useLocation();
  const current = i18n.language.slice(0, 2) as Lang;
  const set = (lang: Lang) => {
    localStorage.setItem("vazi-language", lang);
    void i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    nav(loc.pathname.replace(/^\/(pl|en|ru)/, `/${lang}`));
    onChange?.();
  };
  return (
    <div className="languages" aria-label="Language / Język">
      {langs.map(([lang, flag]) => (
        <button
          key={lang}
          type="button"
          aria-pressed={current === lang}
          onClick={() => set(lang)}
        >
          <img
            src={`/flags/${flag}.svg`}
            width="20"
            height="14"
            alt=""
            aria-hidden="true"
          />
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
