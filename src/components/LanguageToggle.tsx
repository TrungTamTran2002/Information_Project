import { useI18n } from "../libs/i18n";

export const LanguageToggle = () => {
  const { lang, setLang } = useI18n();
  const isVi = lang === "vi";

  const handleToggle = () => setLang(isVi ? "en" : "vi");

  return (
    <div className="language-toggle-wrapper">
      <span className={`language-label ${isVi ? "active" : ""}`}>VI</span>
      <div
        className={`language-toggle ${isVi ? "vi" : "en"}`}
        role="button"
        tabIndex={0}
        onClick={handleToggle}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleToggle();
          }
        }}
      >
        <div className="toggle-flag vi" />
        <div className="toggle-flag en" />
        <div className={`toggle-thumb ${isVi ? "thumb-left" : "thumb-right"}`}>
          <span>{isVi ? "VI" : "EN"}</span>
        </div>
      </div>
      <span className={`language-label ${!isVi ? "active" : ""}`}>EN</span>
    </div>
  );
};
