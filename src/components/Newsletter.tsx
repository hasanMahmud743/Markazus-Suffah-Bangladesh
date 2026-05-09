import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, Send, CheckCircle, Facebook, Twitter, Instagram, Youtube } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      toast({
        title: "Successfully Subscribed!",
        description: "Thank you for joining our community. You'll receive updates about our programs and events.",
      });
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook', color: 'hover:text-[#1877F2]' },
    { icon: Instagram, href: '#', label: 'Instagram', color: 'hover:text-[#E4405F]' },
    { icon: Twitter, href: '#', label: 'Twitter', color: 'hover:text-[#1DA1F2]' },
    { icon: Youtube, href: '#', label: 'YouTube', color: 'hover:text-[#FF0000]' }
  ];

  return (
    <section className="py-20 hero-gradient ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-islamic">
            <Mail className="h-8 w-8 text-white" />
          </div>

          {/* Header */}
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Stay In Touch
          </h2>
          <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive updates about new courses, Islamic events, 
            and inspiring content from Markazus Suffah Academy.
          </p>

          {/* Newsletter Form */}
          <form onSubmit={handleSubmit} className="mb-12">
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:bg-white/30"
                required
              />
              <Button 
                type="submit" 
              
                
                disabled={isSubscribed}
                className="min-w-fit"
              >
                {isSubscribed ? (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Subscribed!
                  </>
                ) : (
                  <>
                    <Send className="mr-2 h-5 w-5" />
                    Subscribe
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Social Media */}
          <div className="border-t border-white/20 pt-12">
            <h3 className="text-xl font-semibold text-white mb-6">
              Follow Us on Social Media
            </h3>
            <div className="flex justify-center space-x-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.label}
                    className={`w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-white transition-all duration-300 hover:bg-white/30 hover:scale-110 ${social.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </a>
                );
              })}
            </div>
            <p className="text-white/80 mt-6 text-sm">
              Join thousands of students and families in our online community
            </p>
          </div>

          {/* Community Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 pt-12 border-t border-white/20">
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">500+</div>
              <div className="text-white/90 text-sm">Newsletter Subscribers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">1.2K</div>
              <div className="text-white/90 text-sm">Facebook Followers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">850</div>
              <div className="text-white/90 text-sm">Instagram Followers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white mb-2">25+</div>
              <div className="text-white/90 text-sm">Educational Videos</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;