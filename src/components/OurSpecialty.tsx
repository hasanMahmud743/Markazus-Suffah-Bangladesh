import React from 'react';
import { BookOpen, Users, Globe, Award, Heart, Clock } from 'lucide-react';

const specialties = [
  {
    icon: BookOpen,
    title: "Authentic Quran Education",
    description: "Learn proper Quranic recitation with Tajweed from certified teachers following traditional methods."
  },
  {
    icon: Globe,
    title: "Arabic Language Mastery",
    description: "Comprehensive Arabic language courses from beginner to advanced levels with native speakers."
  },
  {
    icon: Users,
    title: "Small Class Sizes",
    description: "Personalized attention with maximum 10 students per class for effective learning outcomes."
  },
  {
    icon: Award,
    title: "Certified Instructors",
    description: "Learn from qualified scholars and teachers with years of experience in Islamic education."
  },
  {
    icon: Heart,
    title: "Nurturing Environment",
    description: "A peaceful and supportive atmosphere that promotes both spiritual and intellectual growth."
  },
  {
    icon: Clock,
    title: "Flexible Schedule",
    description: "Multiple class timings including weekend and evening options to accommodate all students."
  }
];

const OurSpecialty = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Specialty
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover what makes Markazus Suffah Academy the perfect choice for your Islamic education journey
          </p>
        </div>
        
        {/* Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {specialties.map((specialty, index) => {
            const Icon = specialty.icon;
            return (
              <div
                key={index}
                className="group bg-card rounded-xl p-8 shadow-soft hover:shadow-medium hover-lift transition-smooth border"
              >
                {/* Icon */}
                <div className="w-16 h-16  rounded-lg flex items-center justify-center mb-6 group-hover:shadow-islamic transition-smooth">
                  <Icon className="h-12 w-12 text-primary border-circle" />
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold text-foreground mb-4 group-hover:text-primary transition-smooth">
                  {specialty.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {specialty.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OurSpecialty;