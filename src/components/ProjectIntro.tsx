import { useI18n } from "../libs/i18n";

export const ProjectIntro = () => {
  const { t } = useI18n();

  return (
    <section className="project-intro">
      <div className="project-intro__content">
        {/* <p className="project-intro__eyebrow">{t("hero.eyebrow")}</p> */}
        <h1>{t("hero.title")}</h1>
        <p>{t("hero.subtitle")}</p>
      </div>
    </section>
  );
};
