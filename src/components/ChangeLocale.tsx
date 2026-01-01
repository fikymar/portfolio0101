import { useTranslation } from "react-i18next";

export default function ChangeLocale() {
  const { i18n } = useTranslation();

  const change = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div>
      <button
        onClick={() => change("cs")}
        className={`localebtn text-black border border-black text-xs p-2 rounded-full mx-1 my-2 font-sans transition ${
          i18n.language.startsWith("cs") ? "text-redLink font-medium" : ""
        }`}
      >
        CS
      </button>

      <button
        onClick={() => change("en")}
        className={`localebtn text-black border border-black text-xs p-2 rounded-full mx-1 my-2 font-sans transition ${
          i18n.language.startsWith("en") ? "text-redLink font-medium" : ""
        }`}
      >
        EN
      </button>
    </div>
  );
}
