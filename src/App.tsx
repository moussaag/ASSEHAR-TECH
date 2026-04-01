/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Monitor, 
  BookOpen, 
  TrendingUp, 
  ShoppingBag, 
  Mail, 
  Phone, 
  ChevronRight,
  Printer,
  Globe,
  Users
} from "lucide-react";

const services = [
  {
    title: "Formation",
    description: "Formation intensive en Microsoft Word, Excel et outils bureautiques essentiels pour le milieu professionnel.",
    icon: <BookOpen className="w-8 h-8 text-blue-600" />,
    color: "bg-blue-50"
  },
  {
    title: "Cybercafé",
    description: "Accès internet haut débit, impression laser, numérisation haute résolution et services de photocopie.",
    icon: <Monitor className="w-8 h-8 text-indigo-600" />,
    color: "bg-indigo-50"
  },
  {
    title: "Marketing Digital",
    description: "Stratégie de contenu, gestion de réseaux sociaux et campagnes publicitaires pour booster votre visibilité.",
    icon: <TrendingUp className="w-8 h-8 text-emerald-600" />,
    color: "bg-emerald-50"
  },
  {
    title: "Vente de Produits",
    description: "Large gamme de fournitures de bureau, encres d'imprimantes et équipements informatiques de qualité.",
    icon: <ShoppingBag className="w-8 h-8 text-amber-600" />,
    color: "bg-amber-50"
  }
];

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <Monitor className="text-white w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">ASSEHAR-TECH</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#about" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">À propos</a>
              <a href="#services" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Services</a>
              <a href="#contact" className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors">Contact</a>
            </div>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors shadow-sm">
              S'inscrire
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white py-20 sm:py-32">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/tech/1920/1080')] bg-cover bg-center opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl"
            >
              Votre partenaire en <span className="text-blue-600">informatique</span> et services numériques
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-lg leading-8 text-slate-600 max-w-2xl mx-auto"
            >
              AsseharTech vous accompagne dans votre transformation digitale avec des solutions modernes, des formations certifiantes et un support technique de proximité.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-10 flex items-center justify-center gap-x-6"
            >
              <a href="#services" className="rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-all">
                Découvrir nos services
              </a>
              <a href="#about" className="text-sm font-semibold leading-6 text-slate-900 flex items-center gap-1 group">
                En savoir plus <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-50 py-12 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <div className="text-sm text-slate-500 font-medium">Étudiants formés</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">24/7</div>
              <div className="text-sm text-slate-500 font-medium">Support technique</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">98%</div>
              <div className="text-sm text-slate-500 font-medium">Satisfaction client</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">10+</div>
              <div className="text-sm text-slate-500 font-medium">Années d'expérience</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:flex lg:items-center lg:gap-16">
            <div className="lg:w-1/2">
              <h2 className="text-base font-semibold leading-7 text-blue-600 uppercase tracking-wide">À propos de nous</h2>
              <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Un cybercafé moderne au service de votre réussite
              </p>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                AsseharTech est bien plus qu'un simple cybercafé. Nous sommes un centre de ressources numériques dédié à l'accompagnement des étudiants, des professionnels et des chercheurs d'emploi.
              </p>
              <div className="mt-10 space-y-4">
                {[
                  { icon: <Users className="w-5 h-5" />, text: "Accompagnement personnalisé pour chaque projet" },
                  { icon: <Globe className="w-5 h-5" />, text: "Connexion internet stable et ultra-rapide" },
                  { icon: <Printer className="w-5 h-5" />, text: "Matériel d'impression et de scan professionnel" }
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700">
                    <div className="text-blue-600">{item.icon}</div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-16 lg:mt-0 lg:w-1/2">
              <div className="relative">
                <img 
                  src="https://picsum.photos/seed/office/800/600" 
                  alt="AsseharTech Office" 
                  className="rounded-2xl shadow-2xl object-cover w-full h-[400px]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute -bottom-6 -left-6 bg-blue-600 text-white p-8 rounded-2xl hidden sm:block shadow-xl">
                  <p className="text-4xl font-bold">100%</p>
                  <p className="text-sm font-medium opacity-80">Engagement Qualité</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-base font-semibold leading-7 text-blue-600 uppercase tracking-wide">Nos Services</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Des solutions adaptées à vos besoins numériques
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col h-full"
              >
                <div className={`${service.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed flex-grow">
                  {service.description}
                </p>
                <button className="mt-6 text-sm font-semibold text-blue-600 flex items-center gap-1 hover:gap-2 transition-all">
                  En savoir plus <ChevronRight className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-blue-600 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="p-12 lg:p-16 text-white">
                <h2 className="text-3xl font-bold mb-6">Contactez-nous</h2>
                <p className="text-blue-100 mb-10 text-lg">
                  Une question ? Un projet ? Notre équipe est à votre écoute pour vous conseiller et vous accompagner.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-white/10 p-3 rounded-full">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-blue-100">WhatsApp</p>
                      <p className="text-xl font-semibold">95348825</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-white/10 p-3 rounded-full">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-blue-100">Email</p>
                      <p className="text-xl font-semibold">assehartech@gmail.com</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 p-12 lg:p-16">
                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Nom complet</label>
                    <input type="text" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all" placeholder="Votre nom" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                    <input type="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all" placeholder="votre@email.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                    <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all resize-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                  </div>
                  <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20">
                    Envoyer le message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-blue-600 p-1.5 rounded-lg">
                  <Monitor className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight">ASSEHAR-TECH</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                Votre partenaire de confiance pour tous vos besoins informatiques et numériques. Excellence, rapidité et innovation.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Liens Rapides</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#about" className="hover:text-white transition-colors">À propos</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">Nos Services</a></li>
                <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-6">Newsletter</h4>
              <p className="text-slate-400 text-sm mb-4">Restez informé de nos dernières formations et offres.</p>
              <div className="flex gap-2">
                <input type="email" className="bg-slate-800 border-none rounded-lg px-4 py-2 text-sm flex-grow outline-none focus:ring-2 focus:ring-blue-600" placeholder="Votre email" />
                <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 transition-colors">OK</button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            <p>&copy; {new Date().getFullYear()} AsseharTech - Tous droits réservés. Design moderne pour un service d'excellence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
