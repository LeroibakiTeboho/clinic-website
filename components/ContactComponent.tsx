import { motion } from 'framer-motion'
import React from 'react'


const ContactComponent = () => {
  return (
    <section id="contact" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-serif font-bold text-gray-800 mb-4">Schedule Your Visit</h2>
            <div className="w-24 h-1 bg-[#0e7490] mx-auto"></div>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
              Contact us to book your personalized consultation
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-xl p-8 md:p-12"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0e7490] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0e7490] focus:border-transparent"
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0e7490] focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Service of Interest</label>
                <select className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0e7490] focus:border-transparent">
                  <option>Select a service</option>
                  <option>General Health Consultation</option>
                  <option>Cosmetic Dermatology</option>
                  <option>Wellness Coaching</option>
                  <option>Comprehensive Screening</option>
                </select>
              </div>
              
              <div>
                <label className="block text-gray-700 mb-2">Message</label>
                <textarea 
                  rows={4}
                  className="w-full p-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0e7490] focus:border-transparent"
                ></textarea>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-[#0e7490] hover:bg-[#0c5e75] text-white py-4 rounded-full text-lg font-bold shadow-lg transition-colors"
              >
                Request Appointment
              </motion.button>
            </form>
          </motion.div>
        </div>
      </section>
  )
}

export default ContactComponent