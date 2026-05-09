import { Button } from '@/components/ui/button';
import { ArrowRight, Clock, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

const courses = [
  {
    id: 1,
    title: "Quran Recitation & Tajweed",
    description: "Master the art of Quranic recitation with proper pronunciation and beautiful melody.",
    level: "Beginner to Advanced",
    url:'https://images.unsplash.com/photo-1596125160970-6f02eeba00d3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    duration: "6 months",
    students: 120,
    rating: 4.9,
    image: "/api/placeholder/400/250"
  },
  {
    id: 2,
    title: "Arabic Language Foundation",
    description: "Learn Arabic from basics to conversational level with comprehensive grammar.",
    level: "Beginner",
    duration: "4 months",
    url:'https://images.unsplash.com/photo-1630962070948-bad32b566669?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    students: 85,
    rating: 4.8,
    image: "/api/placeholder/400/250"
  },
  {
    id: 3,
    title: "Islamic Studies",
    description: "Comprehensive study of Islamic theology, jurisprudence, and history.",
    level: "Intermediate",
    duration: "8 months",
    url:'https://images.unsplash.com/photo-1712249239051-4e41ca57acb8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    students: 95,
    rating: 4.9,
    image: "/api/placeholder/400/250"
  }
];

const CoursesPreview = () => {
  return (
    <section className="pb-10 soft-gradient">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Courses
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Explore our comprehensive Islamic education programs designed to nurture both mind and spirit
          </p>
          <Link to="/courses">
            <Button variant="outline" size="lg">
              View All Courses
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-medium hover-lift transition-smooth border"
            >
              {/* Course Image */}
              <div
                className="h-48 flex items-center justify-center bg-cover bg-center bg-no-repeat relative rounded-top-2xl shadow-lg"
                style={{
                   backgroundImage: `url(${course.url})`
                }}
              >
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-10 rounded-top-2xl"></div>

                {/* Text Content */}
                {/* <div className="relative text-white text-center p-6">
                  <h4 className="font-semibold text-lg md:text-xl">{course.title}</h4>
                </div> */}
              </div>



              {/* Course Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium">
                    {course.level}
                  </span>
                  {/* <div className="flex items-center text-academy-gold">
                    <Star className="h-4 w-4 fill-current" />
                    <span className="ml-1 text-sm font-medium text-foreground">
                      {course.rating}
                    </span>
                  </div> */}
                </div>

                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {course.title}
                </h3>

                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {course.description}
                </p>

                {/* Course Stats */}
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-6">
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.students} students
                  </div>
                </div>

                <Button className="w-full group">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoursesPreview;