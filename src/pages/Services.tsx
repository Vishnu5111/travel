import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { MapPin, Clock, Users, Star } from "lucide-react";
import { motion } from "framer-motion";

const Services = () => {
  const services = [
    {
      icon: MapPin,
      title: "Temple Tours",
      description: "Specialized tours to Vaitheeswaran Koil, Thiruvarur, Kumbakonam, and other sacred temples across Tamil Nadu.",
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Available 24/7 for your convenience, with flexible timings tailored to your journey. Free pickup within 1km | Waiting charges: ₹100 for up to 3 hours, ₹200 for up to 6 hours.",
    },
    {
      icon: Users,
      title: "Comfortable Travel",
      description: "Our well-maintained fleet of clean AC and non-AC vehicles, ensuring comfort for every trip with ample luggage space.",
    },
    {
      icon: Star,
      title: "Premium Service",
      description: "Well-maintained vehicle, professional service, and local expertise for memorable journeys.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="py-20 hero-gradient text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-primary uppercase mb-4">Our Services</h1>
          <p className="text-lg italic text-gray-700 max-w-2xl mx-auto playfair">
            Comprehensive travel solutions from Mayiladuthurai
          </p>
        </motion.div>
      </section>

      {/* Services Grid */}
      <section className="py-10 px-5 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="card-shadow hover:shadow-xl transition-all hover:-translate-y-1 h-full">
                  <CardContent className="p-8">
                    <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-secondary" />
                    </div>
                    <h3 className="text-2xl font-bold text-primary mb-3 gold-border-bottom pb-2 inline-block">
                      {service.title}
                    </h3>
                    <p className="text-base leading-relaxed text-foreground/80 mt-3">{service.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Popular Routes */}
        <div className="bg-card p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-bold text-primary mb-6 text-center">Popular Routes</h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <span className="font-medium text-lg">Mayiladuthurai to Vaitheeswaran Koil</span>
              <span className="text-muted-foreground">6 AM - 1 PM & 4 PM - 9 PM</span>
            </div>
            <div className="flex justify-between items-center border-b border-border pb-3">
              <span className="font-medium text-lg">Mayiladuthurai to Thiruvarur</span>
              <span className="text-muted-foreground">Custom Pricing</span>
            </div>
            <div className="flex justify-between items-center border-b border-border pb-3">
              <span className="font-medium text-lg">Mayiladuthurai to Kumbakonam</span>
              <span className="text-muted-foreground">Custom Pricing</span>
            </div>
            <div className="flex justify-between items-center border-b border-border pb-3">
              <span className="font-medium text-lg">Full Day Tourism Package</span>
              <span className="text-muted-foreground">Contact for Details</span>
            </div>
          </div>
          <p className="text-center text-muted-foreground mt-6">
            *Prices vary based on destination and package. Contact us for accurate quotes.
          </p>
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link to="/contact">
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Contact Us for Details
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
