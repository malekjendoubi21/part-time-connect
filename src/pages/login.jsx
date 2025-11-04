import { useState } from 'react';
import { Link } from 'react-router-dom';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    studentId: '',
    userType: 'student'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Logique de connexion/inscription ici
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-red-50 flex items-center justify-center px-4 py-12">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-red-600 rounded-full opacity-10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-black rounded-full opacity-10 blur-3xl"></div>
      </div>

      <div className="max-w-6xl w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-0 bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Left side - Branding */}
          <div className="bg-gradient-to-br from-red-600 via-red-700 to-black p-12 text-white flex flex-col justify-between">
            <div>
              <Link to="/" className="flex items-center space-x-3 mb-8 group">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                  <span className="text-red-600 font-bold text-2xl">PT</span>
                </div>
                <span className="font-bold text-2xl">Part-Time Connect</span>
              </Link>

              <h2 className="text-4xl font-bold mb-6">
                {isLogin ? 'Bienvenue !' : 'Rejoins-nous !'}
              </h2>
              <p className="text-red-100 text-lg mb-8">
                {isLogin 
                  ? 'Connecte-toi pour découvrir les meilleures opportunités de part-time dans les startups ESPRIT.'
                  : 'Crée ton compte et accède à des centaines d\'opportunités de part-time.'}
              </p>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Startups innovantes</h3>
                    <p className="text-red-100 text-sm">Dirigées par tes professeurs</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">⏰</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Horaires flexibles</h3>
                    <p className="text-red-100 text-sm">Adapté à ton emploi du temps</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <span className="text-2xl">💰</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Rémunération attractive</h3>
                    <p className="text-red-100 text-sm">Salaire compétitif</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <div className="bg-white bg-opacity-20 rounded-xl p-6 backdrop-blur-sm">
                <div className="flex items-center space-x-4 mb-4">
                  <img 
                    src="https://via.placeholder.com/48" 
                    alt="Student" 
                    className="w-12 h-12 rounded-full border-2 border-white"
                  />
                  <div>
                    <p className="font-semibold">Sarah M.</p>
                    <p className="text-red-100 text-sm">Étudiante en Informatique</p>
                  </div>
                </div>
                <p className="text-red-50 italic">
                  "J'ai trouvé un super part-time grâce à cette plateforme. L'expérience est incroyable !"
                </p>
              </div>
            </div>
          </div>

          {/* Right side - Form */}
          <div className="p-12">
            <div className="mb-8">
              <div className="flex space-x-2 bg-gray-100 rounded-lg p-1 mb-8">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    isLogin 
                      ? 'bg-white text-gray-900 shadow-md' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Connexion
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    !isLogin 
                      ? 'bg-white text-gray-900 shadow-md' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Inscription
                </button>
              </div>

              <h3 className="text-3xl font-bold text-gray-900 mb-2">
                {isLogin ? 'Connecte-toi' : 'Crée ton compte'}
              </h3>
              <p className="text-gray-600">
                {isLogin 
                  ? 'Entre tes identifiants pour accéder à ton compte' 
                  : 'Remplis le formulaire pour commencer'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {!isLogin && (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom complet
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
                      placeholder="Prénom Nom"
                      required={!isLogin}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Numéro étudiant ESPRIT
                    </label>
                    <input
                      type="text"
                      name="studentId"
                      value={formData.studentId}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
                      placeholder="Ex: 123456"
                      required={!isLogin}
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email ESPRIT
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
                  placeholder="prenom.nom@esprit.tn"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Mot de passe
                </label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:outline-none transition-colors"
                  placeholder="••••••••"
                  required
                />
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Je suis :
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.userType === 'student' 
                        ? 'border-red-600 bg-red-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="userType"
                        value="student"
                        checked={formData.userType === 'student'}
                        onChange={handleChange}
                        className="text-red-600 focus:ring-red-600"
                      />
                      <div>
                        <div className="text-2xl mb-1">🎓</div>
                        <div className="font-semibold text-gray-900">Étudiant</div>
                      </div>
                    </label>
                    <label className={`flex items-center space-x-3 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                      formData.userType === 'professor' 
                        ? 'border-red-600 bg-red-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input
                        type="radio"
                        name="userType"
                        value="professor"
                        checked={formData.userType === 'professor'}
                        onChange={handleChange}
                        className="text-red-600 focus:ring-red-600"
                      />
                      <div>
                        <div className="text-2xl mb-1">👨‍🏫</div>
                        <div className="font-semibold text-gray-900">Professeur</div>
                      </div>
                    </label>
                  </div>
                </div>
              )}

              {isLogin && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2">
                    <input 
                      type="checkbox" 
                      className="rounded text-red-600 focus:ring-red-600"
                    />
                    <span className="text-sm text-gray-600">Se souvenir de moi</span>
                  </label>
                  <a href="#" className="text-sm text-red-600 hover:text-red-700 font-semibold">
                    Mot de passe oublié ?
                  </a>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 to-black text-white py-4 rounded-lg font-bold text-lg hover:from-red-700 hover:to-gray-900 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
              >
                {isLogin ? 'Se connecter' : 'Créer mon compte'}
              </button>

              {!isLogin && (
                <p className="text-xs text-gray-600 text-center">
                  En créant un compte, tu acceptes nos{' '}
                  <a href="#" className="text-red-600 hover:underline">conditions d'utilisation</a>
                  {' '}et notre{' '}
                  <a href="#" className="text-red-600 hover:underline">politique de confidentialité</a>
                </p>
              )}
            </form>

            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">Ou continue avec</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-all hover:bg-gray-50">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  <span className="font-semibold text-gray-700">Google</span>
                </button>
                <button className="flex items-center justify-center px-4 py-3 border-2 border-gray-200 rounded-lg hover:border-gray-300 transition-all hover:bg-gray-50">
                  <svg className="w-5 h-5 mr-2" fill="#1877F2" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="font-semibold text-gray-700">Facebook</span>
                </button>
              </div>
            </div>

            <div className="mt-8 text-center">
              <Link 
                to="/" 
                className="text-gray-600 hover:text-red-600 font-semibold transition-colors"
              >
                ← Retour à l'accueil
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
