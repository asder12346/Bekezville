import React from "react";
import { motion } from "motion/react";
import { Building2 } from "lucide-react";

export function About() {
  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-zinc-900 mb-8">Welcome To Bekezville</h1>
          
          <div className="space-y-6 text-lg text-zinc-600 leading-relaxed">
            <p>
              Bekezville Resources Ltd is a leading Real Estate firm with headquarters in Lekki Lagos Nigeria, offering second to none real estate services that are incomparable in the industry. Our expertise spans Real Estate Marketing, Sales, Development, Management and Consultancy.
            </p>
            <p>
              We source and provide real estate solutions and investment opportunities to our esteemed clients, while offering them top notch customer/consultancy services.
            </p>
            <p>
              We are committed to integrity and efficient service delivery which are expressed as we help our clients transform their home ownership and real estate investment dreams into reality by providing them with the best options of genuine deals with flexible payment plans. We go beyond sales and acquisition to giving our clients the best customer experience that delight them, culminating in added value to their investments. We achieve this with the help of our well experienced team of professionals whose expertise speak for itself. With Bekezville Resources Ltd, your investments are secure and high returns are guaranteed.
            </p>
            <p>
              Our properties are painstakingly selected and due diligence done across board. They are located mostly on the well planned Mega City lying along the Lagos Island, Lekki, Ajah, Sangotedo, Ibeju-Lekki, Epe axis of Lagos State. We also have beautiful estates on the Lagos mainland, located in Isheri-Magodo, Ikeja, Surulere, Shimawa, Mowe-Ofada, Ikorodu, Epe, Alimosho etc. Also available are our estates in Owerri, Awka, Asaba, Enugu, Warri, Abuja, Port-Harcourt etc.
            </p>
            <p>
              We also have exotically finished 1-5 Bedroom Apartments, Terrace Duplexes, Semi-Detached Duplexes and Fully Detached Duplexes with flexible payment plans.
            </p>
            <p className="font-medium text-zinc-900 mt-8">
              It will be our great pleasure to work with you in bringing your real estate ownership and investment dreams to practical reality.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
