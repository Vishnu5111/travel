import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Car, MapPin, Clock, Star } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import { motion } from "framer-motion";

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative h-[60vh] flex items-center justify-center text-center bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 container mx-auto px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-white uppercase mb-4 tracking-wide">
            Little Krishna Travels
          </h1>
          <p className="playfair text-lg md:text-xl text-gray-100 italic mb-8 max-w-2xl mx-auto">
            Your Trusted Companion for Seamless Journeys from Mayiladuthurai
          </p>
          <Link to="/book">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8">
              Reserve Your Travel Now
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-10 px-5 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="card-shadow hover:shadow-xl transition-shadow h-full">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Car className="w-8 h-8 text-secondary" />
                </div>
                <h2 className="text-2xl font-bold text-primary mb-3 gold-border-bottom pb-2 inline-block">
                  Comfortable Fleet
                </h2>
                <p className="text-base leading-relaxed text-foreground/80 mt-3">
                  Travel in our well-maintained fleet of clean AC and non-AC vehicles, ensuring comfort for every trip across Tamil Nadu's roads.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Card className="card-shadow hover:shadow-xl transition-shadow h-full">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-secondary" />
                </div>
                <h2 className="text-2xl font-bold text-primary mb-3 gold-border-bottom pb-2 inline-block">
                  Temple & Tourism
                </h2>
                <p className="text-base leading-relaxed text-foreground/80 mt-3">
                  Specialized in temple tours to Vaitheeswaran Koil, Thiruvarur, Kumbakonam, and popular 
                  tourist destinations across Tamil Nadu.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <Card className="card-shadow hover:shadow-xl transition-shadow h-full">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-secondary" />
                </div>
                <h2 className="text-2xl font-bold text-primary mb-3 gold-border-bottom pb-2 inline-block">
                  24/7 Availability
                </h2>
                <p className="text-base leading-relaxed text-foreground/80 mt-3">
                  Available 24/7 for your convenience, with flexible timings tailored to your journey. Morning temple visits or full-day tourism - we adapt to your schedule.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Quick Booking Teaser */}
      <section className="py-12 hero-gradient">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="container mx-auto px-4 text-center"
        >
          <h2 className="text-3xl font-bold text-primary mb-4">Ready to Start Your Journey?</h2>
          <p className="text-base leading-relaxed text-foreground/80 mb-6 max-w-2xl mx-auto">
            Book your comfortable ride from Mayiladuthurai to temples and tourist spots across Tamil Nadu
          </p>
          <Link to="/book">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Book Now
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* Divine Quote */}
      <section className="py-10 px-5 max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <Star className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="playfair text-4xl text-primary mb-6 italic leading-relaxed">
            "At Little Krishna Travels, we believe every journey is a divine leela, connecting you to 
            the sacred temples and beautiful landscapes of Tamil Nadu."
          </h2>
          <p className="text-base text-foreground/70">— Your journey begins with devotion</p>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;
