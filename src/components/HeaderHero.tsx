import { useI18n } from "../libs/i18n";
import { LanguageToggle } from "./LanguageToggle";

export const HeaderHero = () => {
  const { t } = useI18n();

  return (
    <header className="hero">
      <div>
        <p className="eyebrow">{t("hero.eyebrow")}</p>
        <h2 className="project-title">{t("hero.projectTitle")}</h2>
        <p className="student-label">{t("hero.studentLabel")}</p>
        <p className="lecturer-label">{t("hero.lecturerLabel")}</p>
      </div>
      <div className="hero-actions">
        <button className="primary">{t("hero.explore")}</button>
        <button className="ghost">{t("hero.download")}</button>
        <LanguageToggle />
      </div>
    </header>
  );
};
