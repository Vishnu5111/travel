import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Simple, centered, no background image */}
      <section className="py-20 hero-gradient text-center h-[60vh] flex items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-primary uppercase mb-4 tracking-wide">
            EXPLORE OUR SEAMLESS TRAVELS
          </h1>
          <p className="playfair text-lg italic text-gray-700">About Us...</p>
        </motion.div>
      </section>

      {/* Main Content - Exact mirror of reference style */}
      <section className="py-10 px-5 max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="bg-card p-8 md:p-12 rounded-lg card-shadow"
        >
          <p className="text-base leading-relaxed text-foreground mb-6 text-justify">
            Little Krishna Travels is a good option for travellers and tourists looking out for 
            travelling from Mayiladuthurai which is located in the same city. We operate our 
            well-maintained fleet of clean AC and non-AC vehicles, ensuring comfort for every trip. 
            We specialize in temple tours to sacred destinations like Vaitheeswaran Koil, Thiruvarur, 
            Kumbakonam, and various tourism spots across the region with comfortable journeys to suit 
            your pilgrimage or sightseeing needs.
          </p>
          
          <p className="text-base leading-relaxed text-foreground mb-8 text-justify">
            From all the travels in Mayiladuthurai, Little Krishna Travels is very much popular 
            among the tourists. Available 24/7 for your convenience, our smooth pick-up/drop-off process, 
            flexible policies and friendly management garner great customer satisfaction. We pride 
            ourselves on punctuality, vehicle cleanliness, and local knowledge that enhances your 
            travel experience. Whether you're seeking divine blessings at ancient temples or exploring 
            the cultural heritage of Tamil Nadu, we are your trusted companion for a seamless journey.
          </p>

          <div className="text-center">
            <Link to="/book">
              <Button 
                size="lg" 
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-12 py-6 text-lg uppercase tracking-wide"
              >
                Book Now
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;
