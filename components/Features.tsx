import React from "react";
import { Check } from "lucide-react";
import { targetAudience, services } from "../data/features";

export const Features: React.FC = () => {
  return (
    <>
      {/* Target Audience Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Este programa é{" "}
              <span className="text-primary">exatamente para você</span> se:
            </h2>
            <div className="space-y-4">
              {targetAudience.map((text, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 p-4 bg-surface rounded-lg border border-surface hover:border-primary transition-colors"
                >
                  <div className="bg-primary p-1 rounded-full mt-1">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-lg font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-primary rounded-xl opacity-20 blur-xl"></div>
            <img
              src="https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop"
              alt="Treino focado"
              className="relative rounded-xl shadow-2xl border-2 border-surface w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark mb-4">
              Tudo o que você recebe na{" "}
              <span className="text-primary">Consultoria</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Não é apenas uma ficha de treino. É um ecossistema completo para
              garantir sua evolução.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-gray-50 p-8 rounded-2xl hover:shadow-xl transition-shadow duration-300 border border-gray-100 group"
              >
                <div className="w-14 h-14 bg-[#260101] rounded-full flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-dark mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
