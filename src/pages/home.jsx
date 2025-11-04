import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const jobs = [
    {
      id: 1,
      title: "Développeur Web Junior",
      company: "TechStart ESPRIT",
      professor: "Dr. Mohamed Ben Salah",
      type: "Part-time",
      salary: "15 TND/heure",
      location: "ESPRIT Campus",
      tags: ["React", "Node.js", "MongoDB"]
    },
    {
      id: 2,
      title: "Designer UI/UX",
      company: "DesignHub",
      professor: "Prof. Leila Gharbi",
      type: "Part-time",
      salary: "12 TND/heure",
      location: "Remote",
      tags: ["Figma", "Adobe XD", "Photoshop"]
    },
    {
      id: 3,
      title: "Assistant Marketing Digital",
      company: "MarketPro",
      professor: "Dr. Ahmed Khemiri",
      type: "Part-time",
      salary: "10 TND/heure",
      location: "ESPRIT Campus",
      tags: ["SEO", "Social Media", "Analytics"]
    },
    {
      id: 4,
      title: "Data Analyst Junior",
      company: "DataVision",
      professor: "Prof. Sarra Miled",
      type: "Part-time",
      salary: "18 TND/heure",
      location: "Hybrid",
      tags: ["Python", "Excel", "Power BI"]
    }
  ];

  const stats = [
    { number: "500+", label: "Étudiants" },
    { number: "150+", label: "Opportunités" },
    { number: "50+", label: "Startups" },
    { number: "95%", label: "Satisfaction" }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">PT</span>
              </div>
              <span className={`font-bold text-2xl ${scrolled ? 'text-gray-900' : 'text-gray-900'}`}>
                Part-Time <span className="text-red-600">Connect</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Accueil</a>
              <a href="#jobs" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Opportunités</a>
              <a href="#about" className="text-gray-700 hover:text-red-600 font-medium transition-colors">À propos</a>
              <a href="#contact" className="text-gray-700 hover:text-red-600 font-medium transition-colors">Contact</a>
              <Link 
                to="/login" 
                className="bg-red-600 text-white px-6 py-2.5 rounded-lg hover:bg-red-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Connexion
              </Link>
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden text-gray-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-white to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-block">
                <span className="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-semibold">
                  🎓 Plateforme ESPRIT
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Trouve ton <span className="text-red-600">job étudiant</span> idéal
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Connecte-toi avec les startups de tes professeurs ESPRIT et découvre des opportunités de part-time qui correspondent à tes études.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/login" 
                  className="bg-red-600 text-white px-8 py-4 rounded-lg hover:bg-red-700 transition-all duration-300 font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 text-center"
                >
                  Commencer maintenant
                </Link>
                <a 
                  href="#jobs" 
                  className="bg-white text-gray-900 px-8 py-4 rounded-lg border-2 border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 font-semibold text-lg text-center"
                >
                  Voir les offres
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-red-600 to-black rounded-3xl transform rotate-3"></div>
              <div className="relative bg-white rounded-3xl p-8 shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="space-y-6">
                  <div className="flex items-center space-x-4 bg-gray-50 p-4 rounded-xl">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl">💼</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Jobs flexibles</h3>
                      <p className="text-gray-600 text-sm">Adapté à ton emploi du temps</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 bg-gray-50 p-4 rounded-xl">
                    <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl">🚀</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Startups ESPRIT</h3>
                      <p className="text-gray-600 text-sm">Dirigées par tes professeurs</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 bg-gray-50 p-4 rounded-xl">
                    <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-2xl">📚</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">Expérience pratique</h3>
                      <p className="text-gray-600 text-sm">Applique tes connaissances</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-red-600 to-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                <div className="text-red-100 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs Section */}
      <section id="jobs" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Opportunités <span className="text-red-600">disponibles</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Découvre les dernières offres de part-time dans les startups de tes professeurs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {jobs.map((job) => (
              <div 
                key={job.id} 
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-red-600 font-semibold">{job.company}</p>
                    <p className="text-gray-600 text-sm">👨‍🏫 {job.professor}</p>
                  </div>
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-sm font-semibold">
                    {job.type}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {job.salary}
                  </div>
                  <div className="flex items-center text-gray-700">
                    <svg className="w-5 h-5 mr-2 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.location}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="w-full bg-gradient-to-r from-red-600 to-black text-white py-3 rounded-lg font-semibold hover:from-red-700 hover:to-gray-900 transition-all duration-300 transform hover:scale-105">
                  Postuler maintenant
                </button>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-black text-white px-8 py-4 rounded-lg hover:bg-gray-900 transition-all duration-300 font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              Voir toutes les offres →
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Pourquoi <span className="text-red-600">Part-Time Connect</span> ?
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Part-Time Connect est la plateforme exclusive qui connecte les étudiants ESPRIT avec les startups créées par leurs professeurs. C'est l'opportunité parfaite pour gagner de l'expérience professionnelle tout en poursuivant tes études.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Opportunités vérifiées</h3>
                    <p className="text-gray-600">Toutes les offres proviennent de startups certifiées ESPRIT</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Horaires flexibles</h3>
                    <p className="text-gray-600">Travaille selon ton emploi du temps universitaire</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg mb-1">Réseau professionnel</h3>
                    <p className="text-gray-600">Développe ton réseau avec tes professeurs entrepreneurs</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-6 text-white transform hover:scale-105 transition-transform">
                  <div className="text-4xl mb-2">🎯</div>
                  <h3 className="font-bold text-lg mb-2">Mission claire</h3>
                  <p className="text-red-100 text-sm">Des projets concrets et formateurs</p>
                </div>
                <div className="bg-gradient-to-br from-black to-gray-800 rounded-2xl p-6 text-white transform hover:scale-105 transition-transform mt-8">
                  <div className="text-4xl mb-2">💰</div>
                  <h3 className="font-bold text-lg mb-2">Rémunération</h3>
                  <p className="text-gray-300 text-sm">Salaire compétitif et motivant</p>
                </div>
                <div className="bg-gradient-to-br from-black to-gray-800 rounded-2xl p-6 text-white transform hover:scale-105 transition-transform">
                  <div className="text-4xl mb-2">🌟</div>
                  <h3 className="font-bold text-lg mb-2">Compétences</h3>
                  <p className="text-gray-300 text-sm">Développe ton expertise</p>
                </div>
                <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-6 text-white transform hover:scale-105 transition-transform mt-8">
                  <div className="text-4xl mb-2">🤝</div>
                  <h3 className="font-bold text-lg mb-2">Mentorat</h3>
                  <p className="text-red-100 text-sm">Accompagnement personnalisé</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-red-600 to-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Prêt à démarrer ton aventure ?
          </h2>
          <p className="text-xl text-red-100 mb-8">
            Rejoins des centaines d'étudiants ESPRIT qui ont déjà trouvé leur part-time idéal
          </p>
          <Link 
            to="/login" 
            className="inline-block bg-white text-red-600 px-10 py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 font-bold text-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
          >
            Créer mon compte gratuitement
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">PT</span>
                </div>
                <span className="font-bold text-xl">Part-Time Connect</span>
              </div>
              <p className="text-gray-400 text-sm">
                La plateforme qui connecte les étudiants ESPRIT avec les opportunités professionnelles.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4">Navigation</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-red-600 transition-colors">Accueil</a></li>
                <li><a href="#jobs" className="hover:text-red-600 transition-colors">Opportunités</a></li>
                <li><a href="#about" className="hover:text-red-600 transition-colors">À propos</a></li>
                <li><Link to="/login" className="hover:text-red-600 transition-colors">Connexion</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Contact</h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>📧 contact@ptconnect.tn</li>
                <li>📱 +216 XX XXX XXX</li>
                <li>📍 ESPRIT, Tunis</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4">Suivez-nous</h3>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors">
                  <span>f</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors">
                  <span>in</span>
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-red-600 transition-colors">
                  <span>ig</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; 2025 Part-Time Connect. Tous droits réservés. | Une initiative ESPRIT</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
