import {
  FaGithub,
  FaLinkedin,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      className="
      border-t
      border-slate-800
      mt-20
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        py-10
        "
      >
        <div
          className="
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-6
          "
        >
          {/* Left */}

          <div>
            <h2
              className="
              text-3xl
              font-black
              bg-gradient-to-r
              from-cyan-400
              to-purple-500
              bg-clip-text
              text-transparent
              "
            >
              Yazhini S
            </h2>

            <p className="text-slate-400 mt-2">
              Aspiring Software Developer
            </p>
          </div>

          {/* Center */}

          <div className="flex gap-6 text-2xl">

            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="
              hover:text-cyan-400
              transition
              "
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="
              hover:text-cyan-400
              transition
              "
            >
              <FaLinkedin />
            </a>

          </div>

          {/* Right */}

          <button
            onClick={scrollTop}
            className="
            p-4
            rounded-full
            bg-gradient-to-r
            from-cyan-500
            to-purple-500
            hover:scale-110
            transition
            "
          >
            <FaArrowUp />
          </button>
        </div>

        <div
          className="
          text-center
          text-slate-500
          mt-8
          "
        >
          © 2026 Yazhini S. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;