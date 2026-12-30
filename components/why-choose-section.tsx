"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function WhyChooseSection() {
  const cards = [
    {
      title: "Skill Library",
      icon: "/images/homepage/books.gif",
      description:
        "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
      initialRotate: -8,
    },
    {
      title: "Secure Testing",
      icon: "/images/homepage/guard.gif",
      description:
        "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition and security numbers, periodically validated throughout the test.",
      initialRotate: 0,
      featured: true,
    },
    {
      title: "Flexible Pricing",
      icon: "/images/homepage/dollar.gif",
      description:
        "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
      initialRotate: 8,
    },
  ];

  return (
    <section className="py-20 bg-[#041848] text-white relative overflow-hidden">
      {/* Full-bleed background banner + globe */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/homepage/why_choose_banner_2.png"
          alt=""
          className="w-full h-full object-cover opacity-75"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-[#041848]/45" />
        <div className="absolute inset-x-0 bottom-0 flex justify-center items-center opacity-45 pointer-events-none">
          <img
            src="/images/homepage/home_globe.gif"
            alt=""
            className="w-full max-w-2xl"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-3">
            Why Choose{" "}
            <span className="text-white">
              Skill<span className="text-[#f73e5d]">Kwiz</span>
            </span>{" "}
            ?
          </h2>
          <p className="text-center max-w-3xl mx-auto mb-14 text-sm md:text-base text-gray-200">
            Discover our unique value propositions designed to enhance your
            recruitment strategy.
            <br />
            Experience the difference SkillKwiz can make in your organization.
          </p>
        </motion.div>

        {/* Cards grid with smooth hover & entrance animations */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-16">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: card.initialRotate }}
              whileHover={{ y: -10, rotate: 0, scale: 1.03 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              className={`bg-white rounded-xl p-6 text-black shadow-xl flex flex-col items-center cursor-default ${
                card.featured ? "md:z-20 ring-2 ring-[#f73e5d]/30" : "md:z-10"
              }`}
            >
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 bg-[#c3dfff] rounded-full flex items-center justify-center overflow-hidden">
                  <img
                    src={card.icon}
                    alt=""
                    className="w-16 h-16 object-cover"
                    aria-hidden="true"
                  />
                </div>
              </div>
              <h3 className="text-[#00418d] text-xl font-bold text-center mb-3">
                {card.title}
              </h3>
              <p className="text-gray-700 text-center text-sm leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="text-center relative z-20">
          <h3 className="text-2xl font-bold mb-4">
            Join the Talent Revolution
          </h3>
          <p className="max-w-2xl mx-auto mb-8 text-sm md:text-base text-gray-200">
            Take the first step towards transforming your hiring process. Make
            selections in line with our tried and tested platform.
          </p>
          <Link
            href="/services"
            className="inline-flex items-center justify-center bg-[#f7d03e] text-black px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all shadow-md"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
}
