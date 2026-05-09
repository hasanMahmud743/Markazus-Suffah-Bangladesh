import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Star,
  Users,
} from "lucide-react";

interface Course {
  title: string;
  description: string;
  features: string[];
  duration: string;
  level: string;
  icon: any;
  detailedDescription?: string;
  syllabus?: string[];
  instructor?: {
    name: string;
    qualification: string;
    experience: string;
  };
  prerequisites?: string[];
  bannerImage?: string;
}

interface CourseDetailsModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
}

const CourseDetailsModal = ({
  course,
  isOpen,
  onClose,
}: CourseDetailsModalProps) => {
  if (!course) return null;

  const defaultInstructor = {
    name: "Dr. Ahmed Al-Mahmoud",
    qualification: "PhD in Islamic Studies",
    experience: "15+ years teaching experience",
  };

  const defaultSyllabus =
    course.title === "Quranic Studies"
      ? [
          "Introduction to Quranic Sciences",
          "Arabic Alphabet and Pronunciation",
          "Tajweed Rules and Application",
          "Memorization Techniques",
          "Understanding Quranic Verses",
          "Tafsir and Commentary",
          "Practical Application in Daily Life",
        ]
      : course.title === "Arabic Language"
        ? [
            "Arabic Alphabet and Writing System",
            "Basic Grammar and Sentence Structure",
            "Essential Vocabulary Building",
            "Conversation Practice",
            "Reading Comprehension",
            "Arabic Literature Introduction",
            "Advanced Grammar and Syntax",
          ]
        : course.title === "Islamic History"
          ? [
              "Pre-Islamic Arabia",
              "The Life of Prophet Muhammad (PBUH)",
              "The Four Rightly-Guided Caliphs",
              "Umayyad and Abbasid Dynasties",
              "Islamic Golden Age",
              "Medieval Islamic Civilizations",
              "Modern Islamic World",
            ]
          : [
              "Introduction to Islamic Jurisprudence",
              "Sources of Islamic Law",
              "Principles of Fiqh",
              "Worship and Rituals",
              "Family Law in Islam",
              "Commercial Transactions",
              "Contemporary Fiqh Issues",
            ];

  const defaultPrerequisites =
    course.level === "Beginner" || course.level === "All Levels"
      ? ["Basic reading ability", "Interest in Islamic studies"]
      : course.level === "Intermediate"
        ? ["Basic Arabic knowledge", "Completion of foundation courses"]
        : [
            "Intermediate Arabic proficiency",
            "Previous Islamic studies background",
          ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto no-scrollbar   p-0">
        {/* Header Banner */}
        <div className="relative h-48 bg-gradient-to-r from-primary to-primary-variant overflow-hidden">
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative h-full flex items-center justify-center">
            <div className="text-center text-white">
              <course.icon className="w-16 h-16 mx-auto mb-4 opacity-90" />
              <DialogTitle className="text-3xl font-bold mb-2">
                {course.title}
              </DialogTitle>
              <Badge
                variant="secondary"
                className="bg-white/20 text-white border-white/30"
              >
                {course.level}
              </Badge>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Course Overview */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              Course Overview
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {course.detailedDescription ||
                course.description +
                  " This comprehensive program is designed to provide students with deep understanding and practical knowledge that can be applied in their daily lives. Our experienced instructors use modern teaching methods combined with traditional Islamic scholarship to ensure effective learning."}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Clock className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-card-foreground">Duration</p>
                  <p className="text-sm text-muted-foreground">
                    {course.duration}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Users className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-card-foreground">Class Size</p>
                  <p className="text-sm text-muted-foreground">
                    15-20 students
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-card rounded-lg border border-border">
                <Calendar className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium text-card-foreground">Schedule</p>
                  <p className="text-sm text-muted-foreground">
                    Flexible timing
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          {/* Course Syllabus */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              Course Syllabus
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {(course.syllabus || defaultSyllabus).map((module, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-card rounded-lg border border-border"
                >
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-sm text-card-foreground">{module}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          {/* What You'll Learn */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              What You'll Learn
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {course.features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Star className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator className="my-8" />

          {/* Instructor */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              Instructor
            </h3>
            <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-card-foreground">
                  {(course.instructor || defaultInstructor).name}
                </h4>
                <p className="text-sm text-muted-foreground mb-1">
                  {(course.instructor || defaultInstructor).qualification}
                </p>
                <p className="text-sm text-muted-foreground">
                  {(course.instructor || defaultInstructor).experience}
                </p>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          {/* Prerequisites */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-foreground">
              Prerequisites
            </h3>
            <div className="space-y-2">
              {(course.prerequisites || defaultPrerequisites).map(
                (prereq, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{prereq}</span>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={() => {
                const whatsappNumber = "+1234567890"; // Dummy WhatsApp number
                const message = `Hi! I'm interested in enrolling in the ${course.title} course. Could you please provide more information?`;
                const whatsappUrl = `https://wa.me/${whatsappNumber.replace("+", "")}?text=${encodeURIComponent(message)}`;
                window.open(whatsappUrl, "_blank");
              }}
            >
              Enroll Now
            </Button>
            <Button variant="outline" className="flex-1">
              Contact for More Info
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CourseDetailsModal;
