import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: "What age groups do you accept?",
    answer: "We welcome students of all ages, from young children (5+) to adults. Our programs are designed to accommodate different age groups with appropriate teaching methods and materials. We have special classes for children, teenagers, and adults, ensuring everyone learns at their own pace."
  },
  {
    question: "Do I need any prior knowledge of Arabic to join?",
    answer: "Not at all! We have programs for complete beginners as well as advanced students. Our Arabic Foundation course starts from the very basics, including the Arabic alphabet. We assess each student's level and place them in the appropriate class."
  },
  {
    question: "Are the classes held online or in-person?",
    answer: "We offer both online and in-person classes to accommodate different preferences and circumstances. Our online classes use interactive tools and maintain the same quality as in-person instruction. You can choose the format that works best for you."
  },
  {
    question: "What qualifications do your teachers have?",
    answer: "All our teachers are certified Islamic scholars with years of experience in teaching Quran, Arabic, and Islamic studies. Many hold degrees from prestigious Islamic universities and have Ijazah (certification) in Quran recitation and Islamic sciences."
  },
  {
    question: "How long does it typically take to complete a course?",
    answer: "Course duration varies depending on the program and your learning pace. Our Quran courses typically take 6-12 months, Arabic Foundation is 4-6 months, and Islamic Studies courses are 6-8 months. We also offer intensive programs for faster completion."
  },
  {
    question: "Do you provide certificates upon completion?",
    answer: "Yes, we provide certificates of completion for all our courses. These certificates are recognized and can be valuable for further Islamic education. Students who complete advanced programs may also receive Ijazah in specific subjects."
  },
  {
    question: "What is your fee structure?",
    answer: "We strive to make Islamic education accessible to all. Our fees are competitive and we offer various payment plans. We also provide scholarships and financial assistance for those who need it. Please contact us for detailed fee information."
  },
  {
    question: "Can I take multiple courses simultaneously?",
    answer: "Yes, many students take multiple courses. For example, you can study Quran recitation alongside Arabic language classes. We'll help you create a schedule that works for you without overwhelming your learning capacity."
  }
];

const FAQ = () => {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-6 shadow-islamic">
            <HelpCircle className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-muted-foreground">
            Find answers to common questions about our Islamic education programs
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-card  rounded-xl shadow-soft border overflow-hidden">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b m-2 last:border-b-0">
                <AccordionTrigger className="px-6 py-4  hover:bg-primary/5 text-left font-semibold text-foreground hover:text-primary transition-smooth">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4 text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-12">
          <div className="soft-gradient rounded-xl p-8">
            <h3 className="text-xl font-bold text-foreground mb-4">
              Still Have Questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our friendly staff is here to help you with any additional questions about our programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:info@markazussuffah.edu"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-smooth"
              >
                Email Us
              </a>
              <a 
                href="tel:+1234567890"
                className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-md font-medium hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;