import heroImage from "@/assets/Hero-Islamic-Academy.jpg";
import { Button } from "@/components/ui/button";
import { ArrowRight, Award, Star, Users } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.55)), url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Islamic Pattern Overlay */}
      <div className="absolute inset-0 islamic-pattern opacity-10 z-10" />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Greeting */}
          <div className="mb-8">
            <p className="text-white/90 text-lg md:text-xl mb-2">
              بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
            </p>
            <p className="text-white/80 text-sm md:text-base">
              In the name of Allah, the Most Gracious, the Most Merciful
            </p>
          </div>

          {/* Main Headline */}
          <div>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold hind-siliguri-bold text-white mb-2 leading-tight">
              মারকাজুস সুফফাহ
              <span className="block text-3xl md:text-5xl lg:text-7xl text-academy-gold mt-6">
                বাংলাদেশ
              </span>
            </h1>
            <p className="text-2xl md:text-2xl lg:text-3xl text-right mb-4  hind-siliguri text-white  ">
              -ইলমের ভুবনে, আহলে হক্বের সোহবতে
            </p>
          </div>

          {/* Tagline */}
          <p
            className="text-xl md:text-xl text-white/90 mb-6 hind-siliguri max-w-4xl text-justify
 "
          >
            “মারকাযুস সুফফাহ একাডেমি” শিক্ষার্থীদের শুধু ইলম শেখায় না, বরং নবী
            ﷺ এর আদর্শ অনুসারে “সোহবত” এবং আধ্যাত্মিক শিক্ষা দেয়। এখানে কোনো
            সাধারণ বা গতানুগতিক কোর্সের ধারার সীমাবদ্ধতা নেই—প্রত্যেকটি পাঠ,
            আলোচনার মাধ্যমে শিক্ষার্থীরা জীবনের নৈতিকতা, চরিত্র ও দ্বীনি
            মূল্যবোধের সঙ্গে যুক্ত হয়।
          </p>

          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-8 mb-12">
            <div className="flex items-center space-x-2 text-white">
              <Users className="h-5 w-5 text-academy-gold" />
              <span className="font-semibold">500+ Students</span>
            </div>
            <div className="flex items-center space-x-2 text-white">
              <Award className="h-5 w-5 text-academy-gold" />
              <span className="font-semibold">Certified Teachers</span>
            </div>
            <div className="flex items-center space-x-2 text-white">
              <Star className="h-5 w-5 text-academy-gold" />
              <span className="font-semibold">Excellence in Education</span>
            </div>
          </div>

          {/* Call to Action */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="xl"
              className="group bg-academy-gold hover:bg-academy-gold"
            >
              Start Your Journey
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1  transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="bg-white/10 border-white/30 text-white hover:bg-white/20"
            >
              Explore Courses
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/90 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
