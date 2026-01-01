import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import ChangeLocale from "./ChangeLocale";
import "./Header.css";

export default function Header() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  const menuLinks = [
    { title: t("home.about"), link: "/#about" },
    { title: t("home.portfolio"), link: "/#portfolio" },
    {
      title: "CV",
      link: "/MarcelaFikrlovaCV.pdf",
      download: true,
      img: "/imgs/svg/downloadIcon.svg",
    },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`py-4 px-4 z-50 fixed top-0 left-0 w-full transition-all duration-300 backdrop-blur border-b flex items-center ${
        scrolled ? "border-b-black py-2" : "border-b-transparent"
      }`}
    >
      <div className="logo"></div>

      <ChangeLocale />

      <ul className="uppercase font-sans font-medium flex ml-auto">
        {menuLinks.map((link) => (
          <li key={link.title} className="mr-4 pb-1 group">
            <a
              href={link.link}
              download={link.download}
              className="headerLink flex hover:text-redLink"
            >
              {link.title}

              {link.img && (
                <img
                  src={link.img}
                  alt="download CV"
                  className="ml-1 h-5 w-5 group-hover:p-0.5 rounded-full bg-opacity-50 group-hover:bg-redLink transition duration-500"
                />
              )}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
