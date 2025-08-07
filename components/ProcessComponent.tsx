import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import processSteps from "../data/ProcessStepsDB.json";

const ProcessComponent = () => {
  return (
    <section id="process" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">
            Our Care Process
          </h2>
          <div className="w-24 h-1 bg-[#0e7490] mx-auto"></div>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            A personalized approach to your health journey
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 transform -translate-x-1/2 z-0"></div>

          <div className="space-y-32">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Timeline circle */}
                <div className="hidden md:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0e7490] z-10 border-4 border-white shadow-lg"></div>

                <div
                  className={`flex flex-col md:flex-row ${
                    index % 2 === 0 ? "" : "md:flex-row-reverse"
                  } items-center gap-8 md:gap-16`}
                >
                  <div className="md:w-5/12">
                    <div className="relative rounded-2xl overflow-hidden shadow-xl h-72 w-full">
                      <Image
                        src={step.image}
                        alt={step.title}
                        layout="fill"
                        objectFit="cover"
                      />
                    </div>
                  </div>

                  <div className="md:w-7/12 relative">
                    {/* Number on left/right depending on index */}
                    <div className="absolute -left-8 md:hidden top-0 w-12 h-12 rounded-full bg-[#0e7490] flex items-center justify-center text-white font-bold text-xl">
                      {index + 1}
                    </div>

                    <div className="md:flex items-center mb-6 hidden">
                      <div className="w-12 h-12 rounded-full bg-[#0e7490] flex items-center justify-center text-white font-bold text-xl mr-4">
                        {index + 1}
                      </div>
                      <h3 className="text-2xl font-bold text-gray-800">
                        {step.title}
                      </h3>
                    </div>

                    <div className="md:hidden mb-6">
                      <h3 className="text-2xl font-bold text-gray-800 pl-14">
                        {step.title}
                      </h3>
                    </div>

                    <p className="text-gray-600 mb-6">{step.description}</p>
                    <ul className="space-y-3">
                      {step.details.map((detail, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.1 }}
                          className="flex items-start"
                        >
                          <svg
                            className="w-5 h-5 text-[#0e7490] mt-1 mr-3 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                          <span className="text-gray-700">{detail}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessComponent;
