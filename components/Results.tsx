import React from "react";
import { ArrowRight } from "lucide-react";
import { resultsData } from "../data/results";

export const Results: React.FC = () => {
  return (
    <section className="py-20 bg-[#260101] text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Resultados <span className="text-primary">Reais</span> e Mensuráveis
          </h2>
          <p className="text-gray-400">
            Pessoas comuns que decidiram mudar de vida.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {resultsData.map((item, idx) => (
            <div
              key={idx}
              className="bg-dark rounded-2xl overflow-hidden shadow-2xl group"
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-all duration-500 z-10 flex items-center justify-center"></div>
                <img
                  src={item.imgBefore}
                  alt="Resultado Aluno"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 right-4 z-20 bg-surface text-xs font-bold px-2 py-1 rounded text-white border border-primary">
                  {item.label}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-bold text-lg">{item.name}</h3>
                  <div className="flex text-primary">
                    <ArrowRight className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-gray-300 text-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-6 italic">
            Esses são apenas alguns dos centenas de casos de sucesso.
          </p>
        </div>
      </div>
    </section>
  );
};
