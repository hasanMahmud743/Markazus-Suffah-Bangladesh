import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Aisha Rahman",
    role: "Quran Student",
    location: "New York, USA",
    image: "/api/placeholder/100/100",
    rating: 5,
    text: "Markazus Suffah Academy has transformed my relationship with the Quran. The teachers are patient, knowledgeable, and truly care about each student's progress. I can now recite with proper Tajweed, Alhamdulillah!",
    course: "Quran & Tajweed"
  },
  {
    id: 2,
    name: "Omar Al-Hassan", 
    role: "Arabic Student",
    location: "London, UK",
    image: "/api/placeholder/100/100",
    rating: 5,
    text: "The Arabic program here is exceptional. I went from knowing no Arabic to being able to read classical texts in just 8 months. The structured curriculum and dedicated teachers made all the difference.",
    course: "Arabic Language"
  },
  {
    id: 3,
    name: "Fatima Kone",
    role: "Parent",
    location: "Toronto, Canada", 
    image: "/api/placeholder/100/100",
    rating: 5,
    text: "I enrolled my children here and couldn't be happier. They've developed a strong foundation in Islamic studies while maintaining excellence in their regular academics. The academy truly nurtures the whole child.",
    course: "Islamic Studies"
  },
  {
    id: 4,
    name: "Abdullah Ahmed",
    role: "Adult Student",
    location: "Sydney, Australia",
    image: "/api/placeholder/100/100", 
    rating: 5,
    text: "As a new Muslim, I was looking for authentic Islamic education. Markazus Suffah provided exactly what I needed - comprehensive knowledge delivered with wisdom and compassion. Barakallahu feeki to all the teachers!",
    course: "Islamic Studies"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-10 soft-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Happy Students Testimonial
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Hear from our beloved students and families about their transformative journey at Markazus Suffah Academy
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Testimonial Card */}
          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-medium relative">
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 w-12 h-12 hero-gradient rounded-full flex items-center justify-center opacity-80">
              <Quote className="h-6 w-6 text-white" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              {/* Student Info */}
              <div className="text-center md:text-left">
                <div className="w-24 h-24 bg-primary/10 rounded-full mx-auto md:mx-0 mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold text-primary">
                    {currentTestimonial.name.charAt(0)}
                  </span>
                </div>
                <h4 className="text-xl font-bold text-foreground mb-2">
                  {currentTestimonial.name}
                </h4>
                <p className="text-muted-foreground mb-1">{currentTestimonial.role}</p>
                <p className="text-sm text-muted-foreground mb-3">{currentTestimonial.location}</p>
                
                {/* Rating */}
                <div className="flex justify-center md:justify-start space-x-1 mb-3">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-academy-gold text-academy-gold" />
                  ))}
                </div>
                
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {currentTestimonial.course}
                </span>
              </div>

              {/* Testimonial Content */}
              <div className="md:col-span-2">
                <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-6 italic">
                  "{currentTestimonial.text}"
                </blockquote>
                
                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`w-3 h-3 rounded-full transition-all ${
                          index === currentIndex ? 'bg-primary' : 'bg-primary/30'
                        }`}
                      />
                    ))}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={prevTestimonial}
                      className="hover:bg-primary hover:text-primary-foreground"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={nextTestimonial}
                      className="hover:bg-primary hover:text-primary-foreground"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Student Count */}
          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-4 bg-card rounded-full px-8 py-4 shadow-soft">
              <div className="flex -space-x-2">
                {testimonials.slice(0, 4).map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className="w-10 h-10 bg-primary/10 rounded-full border-2 border-card flex items-center justify-center"
                  >
                    <span className="text-sm font-bold text-primary">
                      {testimonial.name.charAt(0)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-left">
                <p className="font-semibold text-foreground">500+ Happy Students</p>
                <p className="text-sm text-muted-foreground">Join our growing community</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;