import CourseDetailsModal from "@/components/CourseDetailsModal";
import Footer from "@/components/Footer";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Award, BookOpen, Clock, Globe, Heart, Users } from "lucide-react";
import { useState } from "react";

const courses = [
  {
    id: 1,
    title: "Quran Recitation & Tajweed",
    description:
      "Master the art of Quranic recitation with proper pronunciation, melody, and Tajweed rules. Learn from certified Qaris with Ijazah.",
    level: "All Levels",
    duration: "6-12 months",
    students: 120,
    rating: 4.9,
    price: "$60/month",
    features: [
      "Proper Tajweed Rules",
      "Beautiful Recitation",
      "Individual Attention",
      "Certified Instructors",
    ],
    icon: BookOpen,
  },
  {
    id: 2,
    title: "Arabic Language Foundation",
    description:
      "Comprehensive Arabic language program from alphabet to conversational level. Learn grammar, vocabulary, and classical Arabic texts.",
    level: "Beginner",
    duration: "4-8 months",
    students: 85,
    rating: 4.8,
    price: "$55/month",
    features: [
      "Arabic Alphabet",
      "Grammar & Syntax",
      "Vocabulary Building",
      "Conversation Practice",
    ],
    icon: Globe,
  },
  {
    id: 3,
    title: "Islamic Studies Comprehensive",
    description:
      "Deep study of Islamic theology, jurisprudence, history, and ethics. Understanding Islam holistically with authentic sources.",
    level: "Intermediate",
    duration: "8-10 months",
    students: 95,
    rating: 4.9,
    price: "$65/month",
    features: [
      "Aqeedah (Theology)",
      "Fiqh (Jurisprudence)",
      "Islamic History",
      "Ethics & Morals",
    ],
    icon: Award,
  },
  {
    id: 4,
    title: "Hifz Program (Quran Memorization)",
    description:
      "Complete Quran memorization program with revision techniques and spiritual development. Full support for Hafiz journey.",
    level: "Dedicated Students",
    duration: "2-4 years",
    students: 45,
    rating: 5.0,
    price: "$80/month",
    features: [
      "Complete Memorization",
      "Revision Techniques",
      "Spiritual Guidance",
      "Progress Tracking",
    ],
    icon: Heart,
  },
  {
    id: 5,
    title: "Advanced Arabic Literature",
    description:
      "Study classical Arabic poetry, prose, and literature. Explore the beauty of Arabic language through literary masterpieces.",
    level: "Advanced",
    duration: "6 months",
    students: 35,
    rating: 4.7,
    price: "$70/month",
    features: [
      "Classical Poetry",
      "Arabic Prose",
      "Literary Analysis",
      "Cultural Context",
    ],
    icon: BookOpen,
  },
  {
    id: 6,
    title: "Family Islamic Education",
    description:
      "Special program for families to learn together. Islamic values, parenting, and creating Islamic environment at home.",
    level: "All Ages",
    duration: "Ongoing",
    students: 60,
    rating: 4.8,
    price: "$45/month",
    features: [
      "Family Classes",
      "Parenting Guidance",
      "Children Activities",
      "Home Environment",
    ],
    icon: Users,
  },
];

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleCourseClick = (course) => {
    setSelectedCourse(course);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedCourse(null);
  };
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="py-10  ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold  mb-6">Our Courses</h1>
          <p className="text-xl  max-w-3xl mx-auto">
            Discover comprehensive Islamic education programs designed to
            nurture both mind and spirit. Choose from our diverse range of
            courses taught by qualified Islamic scholars.
          </p>
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => {
              const Icon = course.icon;
              return (
                <div
                  key={course.id}
                  className="bg-card rounded-xl shadow-soft hover:shadow-medium hover-lift transition-smooth border overflow-hidden"
                >
                  {/* Course Header */}
                  <div className="p-6 pb-0">
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg flex items-center justify-center">
                        <Icon className="h-12 w-12 text-primary" />
                      </div>
                      {/* <div className="flex items-center text-academy-gold">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="ml-1 text-sm font-medium text-foreground">
                          {course.rating}
                        </span>
                      </div> */}
                    </div>

                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium">
                      {course.level}
                    </span>
                  </div>

                  {/* Course Content */}
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-foreground mb-3">
                      {course.title}
                    </h3>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {course.description}
                    </p>

                    {/* Course Stats */}
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {course.duration}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {course.students} students
                      </div>
                    </div>

                    {/* Features */}
                    <div className="mb-6">
                      <ul className="space-y-2">
                        {course.features.slice(0, 3).map((feature, index) => (
                          <li key={index} className="flex items-center text-sm">
                            <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                            <span className="text-muted-foreground">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price & Action */}
                    <div className="flex items-center justify-between">
                      {/* <div className="text-2xl font-bold text-primary">{course.price}</div> */}
                      <Button
                        onClick={() => handleCourseClick(course)}
                        size="sm"
                      >
                        Learn More
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 soft-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Ready to Start Your Islamic Education Journey?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join hundreds of students who have transformed their lives through
            authentic Islamic education.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl">
              Get Started Today
            </Button>
            <Button variant="outline" size="xl">
              Schedule Consultation
            </Button>
          </div>
        </div>
        <CourseDetailsModal
          course={selectedCourse}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      </section>

      <Footer />
    </div>
  );
};

export default Courses;
