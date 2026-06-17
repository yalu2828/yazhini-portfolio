import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaBullseye,
  FaLightbulb,
} from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="
      py-24
      px-6
      "
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{
            opacity: 0,
            y: -30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold">
            About Me
          </h2>

          <p className="text-slate-400 mt-4">
            A glimpse into who I am and what drives me.
          </p>
        </motion.div>

        {/* Content */}

        <div
          className="
          grid
          lg:grid-cols-2
          gap-10
          "
        >

          {/* Left Card */}

          <motion.div
            initial={{
              opacity: 0,
              x: -80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{ once: true }}
            className="
            bg-slate-900/70
            backdrop-blur-xl
            border
            border-slate-800
            rounded-3xl
            p-10
            "
          >
            <h3
              className="
              text-3xl
              font-bold
              mb-6
              bg-gradient-to-r
              from-cyan-400
              to-purple-500
              bg-clip-text
              text-transparent
              "
            >
              Hello, I'm Yazhini 👋
            </h3>

            <p className="text-slate-300 leading-relaxed">
              I am a Computer Science Engineering
              student specializing in Cyber Security,
              with a strong passion for Software
              Development, Full Stack Development,
              and building meaningful digital solutions.

              <br />
              <br />

              I enjoy learning new technologies,
              solving real-world problems, and
              continuously improving my technical
              and professional skills.
            </p>
          </motion.div>

          {/* Right Grid */}

          <div className="grid sm:grid-cols-2 gap-6">

            {/* Education */}

            <motion.div
              whileHover={{
                y: -10,
              }}
              className="
              bg-slate-900/70
              border
              border-slate-800
              rounded-3xl
              p-8
              "
            >
              <FaGraduationCap
                className="text-cyan-400 text-3xl mb-4"
              />

              <h4 className="font-bold text-xl mb-2">
                Education
              </h4>

              <p className="text-slate-400">
                B.E Computer Science Engineering
                (Cyber Security)
              </p>
            </motion.div>

            {/* Goal */}

            <motion.div
              whileHover={{
                y: -10,
              }}
              className="
              bg-slate-900/70
              border
              border-slate-800
              rounded-3xl
              p-8
              "
            >
              <FaBullseye
                className="text-purple-400 text-3xl mb-4"
              />

              <h4 className="font-bold text-xl mb-2">
                Goal
              </h4>

              <p className="text-slate-400">
                Become a skilled Software Engineer
                and contribute to impactful products.
              </p>
            </motion.div>

            {/* Interests */}

            <motion.div
              whileHover={{
                y: -10,
              }}
              className="
              bg-slate-900/70
              border
              border-slate-800
              rounded-3xl
              p-8
              "
            >
              <FaLaptopCode
                className="text-cyan-400 text-3xl mb-4"
              />

              <h4 className="font-bold text-xl mb-2">
                Interests
              </h4>

              <p className="text-slate-400">
                Full Stack Development,
                Web Applications,
                UI/UX Design.
              </p>
            </motion.div>

            {/* Strength */}

            <motion.div
              whileHover={{
                y: -10,
              }}
              className="
              bg-slate-900/70
              border
              border-slate-800
              rounded-3xl
              p-8
              "
            >
              <FaLightbulb
                className="text-yellow-400 text-3xl mb-4"
              />

              <h4 className="font-bold text-xl mb-2">
                Strength
              </h4>

              <p className="text-slate-400">
                Quick Learner,
                Problem Solver,
                Team Player.
              </p>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;