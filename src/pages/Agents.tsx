import { MOCK_AGENTS } from "../data/mockData";
import { Phone, Mail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function Agents() {
  return (
    <div className="min-h-screen bg-white pt-16 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-zinc-900 mb-6 tracking-tight">Meet Our Experts</h1>
          <p className="text-xl text-zinc-500 font-light">
            Our team of seasoned professionals brings decades of experience, unparalleled market knowledge, and a commitment to exceptional service.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {MOCK_AGENTS.map((agent) => (
            <div key={agent.id} className="group">
              <div className="relative overflow-hidden rounded-3xl mb-6 aspect-[4/5]">
                <img 
                  src={agent.image} 
                  alt={agent.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex gap-4 w-full">
                    <a href={`mailto:${agent.email}`} className="flex-1 bg-white/20 backdrop-blur-md hover:bg-white/30 text-white py-3 rounded-xl flex justify-center items-center transition-colors">
                      <Mail className="h-5 w-5" />
                    </a>
                    <a href={`tel:${agent.phone}`} className="flex-1 bg-white text-zinc-900 hover:bg-zinc-100 py-3 rounded-xl flex justify-center items-center transition-colors">
                      <Phone className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-medium text-zinc-900 mb-1">{agent.name}</h3>
              <p className="text-zinc-500 font-medium mb-4">{agent.title}</p>
              <p className="text-zinc-600 leading-relaxed mb-6 line-clamp-3">{agent.bio}</p>
              <Link to={`/listings?agent=${agent.id}`} className="inline-flex items-center text-sm font-semibold text-zinc-900 hover:text-zinc-600 transition-colors uppercase tracking-wider">
                View Listings <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
