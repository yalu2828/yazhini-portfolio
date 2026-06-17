const Hero = () => {
  const goToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const viewResume = () => {
    window.open("/Yazhini_Resume.pdf", "_blank");
  };

  return (
    <section
      id="home"
      className="
      relative
      min-h-screen
      flex
      items-center
      overflow-hidden
      pt-32
      "
    >
      {/* Background Glow */}

      <div
        className="
        absolute
        top-20
        left-10
        h-72
        w-72
        rounded-full
        bg-cyan-500/20
        blur-[120px]
        "
      />

      <div
        className="
        absolute
        bottom-20
        right-10
        h-72
        w-72
        rounded-full
        bg-purple-500/20
        blur-[120px]
        "
      />

      <div
        className="
        max-w-7xl
        mx-auto
        px-6
        grid
        lg:grid-cols-2
        gap-20
        items-center
        "
      >
        {/* LEFT */}

        <div>
          <p className="text-cyan-400 text-2xl mb-5">
            Hello, I'm
          </p>

          <h1
            className="
            text-6xl
            md:text-7xl
            lg:text-8xl
            font-black
            leading-tight
            "
          >
            Yazhini{" "}
            <span
              className="
              bg-gradient-to-r
              from-cyan-400
              to-purple-500
              bg-clip-text
              text-transparent
              "
            >
              S
            </span>
          </h1>

          <h2
            className="
            mt-6
            text-3xl
            md:text-4xl
            font-bold
            text-slate-300
            "
          >
            Aspiring Software Developer
          </h2>

          <p
            className="
            mt-8
            text-slate-400
            text-lg
            max-w-xl
            leading-relaxed
            "
          >
            Passionate about building impactful software,
            solving real-world problems, and continuously
            learning modern technologies to create meaningful
            digital experiences.
          </p>

          {/* Buttons */}

          <div className="flex gap-4 mt-10 flex-wrap">
            <button
              onClick={goToProjects}
              className="
              px-8
              py-4
              rounded-2xl
              bg-gradient-to-r
              from-cyan-500
              to-purple-500
              font-semibold
              hover:scale-105
              transition
              "
            >
              View Projects
            </button>

            <button
              onClick={viewResume}
              className="
              px-8
              py-4
              rounded-2xl
              border
              border-cyan-400
              hover:bg-cyan-500/10
              transition
              "
            >
              View Resume
            </button>
          </div>
        </div>

        {/* RIGHT */}

        <div className="flex justify-center">
          <div
            className="
            relative
            w-80
            h-80
            md:w-96
            md:h-96
            rounded-[50px]
            border-4
            border-cyan-400
            flex
            items-center
            justify-center
            shadow-[0_0_80px_rgba(34,211,238,0.5)]
            "
          >
            <h1
              className="
              text-8xl
              md:text-9xl
              font-black
              bg-gradient-to-r
              from-cyan-400
              to-purple-500
              bg-clip-text
              text-transparent
              "
            >
              YS
            </h1>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;