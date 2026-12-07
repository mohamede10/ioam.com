"use client";
import SocialLinks from "@/components/SocialLinks";
import Image from "next/image";
import Link from "next/link";
import { 
  Car, 
  Wrench, 
  Microchip, 
  Zap,
  Gauge,
  Globe,
  CheckCircle,
  ArrowRight,
  Users,
  Clock,
  Award,
  Shield,
  Battery,
  Navigation
} from "lucide-react";

export default function ServiceAutomobileDetail() {
  const services = [
    {
      title: "Diagnostic Électronique",
      description: "Analyse complète des systèmes électroniques",
      icon: Microchip,
      features: ["Lecture des défauts", "Analyse des capteurs", "Test des actionneurs", "Rapport détaillé"]
    },
    {
      title: "Programmation Calculateurs",
      description: "Mise à jour et configuration des ECU",
      icon: Wrench,
      features: ["Reprogrammation moteur", "Mise à jour logicielle", "Paramétrage options", "Définition de série"]
    },
    {
      title: "Systèmes Embarqués",
      description: "Installation d'équipements connectés",
      icon: Car,
      features: ["Autoradios connectés", "Caméras de recul", "GPS embarqué", "Mains libres Bluetooth"]
    },
    {
      title: "Batteries & Électrique",
      description: "Solutions pour véhicules électriques et hybrides",
      icon: Battery,
      features: ["Diagnostic batteries", "Test de charge", "Maintenance électrique", "Conseils personnalisés"]
    }
  ];

  const equipements = [
    { name: "Valéo", level: "Expert", color: "bg-blue-100 text-blue-800" },
    { name: "Bosch", level: "Expert", color: "bg-green-100 text-green-800" },
    { name: "Delphi", level: "Avancé", color: "bg-purple-100 text-purple-800" },
    { name: "Alpine", level: "Avancé", color: "bg-red-100 text-red-800" },
    { name: "Pioneer", level: "Expert", color: "bg-cyan-100 text-cyan-800" },
    { name: "Sony", level: "Intermédiaire", color: "bg-orange-100 text-orange-800" }
  ];

  const etapes = [
    { 
      num: "1", 
      title: "Diagnostic", 
      description: "Analyse complète",
      icon: Gauge
    },
    { 
      num: "2", 
      title: "Proposition", 
      description: "Solution adaptée",
      icon: Car
    },
    { 
      num: "3", 
      title: "Intervention", 
      description: "Réparation/Installation",
      icon: Wrench
    },
    { 
      num: "4", 
      title: "Test", 
      description: "Vérification finale",
      icon: Zap
    }
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] flex items-center justify-center text-center">
        <Image
          src="/images/services/automobile/automobile.avif"
          alt="Solutions Automobile"
          fill
          className="object-cover brightness-50"
          priority
        />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-blue-900/20 backdrop-blur-sm inline-block p-3 rounded-full mb-4">
            <Car className="h-12 w-12 text-white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Solutions Automobile
          </h1>
          <p className="text-lg sm:text-xl text-gray-200">
            Services informatiques spécialisés pour l'industrie automobile
          </p>
        </div>
      </section>

      {/* Description principale */}
      <section className="py-10 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-4">
                Électronique et connectivité automobile
              </h2>
              <p className="text-gray-600 mb-4">
                Chez <span className="font-semibold text-blue-900">COTECH SERVICES</span>, nous proposons des 
                services informatiques spécialisés pour les véhicules modernes.
              </p>
              <p className="text-gray-600 mb-6">
                Que vous ayez besoin d'un diagnostic électronique, d'une reprogrammation, 
                ou d'installer des équipements connectés, notre équipe d'experts intervient 
                sur tous types de véhicules.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="/contact" className="px-6 py-3 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition">
                  Prendre rendez-vous
                </Link>
                <Link href="#services" className="px-6 py-3 border border-blue-900 text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition">
                  Découvrir nos services
                </Link>
              </div>
            </div>
            <div className="relative h-[300px] rounded-lg overflow-hidden shadow-xl">
              <Image
                src="/images/services/automobile/automobile.avif"
                alt="Solutions automobile"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services détaillés */}
      <section id="services" className="py-10 bg-gray-50">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
              Nos services automobile
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Des prestations techniques pour véhicules modernes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition group">
                  <div className="bg-blue-100 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-900 transition">
                    <Icon className="h-7 w-7 text-blue-900 group-hover:text-white transition" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-blue-900" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Équipements */}
      <section className="py-10 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-4">
              Équipements installés
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Les meilleures marques pour votre véhicule
            </p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {equipements.map((equip, index) => (
              <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:shadow-md transition">
                <span className="font-semibold text-gray-900">{equip.name}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${equip.color}`}>
                  {equip.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Processus */}
      <section className="py-10 bg-blue-900 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Notre processus d'intervention
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Une méthodologie rigoureuse pour votre véhicule
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {etapes.map((etape, index) => {
              const Icon = etape.icon;
              return (
                <div key={index} className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                  <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    {etape.num}
                  </div>
                  <Icon className="h-8 w-8 mx-auto mb-3" />
                  <h3 className="text-xl font-semibold mb-2">{etape.title}</h3>
                  <p className="text-blue-100 text-sm">{etape.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Avantages */}
      <section className="py-10 bg-white">
        <div className="w-full px-4 sm:px-6 lg:px-10">
          <h2 className="text-3xl font-bold text-center text-blue-900 mb-12">
            Pourquoi choisir COTECH SERVICES ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Microchip className="h-8 w-8 text-blue-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Expertise technique</h3>
              <p className="text-gray-600">Matériel de diagnostic professionnel</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Navigation className="h-8 w-8 text-blue-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Intervention mobile</h3>
              <p className="text-gray-600">Déplacement à domicile possible</p>
            </div>
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-blue-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Rapidité</h3>
              <p className="text-gray-600">Diagnostic et réparation rapides</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="w-full px-4 sm:px-6 lg:px-10 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Problème électronique sur votre véhicule ?
          </h2>
          <p className="text-xl mb-8">
            Contactez-nous pour un diagnostic rapide
          </p>
          <div className="flex flex-wrap gap-4 justify-center mb-8">
            <Link
              href="/contact"
              className="px-8 py-3 bg-white text-blue-900 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Prendre rendez-vous
            </Link>
            <Link
              href="/services"
              className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition"
            >
              Voir tous nos services
            </Link>
          </div>
          <SocialLinks variant="light" showContact={true} />
        </div>
      </section>
    </main>
  );
}