import { MapPin, Phone, Mail, Clock, Loader2, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Mock API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-zinc-50 pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h1 className="text-4xl md:text-5xl font-serif font-medium text-zinc-900 mb-6 tracking-tight">Get in Touch</h1>
            <p className="text-xl text-zinc-500 font-light mb-12">
              Whether you're looking to buy, sell, or simply explore the market, our team is here to provide expert guidance.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100">
                  <MapPin className="h-6 w-6 text-zinc-900" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 mb-1">Office Location</h3>
                  <p className="text-zinc-600">Headquarters in Lekki<br />Lagos, Nigeria</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100">
                  <Phone className="h-6 w-6 text-zinc-900" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 mb-1">Phone</h3>
                  <p className="text-zinc-600">+234 803-666-3555</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100">
                  <Mail className="h-6 w-6 text-zinc-900" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 mb-1">Email</h3>
                  <p className="text-zinc-600">contact@bekezville.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white p-4 rounded-2xl shadow-sm border border-zinc-100">
                  <Clock className="h-6 w-6 text-zinc-900" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-zinc-900 mb-1">Hours</h3>
                  <p className="text-zinc-600">Monday - Friday: 9am - 6pm<br />Saturday - Sunday: By appointment</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-zinc-200/40 border border-zinc-100">
            <h2 className="text-2xl font-serif font-medium text-zinc-900 mb-8">Send us a message</h2>
            
            {isSuccess ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center" role="alert">
                <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-zinc-900 mb-2">Message Sent!</h3>
                <p className="text-zinc-600">Thank you for reaching out. One of our agents will get back to you shortly.</p>
              </div>
            ) : (
              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-zinc-700 mb-2">First Name <span className="text-red-500" aria-hidden="true">*</span></label>
                    <input 
                      id="firstName"
                      name="firstName"
                      type="text" 
                      required
                      aria-required="true"
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all" 
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-zinc-700 mb-2">Last Name <span className="text-red-500" aria-hidden="true">*</span></label>
                    <input 
                      id="lastName"
                      name="lastName"
                      type="text" 
                      required
                      aria-required="true"
                      className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all" 
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-700 mb-2">Email Address <span className="text-red-500" aria-hidden="true">*</span></label>
                  <input 
                    id="email"
                    name="email"
                    type="email" 
                    required
                    aria-required="true"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all" 
                  />
                </div>

                <div>
                  <label htmlFor="inquiryType" className="block text-sm font-medium text-zinc-700 mb-2">Inquiry Type</label>
                  <select 
                    id="inquiryType"
                    name="inquiryType"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all appearance-none"
                  >
                    <option>I'm looking to buy</option>
                    <option>I'm looking to sell</option>
                    <option>General Inquiry</option>
                    <option>Press/Media</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-zinc-700 mb-2">Message <span className="text-red-500" aria-hidden="true">*</span></label>
                  <textarea 
                    id="message"
                    name="message"
                    rows={4} 
                    required
                    aria-required="true"
                    className="w-full px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-zinc-900 transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-zinc-900 text-white py-4 rounded-xl font-medium hover:bg-zinc-800 transition-colors text-lg flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5 mr-2" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
