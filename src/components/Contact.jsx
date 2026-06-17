import { motion } from "framer-motion";
import {
  FaPhone,
  FaEnvelope,
  FaLinkedin,
  FaGithub,
  FaFilePdf,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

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
            Contact Me
          </h2>

          <p className="text-slate-400 mt-4">
            Let's connect and build something amazing together.
          </p>
        </motion.div>

        {/* Contact Card */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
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
          <div className="grid md:grid-cols-2 gap-8">

            {/* Left */}

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaPhone className="text-cyan-400 text-2xl" />
                <span>+91 90255 78818</span>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-2xl" />
                <span>yalu2828@gmail.com</span>
              </div>

              <div className="flex items-center gap-4">
                <FaLinkedin className="text-cyan-400 text-2xl" />
                <a
                  href="https://www.linkedin.com/in/yazhini-sankar-556aab328/"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn Profile
                </a>
              </div>

              <div className="flex items-center gap-4">
                <FaGithub className="text-cyan-400 text-2xl" />
                <a
                  href="https://github.com/yalu2828"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub Profile
                </a>
              </div>

            </div>

            {/* Right */}

            <div className="flex flex-col justify-center gap-4">

              <button
                onClick={() =>
                  window.open(
                    "/Yazhini_Resume.pdf",
                    "_blank"
                  )
                }
                className="
                flex
                items-center
                justify-center
                gap-3
                bg-gradient-to-r
                from-cyan-500
                to-purple-500
                px-6
                py-4
                rounded-xl
                "
              >
                <FaFilePdf />
                View Resume
              </button>

              <a
                href="mailto:yourmail@gmail.com"
                className="
                text-center
                border
                border-cyan-500
                px-6
                py-4
                rounded-xl
                hover:bg-cyan-500/10
                transition
                "
              >
                Send Email
              </a>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Contact;