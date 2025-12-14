import React from "react";
import { Star } from "lucide-react";
import { testimonials } from "../data/socialProof";

export const SocialProof: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0D0000] mb-4">
            Quem treina comigo,{" "}
            <span className="text-[#8C0303]">tem resultado</span>
          </h2>
          <div className="flex justify-center items-center gap-2 text-yellow-500 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} fill="currentColor" className="w-6 h-6" />
            ))}
          </div>
          <p className="text-gray-600">
            Média de 5.0 estrelas baseada em centenas de avaliações
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-[#8C0303] hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#590202]"
                />
                <div>
                  <h4 className="font-bold text-lg text-[#0D0000]">
                    {item.name}
                  </h4>
                  <p className="text-[#8C0303] font-bold text-sm bg-red-50 px-2 py-1 rounded inline-block">
                    {item.result}
                  </p>
                </div>
              </div>
              <p className="text-gray-600 italic">"{item.text}"</p>
              <div className="flex mt-4 text-yellow-500">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} fill="currentColor" className="w-4 h-4" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
