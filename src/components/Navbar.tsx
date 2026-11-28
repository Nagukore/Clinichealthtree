import { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock } from 'lucide-react';
import { bookingLinkProps } from '../config/booking';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Doctors", href: "#doctors" },
    { name: "Contact", href: "#contact" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Top Bar */}
      <div className="bg-teal-700 text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <a href="tel:+918073718255" className="hover:text-teal-200 transition">
                +91 8073718255
              </a>
            </div>
            <div className="hidden md:flex items-center gap-2">
              <Clock size={16} />
              <span>Mon - Sat: 7:00 AM - 10:00 PM</span>
            </div>
          </div>

          <a
            {...bookingLinkProps}
            className="hidden md:block bg-white text-teal-700 px-4 py-1 rounded-full text-sm font-semibold hover:bg-teal-50 transition"
          >
            Book Appointment
          </a>
        </div>
      </div>

      {/* Navbar */}
      <nav
        className={`bg-white sticky top-0 z-50 transition-all duration-300 ${
          isScrolled ? "shadow-md" : "shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">

            {/* LOGO + TEXT */}
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }} className="flex items-center gap-2 cursor-pointer">
              <img
                src="/img/logo-192.webp"
                srcSet="/img/logo-96.webp 96w, /img/logo-192.webp 192w"
                sizes="56px"
                width={56}
                height={56}
                alt="Clinique HealthTree Logo"
                loading="eager"
                {...({ fetchpriority: 'high' } as Record<string, string>)}
                decoding="async"
                className="h-10 w-auto md:h-14 object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="text-lg font-bold text-teal-700 whitespace-nowrap md:text-xl">
                  Clinique HealthTree
                </span>
                <p className="text-[10px] md:text-xs text-gray-600 whitespace-nowrap">
                  Multispeciality Clinic & Diagnostics
                </p>
              </div>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className="relative text-gray-700 hover:text-teal-600 font-medium group transition"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-teal-600 group-hover:w-full transition-all duration-300"></span>
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              className="md:hidden text-gray-800 hover:text-teal-600 transition"
            >
              {isOpen ? <X size={30} /> : <Menu size={30} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <div
          id="mobile-menu"
          {...(!isOpen && { inert: "" })}
          aria-hidden={!isOpen}
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? "max-h-96" : "max-h-0"
          }`}
        >
          <div className="bg-white border-t backdrop-blur-md px-4 py-3 space-y-2 animate-fadeIn">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(link.href);
                }}
                className="block px-3 py-2 text-gray-700 hover:text-teal-600 hover:bg-teal-50 rounded-md font-medium transition"
              >
                {link.name}
              </a>
            ))}

            <a
              {...bookingLinkProps}
              onClick={() => setIsOpen(false)}
              className="block w-full text-center bg-teal-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-teal-700 transition transform hover:scale-[1.02]"
            >
              Book Appointment
            </a>
          </div>
        </div>
      </nav>

      {/* Animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
}

export default Navbar;