export default function Footer() {
  return (
    <footer className="border-t border-t-black w-full text-center pt-4 flex items-center flex-wrap justify-center gap-2 md:gap-4">
      <a
        href="https://github.com/fikymar"
        target="_blank"
        rel="noopener noreferrer"
        className="headerLink"
      >
        Created by FikyMar 2023
      </a>

      <div className="flex gap-2">
        <a
          href="https://github.com/fikymar"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/imgs/logos/github.svg"
            alt="github"
            className="w-8 h-8 blackBlob group-hover:scale-110 transition"
          />
        </a>

        <a
          href="https://www.linkedin.com/in/fikymar/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/imgs/svg/linkedin.svg"
            alt="linkedin"
            className="w-8 h-8 blackBlob group-hover:scale-110 transition"
          />
        </a>

        <a href="mailto:marcela.jaklova@gmail.com">
          <img
            src="/imgs/svg/mailIcon.svg"
            alt="mail"
            className="w-8 h-8 blackBlob group-hover:scale-110 transition"
          />
        </a>

        <a href="tel:+420739567245">
          <img
            src="/imgs/svg/phoneIcon.svg"
            alt="phone"
            className="w-8 h-8 blackBlob"
          />
        </a>

        <a
          href="https://fikymar.itch.io/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src="/imgs/svg/itchIcon.svg"
            alt="itchio"
            className="w-8 h-8 blackBlob"
          />
        </a>
      </div>
    </footer>
  );
}
