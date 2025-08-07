import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import services from '@/data/serviceDB.json' 


const TestimonialsComponent = () => {
  return (
       <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">
              Our Specialized Services
            </h2>
            <div className="w-24 h-1 bg-[#0e7490] mx-auto"></div>
            <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive care tailored to your unique health and wellness
              needs
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="relative overflow-hidden rounded-2xl shadow-xl group"
              >
                <div className="relative h-72">
                  <Image
                    src={service.image}
                    alt={service.title}
                    layout="fill"
                    objectFit="cover"
                    className="transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="flex items-center mb-2">
                    <span className="text-3xl mr-3">{service.icon}</span>
                    <h3 className="text-2xl font-bold">{service.title}</h3>
                  </div>
                  <p className="mb-4">{service.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="text-white border border-white px-4 py-2 rounded-full text-sm hover:bg-white/10 transition-colors"
                  >
                    Learn More
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default TestimonialsComponent