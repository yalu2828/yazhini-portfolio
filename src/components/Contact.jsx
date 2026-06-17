import { useRef } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaFilePdf,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_ggxwevs",
        "template_9dflvhl",
        form.current,
        "-Md8wWGImIJsi0qy1"
      )
      .then(
        () => {
          alert("Message Sent Successfully!");
          form.current.reset();
        },
        (error) => {
          console.log(error.text);
          alert("Failed to send message.");
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-24 px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold">
            Contact Me
          </h2>

          <p className="text-slate-400 mt-4">
            Have an opportunity, internship, or project idea?
            Let's connect.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
            bg-slate-900/70
            backdrop-blur-xl
            border
            border-slate-800
            rounded-3xl
            p-8
            "
          >
            <h3 className="text-2xl font-bold mb-8">
              Let's Connect
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaEnvelope className="text-cyan-400 text-2xl" />
                <span>
                  yalu2828@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <FaLinkedin className="text-cyan-400 text-2xl" />
                <a
                  href="https://www.linkedin.com/in/yazhini-sankar-556aab328"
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

              <div className="flex items-center gap-4">
                <FaFilePdf className="text-cyan-400 text-2xl" />
                <button
                  onClick={() =>
                    window.open(
                      "/Yazhini_Resume.pdf",
                      "_blank"
                    )
                  }
                >
                  View Resume
                </button>
              </div>

            </div>
          </motion.div>

          {/* Right Side */}

          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="
            bg-slate-900/70
            backdrop-blur-xl
            border
            border-slate-800
            rounded-3xl
            p-8
            space-y-5
            "
          >
            <input
              type="text"
              name="from_name"
              placeholder="Your Name"
              required
              className="
              w-full
              p-4
              rounded-xl
              bg-slate-800
              outline-none
              border
              border-slate-700
              "
            />

            <input
              type="email"
              name="from_email"
              placeholder="Your Email"
              required
              className="
              w-full
              p-4
              rounded-xl
              bg-slate-800
              outline-none
              border
              border-slate-700
              "
            />

            <textarea
              name="message"
              rows="6"
              placeholder="Your Message"
              required
              className="
              w-full
              p-4
              rounded-xl
              bg-slate-800
              outline-none
              border
              border-slate-700
              "
            />

            <button
              type="submit"
              className="
              w-full
              py-4
              rounded-xl
              bg-gradient-to-r
              from-cyan-500
              to-purple-500
              font-semibold
              hover:scale-105
              transition
              "
            >
              Send Message
            </button>
          </motion.form>

        </div>

      </div>
    </section>
  );
};

export default Contact;