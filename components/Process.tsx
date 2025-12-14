import React from "react";
import { ShieldAlert } from "lucide-react";
import { Button } from "./Button";
import { processSteps } from "../data/process";

export const Process: React.FC = () => {
  return (
    <>
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark">
              Começar é <span className="text-primary">Simples</span>
            </h2>
            <p className="text-gray-600 mt-2">
              Sem burocracia. Foco total no seu objetivo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Hidden on mobile) */}
            <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-1 bg-gray-200 -z-10"></div>

            {processSteps.map((step, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center bg-white p-6"
              >
                <div className="w-20 h-20 bg-surface rounded-full flex items-center justify-center mb-6 shadow-xl shadow-primary/20 border-4 border-white">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-dark mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 bg-gray-100 bg-opacity-10 border-y border-secondary/20">
        <div className="container mx-auto px-4 text-center">
          <ShieldAlert className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl md:text-3xl font-bold text-dark mb-4">
            Risco Zero: Treino Adaptado à Sua Rotina
          </h2>
          <p className="text-gray-700 max-w-2xl mx-auto mb-8">
            Não importa se você tem 30 minutos ou 1 hora, se treina em academia
            de rede ou no condomínio. O plano é feito para a{" "}
            <strong>SUA</strong> realidade, garantindo que você não desista.
          </p>
        </div>
      </section>

      {/* Footer / Final CTA */}
      <footer className="bg-dark text-white py-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-linear-gradient-to-r from-primary to-secondary"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-black mb-6">
            Pronto para a sua <br />{" "}
            <span className="text-primary">Melhor Versão?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-10 max-w-xl mx-auto">
            Quanto antes você começar, mais cedo verá os resultados no espelho.
            As vagas para consultoria personalizada são limitadas para manter a
            qualidade.
          </p>

          <div className="flex justify-center mb-12">
            <Button
              text="Quero Começar Hoje • Chamar no WhatsApp"
              className="text-xl px-10 py-5"
            />
          </div>

          <div className="text-sm text-gray-500 border-t border-white/10 pt-8 mt-8">
            <p>
              &copy; {new Date().getFullYear()} Personal Trainer. Todos os
              direitos reservados.
            </p>
            <div className="flex justify-center gap-4 mt-4">
              <span className="hover:text-primary cursor-pointer">
                Personal Trainer Online
              </span>
              <span className="hover:text-primary cursor-pointer">
                Consultoria Fitness
              </span>
              <span className="hover:text-primary cursor-pointer">
                Emagrecimento
              </span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};
