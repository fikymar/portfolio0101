import { useTranslation } from "react-i18next";

export interface IProject {
  title: string;
  link: string;
  img: string;
  descCZ: string;
  descEN: string;
  techs: string[];
  img2?: string;
  code?: string;
}

export default function Card({
  title,
  link,
  img,
  descCZ,
  descEN,
  techs,
  img2,
  code,
}: IProject) {
  const { i18n } = useTranslation();
  const isEN = i18n.language.startsWith("en");

  return (
    <article className="group wrapper antialiased text-gray-900 w-80 snap-start">
      <div>
        {/* IMAGE + HOVER IMAGE */}
        <div className="relative w-80 h-80">
          <img
            src={img}
            alt={title}
            draggable={false}
            className="pointer-events-none select-none w-full h-full object-cover object-center rounded-lg shadow-md"
          />

          {img2 && (
            <img
              src={img2}
              alt={title}
              draggable={false}
              className="pointer-events-none select-none absolute top-0 w-full h-full object-cover object-center rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition duration-500"
            />
          )}
        </div>

        {/* CONTENT BOX */}
        <div className="relative px-4 -mt-16">
          <div className="bg-white p-6 rounded-lg shadow-lg absolute top-0 left-[5%] z-30 w-[90%]">
            {/* DESCRIPTION */}
            <div className="flex items-baseline">
              <div className="text-gray-600 text-xs font-semibold tracking-wider">
                {isEN ? descEN : descCZ}
              </div>
            </div>

            {/* TITLE */}
            <h4 className="mt-1 text-xl truncate">{title}</h4>

            {/* ICONS */}
            <div className="gap-2 mt-4 flex">
              {code && (
                <a href={code} target="_blank" className="mr-2">
                  <figure className="group">
                    <img
                      src="/imgs/svg/codeIcon.svg"
                      alt={title}
                      className="h-5 w-5 blackBlob"
                    />
                    <figcaption className="invisible group-hover:visible text-redLink">
                      code
                    </figcaption>
                  </figure>
                </a>
              )}

              <a href={link} target="_blank">
                <div className="group">
                  <img
                    src="/imgs/svg/liveIcon.svg"
                    alt={link}
                    className="h-5 w-5 blackBlob"
                  />
                  <p className="invisible group-hover:visible text-redLink transition">
                    live
                  </p>
                </div>
              </a>
            </div>

            {/* TECH LIST */}
            <ul className="list-none list-inside my-2 flex-wrap gap-2 hidden group-hover:flex font-sans">
              {techs.map((tech, i) => (
                <li key={tech} className="-mr-1">
                  {tech}
                  {i < techs.length - 1 && (
                    <span className="text-redLink"> | </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
