import { Button } from '@/components/ui/button';
import { Award, BookOpen, Globe, Lightbulb, MessageCircle, Users } from 'lucide-react';

const benefits = [
  {
    icon: BookOpen,
    title: "Understand Quran Directly",
    description: "Read and comprehend the Holy Quran in its original language without translation."
  },
  {
    icon: Globe,
    title: "Connect with 400M+ Speakers",
    description: "Communicate with Arabic speakers worldwide and access rich Islamic literature."
  },
  {
    icon: Award,
    title: "Academic & Career Opportunities",
    description: "Open doors to Islamic studies, translation, and international business careers."
  },
  {
    icon: Lightbulb,
    title: "Enhance Islamic Knowledge",
    description: "Access authentic Islamic texts, hadith, and scholarly works in their original form."
  }
];

const stats = [
  { number: "1.8B", label: "Muslims Worldwide" },
  { number: "400M+", label: "Arabic Speakers" },
  { number: "22", label: "Arabic Countries" },
  { number: "1400+", label: "Years of History" }
];

const ArabicImportance = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Importance of Learning Arabic Language
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Arabic is not just a language—it's the key to understanding Islam, connecting with the global Muslim community, and accessing centuries of knowledge and wisdom.
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4 shadow-islamic">
                <span className="text-2xl font-bold text-white">{index + 1}</span>
              </div>
              <div className="text-3xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Benefits Grid */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">Why Learn Arabic?</h3>
            <div className="space-y-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="flex items-start space-x-4 group">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-smooth">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-smooth">
                        {benefit.title}
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <Button size="lg" className="group">
                Start Learning Arabic
                <MessageCircle className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
              </Button>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-8">
            {/* Arabic Quote */}
            <div className="bg-card rounded-xl p-8 shadow-soft border">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-4 font-arabic">
                  تَعَلَّمُوا الْعَرَبِيَّةَ
                </div>
                <p className="text-lg text-muted-foreground mb-4 italic">
                  "Learn Arabic"
                </p>
                <p className="text-sm text-muted-foreground">
                  Arabic opens the door to understanding the Quran, Hadith, and the rich tradition of Islamic scholarship.
                </p>
              </div>
            </div>

            {/* Learning Path */}
            <div className="bg-card rounded-xl p-8 shadow-soft border">
              <h4 className="text-xl font-bold text-foreground mb-6">Our Arabic Learning Path</h4>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    1
                  </div>
                  <span className="text-foreground">Arabic Alphabet & Basic Reading</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    2
                  </div>
                  <span className="text-foreground">Grammar Foundations (Nahw & Sarf)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                    3
                  </div>
                  <span className="text-foreground">Vocabulary Building & Conversation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary text-foreground text-white rounded-full flex items-center justify-center text-sm font-bold">
                    4
                  </div>
                  <span className="text-foreground">Advanced Reading & Classical Texts</span>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="soft-gradient rounded-xl p-6 text-center">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="font-bold text-foreground mb-2">Join 85+ Arabic Students</h4>
              <p className="text-sm text-muted-foreground">
                Start your Arabic journey with expert teachers and proven curriculum
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArabicImportance;