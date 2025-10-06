import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section - Simple, centered, no background image */}
      <section className="py-20 bg-background text-center">
        <div className="container mx-auto px-4 fade-in">
          <h1 className="hero-title text-primary mb-4 tracking-wider">
            EXPLORE OUR SEAMLESS TRAVELS
          </h1>
          <p className="playfair text-xl text-foreground/70 italic">About Us...</p>
        </div>
      </section>

      {/* Main Content - Exact mirror of reference style */}
      <section className="py-12 container mx-auto px-4 max-w-4xl fade-in-up">
        <div className="bg-card p-8 md:p-12 rounded-lg shadow-md">
          <p className="text-lg leading-relaxed text-foreground mb-6 text-justify">
            Little Krishna Travels is a good option for travellers and tourists looking out for 
            travelling from Mayiladuthurai which is located in the same city. We operate our 
            well-maintained fleet of clean AC and non-AC vehicles, ensuring comfort for every trip. 
            We specialize in temple tours to sacred destinations like Vaitheeswaran Koil, Thiruvarur, 
            Kumbakonam, and various tourism spots across the region with comfortable journeys to suit 
            your pilgrimage or sightseeing needs.
          </p>
          
          <p className="text-lg leading-relaxed text-foreground mb-8 text-justify">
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
        </div>
      </section>
    </div>
  );
};

export default About;
