import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const AboutComponent = () => {
  return (
    <section className="py-24 bg-[#0e7490] text-white" id="about">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="lg:w-2/5"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl h-full w-full">
              <Image
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
                alt="Dr. Amelia West"
                // layout="fill"
                width={1000}
                height={1000}
                objectFit="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e7490] to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:w-3/5"
          >
            <h2 className="text-4xl font-serif font-bold mb-6">
              20+ Years of Medical Excellence
            </h2>
            <p className="text-xl mb-8">
              Dr. Amelia West is a board-certified physician with extensive
              experience in personalized care and cutting-edge treatments. Her
              approach combines medical expertise with a deep understanding of
              holistic wellness.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="flex items-start">
                <svg
                  className="w-8 h-8 text-amber-400 mr-4 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <div>
                  <h3 className="text-xl font-bold mb-2">Board Certified</h3>
                  <p className="opacity-90">
                    Recognized expertise in internal medicine and dermatology
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <svg
                  className="w-8 h-8 text-amber-400 mr-4 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z"
                  />
                </svg>
                <div>
                  <h3 className="text-xl font-bold mb-2">Personalized Care</h3>
                  <p className="opacity-90">
                    Tailored treatments based on your unique health profile
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <svg
                  className="w-8 h-8 text-amber-400 mr-4 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    Cutting-Edge Technology
                  </h3>
                  <p className="opacity-90">
                    State-of-the-art diagnostic and treatment options
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <svg
                  className="w-8 h-8 text-amber-400 mr-4 mt-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <div>
                  <h3 className="text-xl font-bold mb-2">
                    Compassionate Approach
                  </h3>
                  <p className="opacity-90">
                    Dedicated to your comfort and wellbeing
                  </p>
                </div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-[#0e7490] px-8 py-4 rounded-full text-lg font-bold shadow-lg hover:bg-gray-100 transition-colors"
            >
              Schedule Your Visit
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutComponent;
