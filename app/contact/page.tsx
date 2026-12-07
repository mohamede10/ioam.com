"use client";
import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Globe, MessageSquare, Send, CheckCircle, Facebook, Linkedin, Twitter, Instagram, Youtube } from "lucide-react";
import Image from "next/image";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulation d'envoi (à remplacer par votre backend)
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
      
      // Réinitialiser le message de succès après 5 secondes
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="relative w-full h-[50vh] flex items-center ">
        <Image
          src="/images/contactez-nous.png"
          alt="Contact COTECH SERVICES"
          fill
          priority
          className="object-cover brightness-50"
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white drop-shadow-lg mb-4">
            Contactez-nous
          </h1>
          <p className="text-lg sm:text-xl text-gray-200">
            Nous sommes à votre écoute pour tous vos projets technologiques
          </p>
        </div>
      </section>

      {/* Contenu principal */}
      <section className="w-full px-4 sm:px-6 lg:px-10 py-10">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Infos de contact */}
          <div className="space-y-6">
            <div className="bg-blue-50 p-6 rounded-xl">
              <h2 className="text-2xl font-semibold text-blue-900 mb-6 flex items-center gap-2">
                <MessageSquare className="h-6 w-6" />
                Nos coordonnées
              </h2>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                  <MapPin className="text-blue-900 w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Adresse</p>
                    <p className="text-sm">Conakry, République de Guinée</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                  <Phone className="text-blue-900 w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Téléphone</p>
                    <a href="tel:+224627421722" className="text-sm hover:text-blue-900 transition">
                      +224 628 811 827
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                  <MessageSquare className="text-blue-900 w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">WhatsApp</p>
                    <a href="https://wa.me/224610093485" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-blue-900 transition">
                      +224 610 093 485
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                  <Mail className="text-blue-900 w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Email</p>
                    <a href="mailto:contact@cotechservices.com" className="text-sm hover:text-blue-900 transition">
                      contact@cotechservices.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                  <Globe className="text-blue-900 w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Site web</p>
                    <a href="https://cotechservices.com" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-blue-900 transition">
                      www.cotechservices.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                  <Clock className="text-blue-900 w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Horaires</p>
                    <p className="text-sm">Lun-Ven: 8h00-18h00 | Samedi: 9h00-13h00</p>
                  </div>
                </div>
                {/* Facebook */}
                <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                  <Facebook className="text-blue-900 w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Facebook</p>
                    <a href="https://facebook.com/cotechservices" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-blue-900 transition">
                      @cotechservices
                    </a>
                  </div>
                </div>
                {/* LinkedIn */}
                <div className="flex items-center gap-3 text-gray-700 p-3 bg-white rounded-lg">
                  <Linkedin className="text-blue-900 w-5 h-5 flex-shrink-0" />
                  <div>
                    <p className="font-medium">LinkedIn</p>
                    <a href="https://linkedin.com/company/cotechservices" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-blue-900 transition">
                      COTECH SERVICES
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Formulaire de contact */}
          <form onSubmit={handleSubmit} className="bg-white shadow-xl rounded-2xl p-8 border space-y-6">
            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold text-blue-900">Envoyez-nous un message</h3>
              <p className="text-gray-500 text-sm mt-1">Nous vous répondrons dans les plus brefs délais</p>
            </div>
            {isSubmitted && (
              <div className="bg-green-50 border border-green-400 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span>Message envoyé avec succès ! Nous vous contacterons rapidement.</span>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nom complet *
              </label>
              <input
                type="text"
                placeholder="Votre nom et prénom"
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email *
              </label>
              <input
                type="email"
                placeholder="votre@email.com"
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Téléphone
              </label>
              <input
                type="tel"
                placeholder="+224 XX XXX XXX"
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sujet *
              </label>
              <select
                className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                required>
                <option value="">Sélectionnez un sujet</option>
                <option value="devis">Demande de devis</option>
                <option value="service">Informations sur un service</option>
                <option value="maintenance">Maintenance / Support</option>
                <option value="formation">Formation</option>
                <option value="partenariat">Partenariat</option>
                <option value="autre">Autre</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Message *
              </label>
              <textarea
                placeholder="Décrivez votre projet ou votre demande..."
                className="w-full border border-gray-300 px-4 py-3 rounded-lg h-32 focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-gradient-to-r from-blue-700 to-blue-800 text-white font-semibold rounded-lg shadow-md hover:from-blue-800 hover:to-blue-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  Envoi en cours...
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Envoyer le message
                </>
              )}
            </button>

          </form>
        </div>
      </section>
    </main>
  );
}
