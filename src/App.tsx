import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  Wrench, 
  Mountain, 
  Truck, 
  Hammer, 
  Settings, 
  Shield,
  Star,
  Quote,
  Calendar,
  Users,
  Award,
  ArrowRight,
  CheckCircle,
  Facebook,
  Instagram,
  Youtube
} from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: <Mountain className="w-12 h-12 text-amber-500" />,
      title: "Wykopy fundamentowe",
      description: "Precyzyjne wykopy pod fundamenty domów i obiektów przemysłowych"
    },
    {
      icon: <Settings className="w-12 h-12 text-amber-500" />,
      title: "Niwelacja terenu",
      description: "Wyrównywanie i przygotowanie gruntu pod inwestycje"
    },
    {
      icon: <Truck className="w-12 h-12 text-amber-500" />,
      title: "Transport i załadunek",
      description: "Przewóz materiałów sypkich i gruzu budowlanego"
    },
    {
      icon: <Hammer className="w-12 h-12 text-amber-500" />,
      title: "Roboty rozbiórkowe",
      description: "Bezpieczna rozbiórka obiektów z wywozem gruzu"
    },
    {
      icon: <Wrench className="w-12 h-12 text-amber-500" />,
      title: "Korytowanie dróg",
      description: "Przygotowanie podłoża pod drogi i chodniki"
    },
    {
      icon: <Shield className="w-12 h-12 text-amber-500" />,
      title: "Usługi specjalistyczne",
      description: "Prace w trudnym terenie i nietypowe zlecenia"
    }
  ];

  const testimonials = [
    {
      name: "Jan Kowalski",
      company: "Firma Budowlana KOWAL",
      text: "Profesjonalne podejście i terminowość. Polecam każdemu, kto szuka rzetelnej firmy z doświadczeniem.",
      rating: 5,
      project: "Wykopy fundamentowe - Stargard"
    },
    {
      name: "Anna Nowak",
      company: "Inwest-Pom",
      text: "Szybka realizacja, konkurencyjne ceny. Współpraca przebiegała bez żadnych problemów.",
      rating: 5,
      project: "Niwelacja terenu - Dolice"
    },
    {
      name: "Piotr Wiśniewski",
      company: "Prywatny inwestor",
      text: "Dokładność i kultura pracy na najwyższym poziomie. Z pewnością skorzystam ponownie z usług.",
      rating: 5,
      project: "Przyłącza - Chociwel"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-2xl font-bold text-gray-900">
                <span className="text-amber-500">KOPARKA</span>PRO
              </div>
              <div className="hidden sm:block ml-4 text-sm text-gray-600">
                Stargard & okolice
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#uslugi" className="text-gray-700 hover:text-amber-500 transition-colors">Usługi</a>
              <a href="#realizacje" className="text-gray-700 hover:text-amber-500 transition-colors">Realizacje</a>
              <a href="#o-nas" className="text-gray-700 hover:text-amber-500 transition-colors">O nas</a>
              <a href="#kontakt" className="text-gray-700 hover:text-amber-500 transition-colors">Kontakt</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <a href="tel:+48123456789" className="flex items-center text-gray-700 hover:text-amber-500 transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                <span className="font-semibold">123 456 789</span>
              </a>
              <button className="bg-amber-500 text-white px-6 py-2 rounded-full hover:bg-amber-600 transition-colors font-semibold">
                Bezpłatna wycena
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="px-4 py-2 space-y-4">
              <a href="#uslugi" className="block text-gray-700 hover:text-amber-500">Usługi</a>
              <a href="#realizacje" className="block text-gray-700 hover:text-amber-500">Realizacje</a>
              <a href="#o-nas" className="block text-gray-700 hover:text-amber-500">O nas</a>
              <a href="#kontakt" className="block text-gray-700 hover:text-amber-500">Kontakt</a>
              <div className="pt-4 border-t">
                <a href="tel:+48123456789" className="flex items-center text-gray-700 mb-4">
                  <Phone className="w-4 h-4 mr-2" />
                  123 456 789
                </a>
                <button className="w-full bg-amber-500 text-white px-6 py-2 rounded-full hover:bg-amber-600 transition-colors">
                  Bezpłatna wycena
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-emerald-500/10"></div>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* 3D Excavator Scene */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative transform-gpu perspective-1000">
            {/* Construction Site Base */}
            <div className="relative w-96 h-64 md:w-[600px] md:h-96">
              {/* Ground/Terrain */}
              <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-amber-600 via-amber-500 to-amber-400 transform skew-y-1 shadow-2xl rounded-xl"></div>
              
              {/* Excavator Body */}
              <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
                {/* Tracks */}
                <div className="w-32 h-12 bg-gray-800 rounded-xl shadow-xl mb-2 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-gray-700 to-gray-900"></div>
                  <div className="absolute top-1 left-2 right-2 bottom-1 bg-gray-600 rounded-lg flex items-center justify-around">
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                  </div>
                </div>
                
                {/* Main Body */}
                <div className="w-24 h-16 bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 rounded-lg shadow-2xl relative mx-auto">
                  <div className="absolute top-1 left-1 right-1 bottom-1 bg-gradient-to-br from-amber-300 to-amber-500 rounded-lg"></div>
                  {/* Cab */}
                  <div className="absolute -top-6 left-2 w-12 h-8 bg-gradient-to-br from-gray-200 via-gray-300 to-gray-400 rounded-t-lg shadow-lg">
                    <div className="absolute top-1 left-1 right-1 bottom-1 bg-gradient-to-br from-blue-200 to-blue-300 rounded-t-lg opacity-80"></div>
                  </div>
                </div>

                {/* Arm Assembly */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 origin-bottom">
                  {/* Upper Arm */}
                  <div className="w-20 h-4 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full shadow-lg transform rotate-12 origin-left animate-bounce">
                    {/* Hydraulics */}
                    <div className="absolute top-1/2 left-2 w-12 h-1 bg-gray-600 rounded-full transform -translate-y-1/2"></div>
                    
                    {/* Lower Arm */}
                    <div className="absolute right-0 top-1/2 w-16 h-3 bg-gradient-to-r from-amber-600 to-amber-700 rounded-full shadow-lg transform -translate-y-1/2 rotate-45 origin-left">
                      {/* Bucket */}
                      <div className="absolute right-0 top-1/2 w-8 h-6 bg-gradient-to-br from-gray-600 to-gray-800 transform -translate-y-1/2 rotate-15 origin-left rounded-r-lg shadow-xl">
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-gray-500 to-gray-700 rounded-full"></div>
                        {/* Teeth */}
                        <div className="absolute bottom-0 left-1 w-1 h-2 bg-gray-400 transform skew-x-12"></div>
                        <div className="absolute bottom-0 left-3 w-1 h-2 bg-gray-400 transform skew-x-12"></div>
                        <div className="absolute bottom-0 left-5 w-1 h-2 bg-gray-400 transform skew-x-12"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Dust Particles */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-amber-200 rounded-full animate-ping opacity-60"></div>
                <div className="absolute top-1/2 right-1/3 w-1 h-1 bg-amber-300 rounded-full animate-pulse opacity-80 delay-300"></div>
                <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-amber-100 rounded-full animate-bounce opacity-40 delay-700"></div>
              </div>

              {/* Construction Materials */}
              <div className="absolute bottom-8 right-8 flex space-x-2">
                <div className="w-6 h-6 bg-gray-600 shadow-lg transform rotate-12"></div>
                <div className="w-4 h-4 bg-gray-500 shadow-lg transform -rotate-12"></div>
                <div className="w-5 h-5 bg-gray-700 shadow-lg"></div>
              </div>

              {/* Vegetation */}
              <div className="absolute bottom-4 left-4 flex space-x-1">
                <div className="w-1 h-6 bg-green-600 rounded-t-full shadow-sm"></div>
                <div className="w-1 h-4 bg-green-500 rounded-t-full shadow-sm"></div>
                <div className="w-1 h-8 bg-green-700 rounded-t-full shadow-sm"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
              <span className="text-amber-400">RZETELNE</span> USŁUGI
              <br />
              <span className="text-emerald-400">KOPARKOWE</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Kompleksowe prace ziemne w Stargardzie i województwie zachodniopomorskim. 
              Doświadczenie, nowoczesny sprzęt, terminowość.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-amber-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-600 transition-all duration-300 transform hover:scale-105 shadow-xl">
                <Phone className="inline-block w-5 h-5 mr-2" />
                Zadzwoń teraz: 123 456 789
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105">
                Bezpłatna wycena
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="uslugi" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nasze <span className="text-amber-500">Specjalności</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Świadczymy kompleksowe usługi ziemne z wykorzystaniem nowoczesnego sprzętu 
              i wieloletnim doświadczeniem w branży budowlanej
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group"
              >
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-50 rounded-full mb-4 group-hover:bg-amber-100 transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
                <div className="text-center">
                  <button className="text-amber-500 font-semibold hover:text-amber-600 inline-flex items-center group-hover:translate-x-2 transition-transform">
                    Dowiedz się więcej
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="o-nas" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                <span className="text-emerald-500">Dlaczego</span> wybierają nas?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Od ponad 15 lat realizujemy projekty w województwie zachodniopomorskim. 
                Nasze doświadczenie, nowoczesny sprzęt i indywidualne podejście do każdego 
                klienta sprawiają, że jesteśmy pierwszym wyborem dla inwestorów w regionie.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-amber-500 mb-2">500+</div>
                  <div className="text-gray-600">Ukończonych projektów</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-500 mb-2">15+</div>
                  <div className="text-gray-600">Lat doświadczenia</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-500 mb-2">100%</div>
                  <div className="text-gray-600">Zadowolonych klientów</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-500 mb-2">24h</div>
                  <div className="text-gray-600">Odpowiedź na zapytanie</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Nowoczesny park maszynowy</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Ubezpieczenie OC i AC</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Konkurencyjne ceny</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">Terminowość realizacji</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-amber-400 to-emerald-500 rounded-2xl p-8 text-white">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <Users className="w-12 h-12 mx-auto mb-4 text-white" />
                    <div className="text-2xl font-bold">Zespół</div>
                    <div className="text-sm opacity-90">Wykwalifikowani operatorzy</div>
                  </div>
                  <div className="text-center">
                    <Award className="w-12 h-12 mx-auto mb-4 text-white" />
                    <div className="text-2xl font-bold">Jakość</div>
                    <div className="text-sm opacity-90">Certyfikowane usługi</div>
                  </div>
                  <div className="text-center">
                    <Calendar className="w-12 h-12 mx-auto mb-4 text-white" />
                    <div className="text-2xl font-bold">Czas</div>
                    <div className="text-sm opacity-90">Terminowe realizacje</div>
                  </div>
                  <div className="text-center">
                    <Shield className="w-12 h-12 mx-auto mb-4 text-white" />
                    <div className="text-2xl font-bold">Bezpieczeństwo</div>
                    <div className="text-sm opacity-90">Pełne ubezpieczenie</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="realizacje" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Opinie <span className="text-emerald-500">Klientów</span>
            </h2>
            <p className="text-xl text-gray-600">
              Zadowoleni klienci to nasza najlepsza rekomendacja
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-amber-400 mb-4" />
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-500">{testimonial.company}</div>
                  <div className="text-xs text-amber-600 mt-1">{testimonial.project}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="kontakt" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Skontaktuj się <span className="text-amber-500">z nami</span>
            </h2>
            <p className="text-xl text-gray-600">
              Jesteśmy gotowi na realizację Twojego projektu
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Zapytanie o wycenę</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Imię i nazwisko
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="Jan Kowalski"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                      placeholder="123 456 789"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="jan@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rodzaj usługi
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent">
                    <option>Wybierz usługę</option>
                    <option>Wykopy fundamentowe</option>
                    <option>Niwelacja terenu</option>
                    <option>Transport i załadunek</option>
                    <option>Roboty rozbiórkowe</option>
                    <option>Korytowanie dróg</option>
                    <option>Inne</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Opis projektu
                  </label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Opisz swój projekt..."
                  ></textarea>
                </div>
                <button className="w-full bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition-colors font-semibold">
                  Wyślij zapytanie
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Dane kontaktowe</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Phone className="w-6 h-6 text-amber-500 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900">Telefon</div>
                      <div className="text-gray-600">+48 123 456 789</div>
                      <div className="text-sm text-gray-500">Pon-Pt: 7:00-18:00, Sob: 8:00-14:00</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="w-6 h-6 text-amber-500 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900">Email</div>
                      <div className="text-gray-600">biuro@koparkapro.pl</div>
                      <div className="text-sm text-gray-500">Odpowiadamy w ciągu 24h</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="w-6 h-6 text-amber-500 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900">Lokalizacja</div>
                      <div className="text-gray-600">Stargard, woj. zachodniopomorskie</div>
                      <div className="text-sm text-gray-500">Działamy w promieniu 50 km</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-200 h-64 rounded-xl flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <MapPin className="w-12 h-12 mx-auto mb-2 text-amber-500" />
                  <div className="font-medium">Mapa lokalizacji</div>
                  <div className="text-sm">Stargard i okolice</div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Śledź nas</h4>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors">
                    <Youtube className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">
                <span className="text-amber-500">KOPARKA</span>PRO
              </div>
              <p className="text-gray-400 mb-6">
                Profesjonalne usługi koparkowe w województwie zachodniopomorskim. 
                Doświadczenie, jakość, terminowość.
              </p>
              <div className="flex space-x-4">
                <Facebook className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Instagram className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
                <Youtube className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer transition-colors" />
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Usługi</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Wykopy fundamentowe</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Niwelacja terenu</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Transport materiałów</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Roboty rozbiórkowe</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Korytowanie dróg</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Obszar działania</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Stargard</li>
                <li>Szczecin</li>
                <li>Goleniów</li>
                <li>Gryfino</li>
                <li>Chociwel</li>
                <li>I okolice (50 km)</li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Kontakt</h4>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-3 flex-shrink-0" />
                  <span>+48 123 456 789</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-3 flex-shrink-0" />
                  <span>biuro@koparkapro.pl</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-4 h-4 mr-3 flex-shrink-0 mt-1" />
                  <span>Stargard<br />woj. zachodniopomorskie</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2024 KOPARKAPRO. Wszystkie prawa zastrzeżone.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;