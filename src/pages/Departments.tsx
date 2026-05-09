import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, BookOpen, Clock, Globe, Heart, Users } from 'lucide-react';

const departments = [
  {
    id: 1,
    name: "Department of Quranic Studies",
    description: "Dedicated to the teaching, memorization, and understanding of the Holy Quran with proper Tajweed and recitation techniques.",
    icon: BookOpen,
    head: "Sheikh Ahmad Ibn Yusuf",
    courses: ["Quran Recitation", "Tajweed Mastery", "Hifz Program", "Quranic Tafseer"],
    students: 280,
    teachers: 8,
    programs: [
      {
        name: "Basic Quran Reading",
        duration: "3-6 months",
        description: "Learn to read Quran with basic Tajweed rules"
      },
      {
        name: "Advanced Tajweed",
        duration: "6-12 months", 
        description: "Master all Tajweed rules and beautiful recitation"
      },
      {
        name: "Hifz (Memorization)",
        duration: "2-4 years",
        description: "Complete Quran memorization with revision system"
      }
    ],
    facilities: ["Audio Recording Studio", "Digital Quran Library", "Individual Practice Rooms", "Group Recitation Hall"]
  },
  {
    id: 2,
    name: "Department of Arabic Language",
    description: "Comprehensive Arabic language education from beginner to advanced levels, including classical and modern Arabic.",
    icon: Globe,
    head: "Ustadha Khadijah Al-Andalusi",
    courses: ["Arabic Grammar", "Conversation", "Classical Literature", "Modern Arabic"],
    students: 195,
    teachers: 6,
    programs: [
      {
        name: "Arabic Foundation",
        duration: "4-6 months",
        description: "Master Arabic alphabet, basic grammar and vocabulary"
      },
      {
        name: "Intermediate Arabic",
        duration: "6-8 months",
        description: "Advanced grammar, conversation and text comprehension"
      },
      {
        name: "Classical Arabic",
        duration: "8-12 months",
        description: "Study classical texts and advanced literature"
      }
    ],
    facilities: ["Language Laboratory", "Arabic Library", "Conversation Lounges", "Digital Learning Center"]
  },
  {
    id: 3,
    name: "Department of Islamic Studies",
    description: "Comprehensive study of Islamic theology, jurisprudence, history, and ethics based on Quran and authentic Sunnah.",
    icon: Award,
    head: "Dr. Muhammad Al-Ghazali",
    courses: ["Aqeedah", "Fiqh", "Islamic History", "Hadith Studies"],
    students: 165,
    teachers: 5,
    programs: [
      {
        name: "Islamic Foundations",
        duration: "4-6 months",
        description: "Basic Islamic beliefs, practices and history"
      },
      {
        name: "Islamic Jurisprudence",
        duration: "8-10 months",
        description: "Detailed study of Islamic law and its applications"
      },
      {
        name: "Advanced Islamic Studies",
        duration: "12+ months",
        description: "Scholarly level study of Islamic sciences"
      }
    ],
    facilities: ["Islamic Library", "Research Center", "Seminar Rooms", "Digital Archive"]
  },
  {
    id: 4,
    name: "Department of Family Education",
    description: "Specialized programs for families, children, and new Muslims to learn Islam in supportive, welcoming environments.",
    icon: Heart,
    head: "Ustadh Omar Ibn Malik",
    courses: ["Islamic Parenting", "Children's Programs", "New Muslim Support", "Family Values"],
    students: 120,
    teachers: 4,
    programs: [
      {
        name: "Family Islamic Education",
        duration: "Ongoing",
        description: "Learn Islam together as a family unit"
      },
      {
        name: "Children's Islamic Program",
        duration: "Age-appropriate",
        description: "Fun and engaging Islamic education for kids"
      },
      {
        name: "New Muslim Journey",
        duration: "6-12 months",
        description: "Comprehensive support for new Muslims"
      }
    ],
    facilities: ["Family Learning Rooms", "Children's Activity Center", "Counseling Office", "Community Hall"]
  },
  {
    id: 5,
    name: "Department of Women's Studies",
    description: "Specialized Islamic education programs designed specifically for women, covering all aspects of Islamic knowledge and spiritual development.",
    icon: Users,
    head: "Dr. Fatima Al-Zahra",
    courses: ["Women in Islam", "Islamic Psychology", "Spiritual Development", "Hadith Studies"],
    students: 145,
    teachers: 4,
    programs: [
      {
        name: "Women's Islamic Studies",
        duration: "6-9 months",
        description: "Comprehensive Islamic education for women"
      },
      {
        name: "Islamic Psychology",
        duration: "4-6 months",
        description: "Mental health and spirituality in Islam"
      },
      {
        name: "Mothers' Circle",
        duration: "Ongoing",
        description: "Support and education for Muslim mothers"
      }
    ],
    facilities: ["Women's Learning Center", "Counseling Rooms", "Mother's Lounge", "Private Study Areas"]
  }
];

const Departments = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold  mb-6">
            Our Departments
          </h1>
          <p className="text-xl  max-w-3xl mx-auto">
            Markazus Suffah Academy is organized into specialized departments, 
            each dedicated to excellence in different aspects of Islamic education and spiritual development.
          </p>
        </div>
      </section>

      {/* Departments Overview Stats */}
      <section className="py-12 soft-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">5</div>
              <div className="text-muted-foreground">Specialized Departments</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">27</div>
              <div className="text-muted-foreground">Expert Teachers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">905</div>
              <div className="text-muted-foreground">Active Students</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Course Programs</div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments List */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {departments.map((dept, index) => {
              const Icon = dept.icon;
              return (
                <div
                  key={dept.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                  }`}
                >
                  {/* Department Info */}
                  <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="w-16 h-16 hero-gradient rounded-xl flex items-center justify-center shadow-islamic">
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                          {dept.name}
                        </h2>
                        <p className="text-primary font-medium">Head: {dept.head}</p>
                      </div>
                    </div>

                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      {dept.description}
                    </p>

                    {/* Department Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center p-4 bg-card rounded-lg border">
                        <div className="text-2xl font-bold text-primary mb-1">{dept.students}</div>
                        <div className="text-sm text-muted-foreground">Students</div>
                      </div>
                      <div className="text-center p-4 bg-card rounded-lg border">
                        <div className="text-2xl font-bold text-primary mb-1">{dept.teachers}</div>
                        <div className="text-sm text-muted-foreground">Teachers</div>
                      </div>
                      <div className="text-center p-4 bg-card rounded-lg border">
                        <div className="text-2xl font-bold text-primary mb-1">{dept.courses.length}</div>
                        <div className="text-sm text-muted-foreground">Courses</div>
                      </div>
                    </div>

                    {/* Main Courses */}
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-3">Main Courses:</h4>
                      <div className="flex flex-wrap gap-2">
                        {dept.courses.map((course, courseIndex) => (
                          <span
                            key={courseIndex}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Button  size="lg" className="group">
                      Explore Department
                      <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>

                  {/* Department Programs & Facilities */}
                  <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                    <div className="bg-card rounded-xl p-8 shadow-soft border">
                      {/* Programs */}
                      <h3 className="text-xl font-bold text-foreground mb-6">Program Tracks</h3>
                      <div className="space-y-4 mb-8">
                        {dept.programs.map((program, progIndex) => (
                          <div key={progIndex} className="border-l-4 border-primary pl-4">
                            <div className="flex items-center justify-between mb-1">
                              <h4 className="font-semibold text-foreground">{program.name}</h4>
                              <div className="flex items-center text-sm text-muted-foreground">
                                <Clock className="h-4 w-4 mr-1" />
                                {program.duration}
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground">{program.description}</p>
                          </div>
                        ))}
                      </div>

                      {/* Facilities */}
                      <h4 className="font-semibold text-foreground mb-4">Department Facilities</h4>
                      <ul className="space-y-2">
                        {dept.facilities.map((facility, facilityIndex) => (
                          <li key={facilityIndex} className="flex items-center text-sm">
                            <div className="w-2 h-2 bg-academy-green rounded-full mr-3"></div>
                            <span className="text-muted-foreground">{facility}</span>
                          </li>
                        ))}
                      </ul>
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
            Choose Your Learning Path
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Each department offers a unique pathway to deepen your Islamic knowledge and spiritual growth. 
            Find the department that matches your learning goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="xl">
              Schedule Department Tour
            </Button>
            <Button variant="outline" size="xl">
              Speak with Advisor
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Departments;