import React, { useState, useRef, useContext } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MailCheck,
  MailX,
  IndianRupee,
  Handshake,
  Blocks,
} from "lucide-react";

import axios_instance from "../api/axios";
import { CoverContext } from "../context/CoverContextProvider";

const Contact = () => {
  const { showCover, handleCoverAnimationComplete } =
    useContext(CoverContext);

  const [error, setError] = useState(false);
  const [isSubmit, setIsSubmit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const formRef = useRef(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isLoading) return;

    setError(false);
    setIsSubmit(false);
    setIsLoading(true);

    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const message = messageRef.current.value;

    axios_instance
      .post("/contact", { name, email, message })
      .then(() => {
        setIsSubmit(true);
        setError(false);

        // Reset all form fields after successful submission
        formRef.current?.reset();
      })
      .catch(() => {
        setError(true);
        setIsSubmit(false);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const faq = [
    {
      id: 1,
      heading: <Handshake size={23} />,
      question: "What can I offer?",
      answer:
        "I specialize in developing intelligent AI agents, MCP servers and integrations, LLM-powered workflows, and custom AI tools. I also offer API development and machine learning solutions, focusing on building scalable, production-ready systems.",
    },
    {
      id: 2,
      heading: <IndianRupee size={23} />,
      question: "Pricing?",
      answer:
        "Project pricing is determined by its scope, complexity, and specific requirements. Please get in touch to discuss your project and receive a tailored quote.",
    },
    {
      id: 3,
      heading: <Blocks size={23} />,
      question: "Can I get a Proof of Concept (POC)?",
      answer:
        "Yes, I provide POC development to validate project feasibility and demonstrate potential outcomes. Pricing is based on the scope and complexity of the engagement.",
    },
  ];

  const inputStyle =
    "w-full rounded-lg border border-white/15 bg-white/[0.04] px-4 py-3 text-[#EEEEEE] placeholder:text-gray-500 outline-none transition-all duration-300 focus:border-[#C72C41] focus:ring-1 focus:ring-[#C72C41]";

  return (
    <article className="min-h-screen px-4 sm:px-6 lg:px-8 pt-6 pb-24">
      {/* Existing page transition */}
      <motion.div
        className="fixed inset-0 bg-black z-50 pointer-events-none"
        initial={{ x: "0%" }}
        animate={{ x: showCover ? "0%" : "100%" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        onAnimationComplete={handleCoverAnimationComplete}
      />

      <div className="max-w-6xl mx-auto">
        {/* Page heading */}
        <motion.div
          className="text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-[#EEEEEE] text-4xl sm:text-5xl lg:text-6xl inline-block py-2 underline underline-offset-8 decoration-1 decoration-[#C72C41]">
            Lets Connect
          </h1>
        </motion.div>

        {/* FAQ section */}
        <section className="mb-16">
          <div className="flex flex-col items-center mb-8">
            <h2 className="text-[#EEEEEE] text-2xl sm:text-3xl font-semibold">
              Frequently Asked Questions
            </h2>
            <div className="w-12 h-[2px] bg-[#C72C41] mt-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {faq.map((item, index) => (
              <motion.div
                key={item.id}
                className="group relative flex flex-col p-6 rounded-xl border border-white/10 bg-white/[0.025] shadow-sm shadow-[#C72C41]/20 transition-all duration-300 hover:border-[#C72C41]/60 hover:shadow-md hover:shadow-[#C72C41]/20"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.12 }}
                whileHover={{ y: -4 }}
              >
                <div className="flex items-center justify-between gap-4 mb-5">
                  <h3 className="text-[#EEEEEE] text-lg font-semibold">
                    {item.question}
                  </h3>

                  <div className="shrink-0 text-[#C72C41] transition-transform duration-300 group-hover:scale-110">
                    {item.heading}
                  </div>
                </div>

                <p className="text-gray-400 text-sm sm:text-base leading-7 text-left">
                  {item.answer}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Contact form section */}
        <section className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-[#EEEEEE] text-2xl sm:text-3xl font-semibold">
              Ping Me
            </h2>
            <div className="w-12 h-[2px] bg-[#C72C41] mx-auto mt-3" />
          </div>

          <motion.div
            className="rounded-xl border border-white/10 bg-white/[0.025] p-5 sm:p-8 shadow-sm shadow-[#C72C41]/20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Name and email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm text-gray-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    ref={nameRef}
                    id="name"
                    type="text"
                    placeholder="Your name"
                    className={inputStyle}
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm text-gray-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    ref={emailRef}
                    id="email"
                    type="email"
                    placeholder="Your email address"
                    className={inputStyle}
                    required
                  />
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm text-gray-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  ref={messageRef}
                  id="message"
                  rows={6}
                  placeholder="Enter your message here..."
                  className={`${inputStyle} resize-y min-h-36`}
                  required
                />
              </div>

              {/* Submit and feedback */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-sm min-h-5" aria-live="polite">
                  {isSubmit && (
                    <span className="text-green-400">
                      Message sent successfully!
                    </span>
                  )}

                  {error && (
                    <span className="text-red-500">
                      Something went wrong. Please try again.
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  aria-label="Send message"
                  className="self-end sm:self-auto flex items-center justify-center gap-2 rounded-lg border border-[#C72C41] px-5 py-3 text-[#EEEEEE] transition-all duration-300 hover:bg-[#C72C41] hover:shadow-md hover:shadow-[#C72C41]/30 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="text-sm">
                    {isLoading ? "Sending..." : "Send Message"}
                  </span>

                  {isSubmit ? (
                    <MailCheck size={19} className="text-green-400" />
                  ) : error ? (
                    <MailX size={19} className="text-red-500" />
                  ) : (
                    <Mail size={19} />
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </section>
      </div>
    </article>
  );
};

export default Contact;