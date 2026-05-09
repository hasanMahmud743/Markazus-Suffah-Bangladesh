import React from 'react';
import { Button } from '@/components/ui/button';
import { BookOpen, Heart, Star, Users } from 'lucide-react';
import patternBg from '@/assets/pattern-background.jpg';

const QuranImportance = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 z-0 opacity-20"
        style={{
          backgroundImage: `url(${patternBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              The Importance of Learning Al-Quran
            </h2>
            
            <div className="space-y-6 text-muted-foreground leading-relaxed">
              <p className="text-lg">
                The Holy Quran is the final revelation from Allah (SWT), serving as a complete guide for humanity. 
                Learning and understanding the Quran is not just about reading; it's about transforming our hearts and lives.
              </p>
              
              <blockquote className="bg-primary/5 border-l-4 border-primary p-4 rounded-r-lg">
                <p className="text-primary font-medium italic">
                  "Read! In the name of your Lord who created. Created man from a clinging substance. 
                  Read! And your Lord is the Most Generous." 
                </p>
                <cite className="text-sm text-muted-foreground mt-2 block">
                  - Al-Quran, Surah Al-Alaq (96:1-3)
                </cite>
              </blockquote>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-academy-green/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Heart className="h-4 w-4 text-academy-green" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Spiritual Growth</h4>
                    <p className="text-sm">Purifies the heart and strengthens faith</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-academy-blue/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Star className="h-4 w-4 text-academy-blue" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Divine Guidance</h4>
                    <p className="text-sm">Provides direction for all aspects of life</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-academy-gold/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <BookOpen className="h-4 w-4 text-academy-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Knowledge & Wisdom</h4>
                    <p className="text-sm">Source of ultimate knowledge and wisdom</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-academy-sage/40 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                    <Users className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">Community Building</h4>
                    <p className="text-sm">Connects us with the global Muslim community</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <Button size="lg">
                Start Learning Quran
              </Button>
            </div>
          </div>
          
          {/* Visual Element */}
          <div className="relative">
            <div className="bg-card rounded-2xl p-8 shadow-medium">
              <div className="text-center">
                <div className="w-24 h-24  rounded-full flex items-center justify-center mx-auto mb-6 shadow-islamic">
                  <BookOpen className="h-16 w-16 text-primary" />
                </div>
                
                <h3 className="text-2xl font-bold text-foreground mb-4">
                  Join Our Quran Classes
                </h3>
                
                <div className="space-y-4 text-left">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tajweed Classes:</span>
                    <span className="font-semibold text-foreground">Available</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Memorization:</span>
                    <span className="font-semibold text-foreground">Hifz Program</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Translation:</span>
                    <span className="font-semibold text-foreground">Tafseer Classes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Age Groups:</span>
                    <span className="font-semibold text-foreground">All Ages Welcome</span>
                  </div>
                </div>
                
                <div className="mt-6 p-4 soft-gradient rounded-lg">
                  <p className="text-sm text-muted-foreground italic">
                    "The best of people are those who learn the Quran and teach it to others."
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">- Prophet Muhammad (ﷺ)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuranImportance;