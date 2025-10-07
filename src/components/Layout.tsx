import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import krishnaLogo from "@/assets/krishna-logo.png";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "Book", path: "/book" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white shadow-md z-50 h-24">
        <nav className="container mx-auto px-4 h-full flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
            <img 
              src={krishnaLogo} 
              alt="Little Krishna Logo" 
              className="w-16 h-16 sm:w-14 sm:h-14 rounded-full object-cover" 
            />
            <span className="text-primary font-bold text-2xl hidden sm:inline">
              Little Krishna Travels
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`text-foreground text-xl hover:text-primary transition-colors font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-primary after:transition-all ${
                    isActive(link.path) ? "text-primary after:w-full" : ""
                  }`}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a href="tel:8778072747" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-medium">8778072747</span>
            </a>
            <Link to="/book">
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Book Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground hover:text-primary"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-border">
            <ul className="flex flex-col p-4 space-y-3">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block py-2 px-4 rounded hover:bg-muted transition-colors ${
                      isActive(link.path) ? "bg-muted text-primary font-medium" : ""
                    }`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="tel:8778072747"
                  className="flex items-center gap-2 py-2 px-4 text-foreground"
                >
                  <Phone className="w-4 h-4" />
                  <span>8778072747</span>
                </a>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 mt-24">{children}</main>

      {/* Footer */}
      <footer className="relative overflow-hidden py-12 mt-16" style={{ backgroundColor: '#2E7D32' }}>
        {/* Krishna Flute SVG Pattern Background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="krishna-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <path d="M30 50 Q35 45 40 50 T50 50" stroke="#DAA520" strokeWidth="2" fill="none"/>
                <circle cx="25" cy="50" r="3" fill="#DAA520"/>
                <circle cx="55" cy="50" r="3" fill="#DAA520"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#krishna-pattern)"/>
          </svg>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <p className="mb-2 text-white text-lg font-medium">© 2025 Little Krishna Travels. All rights reserved.</p>
          <div className="flex items-center justify-center gap-6 mt-6">
            <a
              href="https://wa.me/918778072747"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-primary transition-colors font-medium text-lg"
            >
              WhatsApp Us
            </a>
            <a href="tel:8778072747" className="text-white hover:text-primary transition-colors font-medium text-lg">
              Call: 8778072747
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
