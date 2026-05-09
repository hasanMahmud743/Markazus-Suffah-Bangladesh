import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { Award, BookOpen, Mail, MapPin, Star, Users } from 'lucide-react';

const teachers = [
  {
    id: 1,
    name: "Sheikh Ahmad Ibn Yusuf",
    title: "Senior Quran Instructor",
    subjects: ["Quran Recitation", "Tajweed", "Quranic Studies"],
    bio: "Sheikh Ahmad has over 15 years of experience teaching Quran and holds Ijazah in multiple Qira'at. He studied at Al-Azhar University and has taught students from around the world.",
    location: "Cairo, Egypt",
    experience: "15+ years",
    students: "500+",
    rating: 5.0,
    email: "sheikh.ahmad@markazussuffah.edu",
    specializations: ["Hafs recitation", "Warsh recitation", "Tajweed mastery", "Quran memorization"],
    education: ["Al-Azhar University - Quran Studies", "Institute of Qira'at - Multiple certifications"]
  },
  {
    id: 2,
    name: "Ustadha Khadijah Al-Andalusi",
    title: "Arabic Language Professor",
    subjects: ["Arabic Grammar", "Classical Arabic", "Arabic Literature"],
    bio: "Ustadha Khadijah is a native Arabic speaker from Morocco with a PhD in Arabic Literature. She specializes in making Arabic accessible to non-native speakers.",
    location: "Fes, Morocco",
    experience: "12+ years",
    students: "300+",
    rating: 4.9,
    email: "ustadha.khadijah@markazussuffah.edu",
    specializations: ["Classical Arabic", "Arabic Poetry", "Grammar (Nahw & Sarf)", "Conversation"],
    education: ["University of Al Quaraouiyine - PhD Arabic Literature", "Sorbonne University - Linguistics"]
  },
  {
    id: 3,
    name: "Dr. Muhammad Al-Ghazali",
    title: "Islamic Studies Scholar",
    subjects: ["Aqeedah", "Fiqh", "Islamic History", "Hadith Studies"],
    bio: "Dr. Al-Ghazali holds a doctorate in Islamic Studies and has authored several books on Islamic jurisprudence. He brings deep scholarly knowledge to practical Islamic education.",
    location: "Medina, Saudi Arabia",
    experience: "20+ years",
    students: "400+",
    rating: 4.9,
    email: "dr.alghazali@markazussuffah.edu",
    specializations: ["Hanafi Fiqh", "Aqeedah At-Tahawiyyah", "Hadith Sciences", "Islamic Ethics"],
    education: ["Islamic University of Medina - PhD Islamic Studies", "Dar al-Hadith al-Hasaniyyah - Hadith Studies"]
  },
  {
    id: 4,
    name: "Hafizah Aisha Boutros",
    title: "Hifz Program Director",
    subjects: ["Quran Memorization", "Revision Techniques", "Spiritual Development"],
    bio: "Hafizah Aisha completed her Hifz at age 14 and has been teaching memorization for over 10 years. She specializes in helping students build strong memorization habits.",
    location: "Damascus, Syria",
    experience: "10+ years",
    students: "150+",
    rating: 5.0,
    email: "hafizah.aisha@markazussuffah.edu",
    specializations: ["Quran Memorization", "Revision Systems", "Student Motivation", "Memory Techniques"],
    education: ["Institute of Quran Memorization - Ijazah", "University of Damascus - Islamic Education"]
  },
  {
    id: 5,
    name: "Ustadh Omar Ibn Malik",
    title: "Family Education Coordinator",
    subjects: ["Islamic Parenting", "Family Values", "Children's Islamic Education"],
    bio: "Ustadh Omar specializes in family Islamic education and has developed innovative programs for teaching Islam to families and children in modern contexts.",
    location: "London, UK",
    experience: "8+ years",
    students: "200+",
    rating: 4.8,
    email: "ustadh.omar@markazussuffah.edu",
    specializations: ["Islamic Parenting", "Children's Programs", "Family Counseling", "Modern Islamic Education"],
    education: ["University of Birmingham - Islamic Studies", "Institute of Education - Child Development"]
  },
  {
    id: 6,
    name: "Dr. Fatima Al-Zahra",
    title: "Women's Islamic Education",
    subjects: ["Women in Islam", "Islamic Psychology", "Spiritual Development"],
    bio: "Dr. Fatima focuses on women's Islamic education and spiritual development. She holds a PhD in Islamic Psychology and counsels Muslim women worldwide.",
    location: "Istanbul, Turkey",
    experience: "14+ years",
    students: "350+",
    rating: 4.9,
    email: "dr.fatima@markazussuffah.edu",
    specializations: ["Women's Fiqh", "Islamic Psychology", "Spiritual Counseling", "Family Dynamics"],
    education: ["Istanbul University - PhD Islamic Psychology", "Al-Azhar University - Islamic Studies"]
  }
];

const Teachers = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="py-10 soft-gradient ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold  mb-6">
            Our Qualified Teachers
          </h1>
          <p className="text-xl  max-w-3xl mx-auto">
            Learn from experienced Islamic scholars and educators who bring authenticity, 
            wisdom, and dedication to every lesson. Our teachers are certified and committed to your success.
          </p>
        </div>
      </section>

      {/* Teachers Grid */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-card rounded-xl shadow-soft hover:shadow-medium hover-lift transition-smooth border overflow-hidden"
              >
                <div className="p-8">
                  {/* Teacher Header */}
                  <div className="flex items-start space-x-6 mb-6">
                    {/* Avatar */}
                    <div className="w-20 h-20 hero-gradient rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0 shadow-islamic">
                      {teacher.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    
                    {/* Basic Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-xl font-bold text-foreground mb-1">
                        {teacher.name}
                      </h3>
                      <p className="text-primary font-semibold mb-2">{teacher.title}</p>
                      
                      {/* Rating */}
                      <div className="flex items-center space-x-2 mb-3">
                        <div className="flex items-center">
                          <Star className="h-4 w-4 fill-academy-gold text-academy-gold" />
                          <span className="ml-1 text-sm font-medium text-foreground">
                            {teacher.rating}
                          </span>
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-1" />
                          <span className="text-sm">{teacher.location}</span>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Award className="h-4 w-4 mr-1" />
                          {teacher.experience}
                        </div>
                        <div className="flex items-center">
                          <Users className="h-4 w-4 mr-1" />
                          {teacher.students} taught
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Subjects */}
                  <div className="mb-4">
                    <h4 className="font-semibold text-foreground mb-2">Teaching Subjects:</h4>
                    <div className="flex flex-wrap gap-2">
                      {teacher.subjects.map((subject, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Bio */}
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {teacher.bio}
                  </p>

                  {/* Specializations */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Specializations:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {teacher.specializations.map((spec, index) => (
                        <div key={index} className="flex items-center text-sm">
                          <div className="w-2 h-2 bg-academy-green rounded-full mr-2"></div>
                          <span className="text-muted-foreground">{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Education:</h4>
                    <ul className="space-y-1">
                      {teacher.education.map((edu, index) => (
                        <li key={index} className="flex items-start text-sm">
                          <BookOpen className="h-4 w-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{edu}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Contact */}
                  <div className="flex items-center justify-between pt-6 border-t">
                    <a
                      href={`mailto:${teacher.email}`}
                      className="flex items-center text-primary hover:text-primary/80 transition-smooth"
                    >
                      <Mail className="h-4 w-4 mr-2" />
                      <span className="text-sm">Contact Teacher</span>
                    </a>
                    <button className="px-4 py-2 bg-primary text-white rounded-md hover:bg-academy-green/90 transition-smooth text-sm font-medium">
                      View Schedule
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 soft-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Learn from the Best Islamic Educators
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Our teachers combine traditional Islamic scholarship with modern teaching methods 
            to provide the best learning experience.
          </p>
          <button className="px-8 py-4 hero-gradient text-white rounded-lg font-semibold shadow-islamic hover:shadow-medium transition-smooth">
            Meet Our Teachers in Person
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Teachers;