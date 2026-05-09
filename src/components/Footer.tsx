import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, MapPin, Phone, Mail, Clock } from 'lucide-react';
import icon from "@/assets/MSA-Icon.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'About Us', href: '/about' },
    { label: 'Our Courses', href: '/courses' },
    { label: 'Our Teachers', href: '/teachers' },
    { label: 'Departments', href: '/departments' },
    { label: 'Blog', href: '/blogs' }
  ];

  const programs = [
    { label: 'Quran & Tajweed', href: '/courses/quran' },
    { label: 'Arabic Language', href: '/courses/arabic' },
    { label: 'Islamic Studies', href: '/courses/islamic-studies' },
    { label: 'Hifz Program', href: '/courses/hifz' },
    { label: 'Adult Classes', href: '/courses/adults' }
  ];

  const resources = [
    { label: 'Student Portal', href: '/portal' },
    { label: 'Library', href: '/library' },
    { label: 'Events', href: '/events' },
    { label: 'Scholarships', href: '/scholarships' },
    { label: 'Contact Us', href: '/contact' }
  ];

  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Academy Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div className=" h-12  rounded-lg flex items-center justify-center ">
                <Link to="/" className="flex items-center space-x-2 group">
                  <div className=" h-16  rounded-lg flex items-center justify-center  group-hover:shadow-islamic transition-smooth">
                    {/* {<BookOpen className="h-6 w-6 text-white" /> */}
                    <img
                      src={icon}
                      alt="Markazus Suffah Logo"
                      className="object-contain w-full h-full"
                    />
                  </div>
                  {/* <div className="hidden md:block">
              <h1 className="text-xl font-bold text-foreground">Markazus Suffah</h1>
              <p className="text-sm text-muted-foreground">Academy</p>
            </div> */}
                </Link>

              </div>
              {/* <div>
                <h3 className="text-xl font-bold">Markazus Suffah</h3>
                <p className="text-white/80">Islamic Academy</p>
              </div> */}
            </div>
            <p className="text-white/80 leading-relaxed mb-6">
              Nurturing minds and souls through authentic Islamic education.
              Join our community of learners dedicated to understanding the Quran,
              Arabic language, and Islamic sciences.
            </p>
            <div className="flex items-center text-white/80">
              <span className="text-academy-gold text-lg ml-2">بارك الله فيكم</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-academy-gold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.href}
                    className="text-white/80 hover:text-academy-gold transition-smooth"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-academy-gold">Our Programs</h4>
            <ul className="space-y-3">
              {programs.map((program, index) => (
                <li key={index}>
                  <Link
                    to={program.href}
                    className="text-white/80 hover:text-academy-gold transition-smooth"
                  >
                    {program.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-academy-gold">Get In Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-academy-gold mt-0.5 flex-shrink-0" />
                <div className="text-white/80">
                  <p>123 Islamic Center Drive</p>
                  <p>Education City, NY 10001</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-academy-gold flex-shrink-0" />
                <a href="tel:+1234567890" className="text-white/80 hover:text-academy-gold transition-smooth">
                  +1 (234) 567-8900
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-academy-gold flex-shrink-0" />
                <a href="mailto:info@markazussuffah.edu" className="text-white/80 hover:text-academy-gold transition-smooth">
                  info@markazussuffah.edu
                </a>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-academy-gold mt-0.5 flex-shrink-0" />
                <div className="text-white/80">
                  <p>Mon - Fri: 9:00 AM - 8:00 PM</p>
                  <p>Sat - Sun: 10:00 AM - 6:00 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-white/80 text-sm mb-4 md:mb-0">
              © {currentYear} Markazus Suffah Academy. All rights reserved.
            </div>

            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-white/80 hover:text-academy-gold transition-smooth">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-white/80 hover:text-academy-gold transition-smooth">
                Terms of Service
              </Link>
              <Link to="/sitemap" className="text-white/80 hover:text-academy-gold transition-smooth">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;