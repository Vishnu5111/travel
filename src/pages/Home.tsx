import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Car, MapPin, Clock, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[70vh] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 container mx-auto px-4 fade-in">
          <h1 className="hero-title text-white mb-4">Little Krishna Travels</h1>
          <p className="playfair text-xl md:text-2xl text-white/95 mb-8 max-w-2xl mx-auto italic">
            Your Trusted Companion for Seamless Journeys from Mayiladuthurai
          </p>
          <Link to="/book">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8">
              Reserve Your Travel Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="fade-in-up shadow-lg hover:shadow-xl transition-shadow" style={{ animationDelay: "0.1s" }}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Car className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-primary mb-3">Comfortable Fleet</h2>
              <p className="text-foreground/80 leading-relaxed">
                Travel in our well-maintained fleet of clean AC and non-AC vehicles, ensuring comfort for every trip across Tamil Nadu's roads.
              </p>
            </CardContent>
          </Card>

          <Card className="fade-in-up shadow-lg hover:shadow-xl transition-shadow" style={{ animationDelay: "0.2s" }}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-primary mb-3">Temple & Tourism</h2>
              <p className="text-foreground/80 leading-relaxed">
                Specialized in temple tours to Vaitheeswaran Koil, Thiruvarur, Kumbakonam, and popular 
                tourist destinations across Tamil Nadu.
              </p>
            </CardContent>
          </Card>

          <Card className="fade-in-up shadow-lg hover:shadow-xl transition-shadow" style={{ animationDelay: "0.3s" }}>
            <CardContent className="p-6 text-center">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-secondary" />
              </div>
              <h2 className="text-2xl font-bold text-primary mb-3">24/7 Availability</h2>
              <p className="text-foreground/80 leading-relaxed">
                Available 24/7 for your convenience, with flexible timings tailored to your journey. Morning temple visits or full-day tourism - we adapt to your schedule.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Booking Teaser */}
      <section className="py-12 bg-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg text-foreground/80 mb-6 max-w-2xl mx-auto">
            Book your comfortable ride from Mayiladuthurai to temples and tourist spots across Tamil Nadu
          </p>
          <Link to="/book">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Book Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Divine Quote */}
      <section className="py-16 container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center fade-in">
          <Star className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="playfair text-4xl text-primary mb-6 italic">
            "At Little Krishna Travels, we believe every journey is a divine leela, connecting you to 
            the sacred temples and beautiful landscapes of Tamil Nadu."
          </h2>
          <p className="text-foreground/70">— Your journey begins with devotion</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
