import React from "react";
import { CheckCircle, ShieldCheck, Trophy, Clock } from "lucide-react";
import { Button } from "./Button";

export const Hero: React.FC = () => {
  return (
    <section className="relative bg-dark text-white min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0 opacity-10">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Academia Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-linear-gradient-to-r from-dark via-dark/90 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center py-20">
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-surface px-4 py-2 rounded-full text-primary font-bold text-sm tracking-wide border border-primary/30">
            <Trophy className="w-4 h-4" />
            MÉTODO COMPROVADO
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
            Transforme Seu Corpo em{" "}
            <span className="text-primary">12 Semanas</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-400 font-light max-w-lg">
            Planos individuais, avaliação completa e suporte direto pelo
            WhatsApp para garantir que você não desista.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button text="Começar Agora • Falar pelo WhatsApp" />
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 border-t border-white/10 text-sm font-medium text-gray-400">
            <div className="flex items-center gap-2">
              <CheckCircle className="text-primary w-5 h-5" />
              <span>Acompanhamento diário</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-primary w-5 h-5" />
              <span>Treinos sob medida</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="text-primary w-5 h-5" />
              <span>Resultados reais</span>
            </div>
          </div>
        </div>

        {/* Hero Image / Personal Brand */}
        <div className="hidden md:block relative h-full min-h-[500px]">
          {/* Placeholder for Personal Trainer Photo */}
          <div className="absolute inset-0 flex items-center justify-center">
            <img
              src="https://plus.unsplash.com/premium_photo-1664910617145-dddf764a319a?q=80&w=870&auto=format&fit=crop"
              alt="Personal Trainer"
              className="rounded-2xl shadow-2xl shadow-primary/20 border-4 border-surface object-cover h-[500px] w-[400px]"
            />

            {/* Floating Result Card */}
            <div className="absolute bottom-10 -left-10 bg-white p-4 rounded-xl shadow-xl flex items-center gap-4 animate-bounce-slow">
              <div className="bg-primary text-white p-3 rounded-full">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <p className="text-dark font-bold text-lg">+500 Alunos</p>
                <p className="text-gray-500 text-sm">Transformados</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
