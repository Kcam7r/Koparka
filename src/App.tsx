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
import excavatorImage from './assets/images/excavator-no-bg.png'; // Importuj obraz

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
    <div className="min-h-screen bg-white text-gray-900">
      {/* Header */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg border-b border-gray-100' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <div className="text-3xl font-extrabold text-gray-900"> {/* Zwiększono rozmiar i wagę czcionki */}
                <span className="text-amber-500">KOPARKA</span>PRO
              </div>
              <div className="hidden sm:block ml-4 text-sm text-gray-600">
                Stargard & okolice
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#uslugi" className="text-gray-700 font-medium hover:text-amber-500 transition-colors">Usługi</a>
              <a href="#realizacje" className="text-gray-700 font-medium hover:text-amber-500 transition-colors">Realizacje</a>
              <a href="#o-nas" className="text-gray-700 font-medium hover:text-amber-500 transition-colors">O nas</a>
              <a href="#kontakt" className="text-gray-700 font-medium hover:text-amber-500 transition-colors">Kontakt</a>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <a href="tel:+48123456789" className="flex items-center text-gray-700 hover:text-amber-500 transition-colors">
                <Phone className="w-4 h-4 mr-2" />
                <span className="font-semibold">123 456 789</span>
              </a>
              <button className="bg-amber-500 text-white px-6 py-2 rounded-full hover:bg-amber-600 transition-all duration-300 font-semibold shadow-md hover:shadow-lg"> {/* Dodano shadow */}
                Bezpłatna wycena
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-gray-700 hover:text-amber-500 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />} {/* Zwiększono rozmiar ikon */}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg transition-all duration-300 ease-in-out"> {/* Dodano transition */}
            <div className="px-4 py-4 space-y-4 border-t border-gray-100"> {/* Zwiększono padding */}
              <a href="#uslugi" className="block text-gray-700 font-medium hover:text-amber-500 py-2">Usługi</a>
              <a href="#realizacje" className="block text-gray-700 font-medium hover:text-amber-500 py-2">Realizacje</a>
              <a href="#o-nas" className="block text-gray-700 font-medium hover:text-amber-500 py-2">O nas</a>
              <a href="#kontakt" className="block text-gray-700 font-medium hover:text-amber-500 py-2">Kontakt</a>
              <div className="pt-4 border-t border-gray-200">
                <a href="tel:+48123456789" className="flex items-center text-gray-700 mb-4 font-medium">
                  <Phone className="w-5 h-5 mr-3" /> {/* Zwiększono rozmiar ikon */}
                  123 456 789
                </a>
                <button className="w-full bg-amber-500 text-white px-6 py-3 rounded-full hover:bg-amber-600 transition-colors font-semibold shadow-md hover:shadow-lg">
                  Bezpłatna wycena
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 flex items-end pb-20 md:pb-32"> {/* Zmieniono na flex items-end i dodano responsywny padding */}
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-emerald-500/10"></div>
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        {/* Hero Content (text and buttons) */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center w-full"> {/* Usunięto absolute bottom-24, teraz flex items-end kontroluje pozycję */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-fade-in leading-tight"> {/* Zwiększono rozmiar czcionki i line-height */}
            <span className="text-amber-400">RZETELNE</span> USŁUGI
            <br />
            <span className="text-emerald-400">KOPARKOWE</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"> {/* Zwiększono mb i line-height */}
            Kompleksowe prace ziemne w Stargardzie i województwie zachodniopomorskim. 
            Doświadczenie, nowoczesny sprzęt, terminowość.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-amber-500 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-amber-600 transition-all duration-300 transform hover:scale-105 shadow-xl">
              <Phone className="inline-block w-5 h-5 mr-2" />
              Zadzwoń teraz: 123 456 789
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 transform hover:scale-105 shadow-xl"> {/* Dodano shadow */}
              Bezpłatna wycena
            </button>
          </div>
        </div>

        {/* Excavator Image */}
        <img
          src={excavatorImage}
          alt="Koparka"
          className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-3xl md:max-w-4xl lg:max-w-5xl xl:max-w-6xl h-auto object-contain z-0"
        />

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10"> {/* Zwiększono z-index */}
          <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="uslugi" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"> {/* Zwiększono rozmiar czcionki */}
              Nasze <span className="text-amber-500">Specjalności</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Świadczymy kompleksowe usługi ziemne z wykorzystaniem nowoczesnego sprzętu 
              i wieloletnim doświadczeniem w branży budowlanej
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group border border-gray-100" {/* Zmieniono rounded, dodano shadow i border */}
              >
                <div className="text-center mb-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-amber-100 rounded-full mb-4 group-hover:bg-amber-200 transition-colors"> {/* Zmieniono bg-amber-50 na 100 */}
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3> {/* Zwiększono rozmiar czcionki */}
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
                <div className="text-center">
                  <button className="text-amber-600 font-semibold hover:text-amber-700 inline-flex items-center group-hover:translate-x-2 transition-transform text-lg"> {/* Zwiększono rozmiar czcionki */}
                    Dowiedz się więcej
                    <ArrowRight className="w-5 h-5 ml-2" /> {/* Zwiększono rozmiar ikon */}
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
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                <span className="text-emerald-500">Dlaczego</span> wybierają nas?
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Od ponad 15 lat realizujemy projekty w województwie zachodniopomorskim. 
                Nasze doświadczenie, nowoczesny sprzęt i indywidualne podejście do każdego 
                klienta sprawiają, że jesteśmy pierwszym wyborem dla inwestorów w regionie.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="text-center p-4 bg-gray-50 rounded-lg shadow-sm"> {/* Dodano tło i cień */}
                  <div className="text-4xl font-bold text-amber-500 mb-2">500+</div> {/* Zwiększono rozmiar czcionki */}
                  <div className="text-gray-700 font-medium">Ukończonych projektów</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg shadow-sm">
                  <div className="text-4xl font-bold text-emerald-500 mb-2">15+</div>
                  <div className="text-gray-700 font-medium">Lat doświadczenia</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg shadow-sm">
                  <div className="text-4xl font-bold text-blue-500 mb-2">100%</div>
                  <div className="text-gray-700 font-medium">Zadowolonych klientów</div>
                </div>
                <div className="text-center p-4 bg-gray-50 rounded-lg shadow-sm">
                  <div className="text-4xl font-bold text-purple-500 mb-2">24h</div>
                  <div className="text-gray-700 font-medium">Odpowiedź na zapytanie</div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center">
                  <CheckCircle className="w-7 h-7 text-green-500 mr-3 flex-shrink-0" /> {/* Zwiększono rozmiar ikon */}
                  <span className="text-gray-700 text-lg">Nowoczesny park maszynowy</span> {/* Zwiększono rozmiar czcionki */}
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-7 h-7 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">Ubezpieczenie OC i AC</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-7 h-7 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">Konkurencyjne ceny</span>
                </div>
                <div className="flex items-center">
                  <CheckCircle className="w-7 h-7 text-green-500 mr-3 flex-shrink-0" />
                  <span className="text-gray-700 text-lg">Terminowość realizacji</span>
                </div>
              </div>
            </div>

            <div className="relative p-6 bg-gradient-to-br from-amber-400 to-emerald-500 rounded-3xl shadow-xl"> {/* Zwiększono padding, rounded i shadow */}
              <div className="grid grid-cols-2 gap-8"> {/* Zwiększono gap */}
                <div className="text-center">
                  <Users className="w-14 h-14 mx-auto mb-4 text-white" /> {/* Zwiększono rozmiar ikon */}
                  <div className="text-3xl font-bold text-white">Zespół</div> {/* Zwiększono rozmiar czcionki */}
                  <div className="text-base opacity-90">Wykwalifikowani operatorzy</div>
                </div>
                <div className="text-center">
                  <Award className="w-14 h-14 mx-auto mb-4 text-white" />
                  <div className="text-3xl font-bold text-white">Jakość</div>
                  <div className="text-base opacity-90">Certyfikowane usługi</div>
                </div>
                <div className="text-center">
                  <Calendar className="w-14 h-14 mx-auto mb-4 text-white" />
                  <div className="text-3xl font-bold text-white">Czas</div>
                  <div className="text-base opacity-90">Terminowe realizacje</div>
                </div>
                <div className="text-center">
                  <Shield className="w-14 h-14 mx-auto mb-4 text-white" />
                  <div className="text-3xl font-bold text-white">Bezpieczeństwo</div>
                  <div className="text-base opacity-90">Pełne ubezpieczenie</div>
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
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Opinie <span className="text-emerald-500">Klientów</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Zadowoleni klienci to nasza najlepsza rekomendacja
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100" {/* Zmieniono rounded, dodano shadow i border */}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" /> {/* Zwiększono rozmiar gwiazdek */}
                  ))}
                </div>
                <Quote className="w-10 h-10 text-amber-400 mb-4" /> {/* Zwiększono rozmiar ikony */}
                <p className="text-gray-700 mb-6 italic text-lg leading-relaxed">"{testimonial.text}"</p> {/* Zwiększono rozmiar czcionki */}
                <div>
                  <div className="font-semibold text-gray-900 text-xl">{testimonial.name}</div> {/* Zwiększono rozmiar czcionki */}
                  <div className="text-base text-gray-600">{testimonial.company}</div> {/* Zwiększono rozmiar czcionki */}
                  <div className="text-sm text-amber-600 mt-1">{testimonial.project}</div>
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
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Skontaktuj się <span className="text-amber-500">z nami</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Jesteśmy gotowi na realizację Twojego projektu
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-gray-50 p-8 rounded-2xl shadow-lg border border-gray-100"> {/* Zmieniono rounded, dodano shadow i border */}
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Zapytanie o wycenę</h3> {/* Zwiększono rozmiar czcionki */}
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Imię i nazwisko
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                      placeholder="Jan Kowalski"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefon
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                      placeholder="123 456 789"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    placeholder="jan@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                    Rodzaj usługi
                  </label>
                  <select 
                    id="service"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors bg-white"
                  >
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
                  <label htmlFor="project-description" className="block text-sm font-medium text-gray-700 mb-2">
                    Opis projektu
                  </label>
                  <textarea
                    id="project-description"
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors"
                    placeholder="Opisz swój projekt..."
                  ></textarea>
                </div>
                <button className="w-full bg-amber-500 text-white px-6 py-3 rounded-lg hover:bg-amber-600 transition-colors font-semibold text-lg shadow-md hover:shadow-lg"> {/* Zwiększono rozmiar czcionki i dodano shadow */}
                  Wyślij zapytanie
                </button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Dane kontaktowe</h3> {/* Zwiększono rozmiar czcionki */}
                <div className="space-y-6">
                  <div className="flex items-start">
                    <Phone className="w-7 h-7 text-amber-500 mt-1 mr-4 flex-shrink-0" /> {/* Zwiększono rozmiar ikon */}
                    <div>
                      <div className="font-semibold text-gray-900 text-xl">Telefon</div> {/* Zwiększono rozmiar czcionki */}
                      <div className="text-gray-700 text-lg">+48 123 456 789</div> {/* Zwiększono rozmiar czcionki */}
                      <div className="text-sm text-gray-500">Pon-Pt: 7:00-18:00, Sob: 8:00-14:00</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <Mail className="w-7 h-7 text-amber-500 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-xl">Email</div>
                      <div className="text-gray-700 text-lg">biuro@koparkapro.pl</div>
                      <div className="text-sm text-gray-500">Odpowiadamy w ciągu 24h</div>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <MapPin className="w-7 h-7 text-amber-500 mt-1 mr-4 flex-shrink-0" />
                    <div>
                      <div className="font-semibold text-gray-900 text-xl">Lokalizacja</div>
                      <div className="text-gray-700 text-lg">Stargard, woj. zachodniopomorskie</div>
                      <div className="text-sm text-gray-500">Działamy w promieniu 50 km</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-100 h-64 rounded-2xl flex items-center justify-center shadow-inner border border-gray-200"> {/* Zmieniono tło, rounded, dodano shadow i border */}
                <div className="text-center text-gray-600">
                  <MapPin className="w-14 h-14 mx-auto mb-2 text-amber-500" /> {/* Zwiększono rozmiar ikon */}
                  <div className="font-medium text-lg">Mapa lokalizacji</div> {/* Zwiększono rozmiar czcionki */}
                  <div className="text-base">Stargard i okolice</div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Śledź nas</h4> {/* Zwiększono rozmiar czcionki */}
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"> {/* Zwiększono rozmiar, dodano shadow */}
                    <Facebook className="w-6 h-6" /> {/* Zwiększono rozmiar ikon */}
                  </a>
                  <a href="#" className="w-12 h-12 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors shadow-md hover:shadow-lg">
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a href="#" className="w-12 h-12 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors shadow-md hover:shadow-lg">
                    <Youtube className="w-6 h-6" />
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
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12"> {/* Zwiększono gap */}
            <div>
              <div className="text-3xl font-extrabold mb-4"> {/* Zwiększono rozmiar i wagę czcionki */}
                <span className="text-amber-500">KOPARKA</span>PRO
              </div>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Profesjonalne usługi koparkowe w województwie zachodniopomorskim. 
                Doświadczenie, jakość, terminowość.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-gray-800 text-gray-400 rounded-full flex items-center justify-center hover:text-white hover:bg-blue-600 cursor-pointer transition-all duration-300"> {/* Dodano tło i hover */}
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 text-gray-400 rounded-full flex items-center justify-center hover:text-white hover:bg-pink-600 cursor-pointer transition-all duration-300">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-gray-800 text-gray-400 rounded-full flex items-center justify-center hover:text-white hover:bg-red-600 cursor-pointer transition-all duration-300">
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="text-xl font-semibold mb-4">Usługi</h4> {/* Zwiększono rozmiar czcionki */}
              <ul className="space-y-3 text-gray-400"> {/* Zwiększono space-y */}
                <li><a href="#uslugi" className="hover:text-white transition-colors">Wykopy fundamentowe</a></li>
                <li><a href="#uslugi" className="hover:text-white transition-colors">Niwelacja terenu</a></li>
                <li><a href="#uslugi" className="hover:text-white transition-colors">Transport materiałów</a></li>
                <li><a href="#uslugi" className="hover:text-white transition-colors">Roboty rozbiórkowe</a></li>
                <li><a href="#uslugi" className="hover:text-white transition-colors">Korytowanie dróg</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-semibold mb-4">Obszar działania</h4>
              <ul className="space-y-3 text-gray-400">
                <li>Stargard</li>
                <li>Szczecin</li>
                <li>Goleniów</li>
                <li>Gryfino</li>
                <li>Chociwel</li>
                <li>I okolice (50 km)</li>
              </ul>
            </div>

            <div>
              <h4 className="text-xl font-semibold mb-4">Kontakt</h4>
              <div className="space-y-4 text-gray-400"> {/* Zwiększono space-y */}
                <div className="flex items-center">
                  <Phone className="w-5 h-5 mr-3 flex-shrink-0" /> {/* Zwiększono rozmiar ikon */}
                  <span>+48 123 456 789</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span>biuro@koparkapro.pl</span>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 mr-3 flex-shrink-0 mt-1" />
                  <span>Stargard<br />woj. zachodniopomorskie</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-500 text-sm"> {/* Zmieniono kolor tekstu i rozmiar */}
            <p>&copy; 2024 KOPARKAPRO. Wszystkie prawa zastrzeżone.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;