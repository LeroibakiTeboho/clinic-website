import React from 'react'
import services from "@/data/serviceDB.json"; 

const Footer = () => {
  return (
       <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <h3 className="text-xl font-serif font-bold mb-6">West Clinic</h3>
              <p className="opacity-80 mb-6">
                Providing exceptional personalized care in a luxurious,
                comfortable environment.
              </p>
              <div className="flex space-x-4">
                {["twitter", "facebook", "instagram", "linkedin"].map(
                  (social) => (
                    <a
                      key={social}
                      href="#"
                      className="opacity-70 hover:opacity-100 transition-opacity"
                    >
                      <span className="sr-only">{social}</span>
                      <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center">
                        {social.charAt(0).toUpperCase()}
                      </div>
                    </a>
                  )
                )}
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {[
                  "Services",
                  "About Dr. West",
                  "Testimonials",
                  "Process",
                  "Contact",
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="opacity-80 hover:opacity-100 hover:text-[#0e7490] transition-all"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Services</h4>
              <ul className="space-y-3">
                {services.map((service) => (
                  <li key={service.title}>
                    <a
                      href="#"
                      className="opacity-80 hover:opacity-100 hover:text-[#0e7490] transition-all"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6">Contact</h4>
              <address className="not-italic opacity-80">
                <p className="mb-3">123 Luxury Avenue</p>
                <p className="mb-3">Medical District, City Center</p>
                <p className="mb-3">Phone: (555) 123-4567</p>
                <p className="mb-3">Email: info@westclinic.com</p>
              </address>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm opacity-70">
            <p>
              © {new Date().getFullYear()} West Clinic. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
  )
}

export default Footer