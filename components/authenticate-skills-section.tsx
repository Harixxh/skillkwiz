"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AuthenticateSkillsSection() {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left side stacked images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative w-full md:w-1/3 h-[420px] md:h-[460px]"
          >
            <div className="group/img1 absolute top-2 left-0 w-[68%] h-[72%] -rotate-6 hover:rotate-0 hover:z-30 hover:scale-105 transition-all duration-300 z-10 shadow-xl rounded-xl overflow-hidden border-2 border-white">
              <Image
                src="/images/homepage/skills_1.png"
                alt="Professional working at night"
                width={350}
                height={500}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="group/img2 absolute bottom-2 right-2 w-[68%] h-[72%] rotate-6 hover:rotate-0 hover:z-30 hover:scale-105 transition-all duration-300 z-20 shadow-xl rounded-xl overflow-hidden border-2 border-white">
              <Image
                src="/images/homepage/skills_2.png"
                alt="Professional in tech environment"
                width={350}
                height={500}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>

          {/* Center content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full md:w-1/3 text-center my-4 md:my-0 z-20"
          >
            <h2 className="text-3xl font-bold text-[#00418d] mb-4">
              Authenticate Skills,
              <br />
              Simplify Hiring
            </h2>
            <p className="text-gray-700 leading-relaxed">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </motion.div>

          {/* Right side stacked images */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative w-full md:w-1/3 h-[420px] md:h-[460px]"
          >
            <div className="absolute top-2 right-0 w-[68%] h-[72%] rotate-6 hover:rotate-0 hover:z-30 hover:scale-105 transition-all duration-300 z-10 shadow-xl rounded-xl overflow-hidden border-2 border-white">
              <Image
                src="/images/homepage/skills_3.png"
                alt="Professional at workstation"
                width={350}
                height={500}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute bottom-2 left-2 w-[68%] h-[72%] -rotate-6 hover:rotate-0 hover:z-30 hover:scale-105 transition-all duration-300 z-20 shadow-xl rounded-xl overflow-hidden border-2 border-white">
              <Image
                src="/images/homepage/skills_4.png"
                alt="Business professional looking at digital interface"
                width={350}
                height={500}
                className="object-cover w-full h-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
