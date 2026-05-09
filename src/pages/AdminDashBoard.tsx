import AddCourseForm from "@/components/forms/AddCourseForm";
import AddStudentForm from "@/components/forms/AddStudentForm";
import AddTeacherForm from "@/components/forms/AddTeacherForm";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    ArrowLeft,
    BookOpen,
    Building2,
    Calendar,
    Download,
    Edit,
    Eye,
    GraduationCap,
    MoreHorizontal,
    Plus,
    Search,
    Trash2,
    TrendingUp,
    Users
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showAddStudent, setShowAddStudent] = useState(false);
  const [showAddTeacher, setShowAddTeacher] = useState(false);
  const [showAddCourse, setShowAddCourse] = useState(false);

  const stats = [
    {
      title: "Total Students",
      value: "1,248",
      change: "+12%",
      trend: "up",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Active Courses",
      value: "24",
      change: "+3",
      trend: "up",
      icon: BookOpen,
      color: "text-green-600"
    },
    {
      title: "Teachers",
      value: "18",
      change: "+2",
      trend: "up",
      icon: GraduationCap,
      color: "text-purple-600"
    },
    {
      title: "Departments",
      value: "6",
      change: "0",
      trend: "neutral",
      icon: Building2,
      color: "text-orange-600"
    }
  ];

  const allStudents = [
    { id: 1, name: "Ahmed Al-Mahmoud", email: "ahmed@email.com", course: "Quranic Studies", status: "Active", joinDate: "2024-01-15" },
    { id: 2, name: "Fatima Hassan", email: "fatima@email.com", course: "Arabic Language", status: "Active", joinDate: "2024-02-20" },
    { id: 3, name: "Omar Abdullah", email: "omar@email.com", course: "Islamic History", status: "Inactive", joinDate: "2024-01-10" },
    { id: 4, name: "Aisha Rahman", email: "aisha@email.com", course: "Islamic Jurisprudence", status: "Active", joinDate: "2024-03-05" },
    { id: 5, name: "Mohammed Ali", email: "mohammed@email.com", course: "Quranic Studies", status: "Active", joinDate: "2024-02-28" }
  ];

  // Filter and search students
  const filteredStudents = allStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.course.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === "all" || student.status.toLowerCase() === filterStatus.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  const courses = [
    { id: 1, name: "Quranic Studies", students: 145, teacher: "Dr. Ahmed Al-Mahmoud", duration: "6-12 months", status: "Active" },
    { id: 2, name: "Arabic Language", students: 89, teacher: "Prof. Sarah Ibrahim", duration: "8-16 months", status: "Active" },
    { id: 3, name: "Islamic History", students: 67, teacher: "Dr. Omar Hassan", duration: "4-8 months", status: "Active" },
    { id: 4, name: "Islamic Jurisprudence", students: 34, teacher: "Sheikh Abdullah", duration: "6-10 months", status: "Active" }
  ];

  const teachers = [
    { id: 1, name: "Dr. Ahmed Al-Mahmoud", email: "dr.ahmed@academy.com", subject: "Quranic Studies", experience: "15 years", status: "Active" },
    { id: 2, name: "Prof. Sarah Ibrahim", email: "prof.sarah@academy.com", subject: "Arabic Language", experience: "12 years", status: "Active" },
    { id: 3, name: "Dr. Omar Hassan", email: "dr.omar@academy.com", subject: "Islamic History", experience: "10 years", status: "Active" },
    { id: 4, name: "Sheikh Abdullah", email: "sheikh@academy.com", subject: "Islamic Jurisprudence", experience: "20 years", status: "Active" }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Modern Header with Gradient */}
      <header className="bg-gradient-to-r from-primary via-primary/95 to-primary-glow text-primary-foreground shadow-soft sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3 sm:gap-4">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => navigate("/")}
                className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Back to Website</span>
                <span className="sm:hidden">Back</span>
              </Button>
              <div className="w-px h-8 bg-primary-foreground/20 hidden sm:block" />
              <div>
                <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-xs sm:text-sm text-primary-foreground/80 hidden sm:block">Markazus Suffah Academy Management</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <Button 
                variant="ghost" 
                size="sm" 
                className="bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground border-primary-foreground/20"
              >
                <Download className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Export</span>
              </Button>
              <Button 
                size="sm" 
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Modern Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="border-2 hover:border-primary/30 hover:shadow-medium transition-all bg-gradient-to-br from-card to-muted/20">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                <CardTitle className="text-xs sm:text-sm font-medium text-muted-foreground uppercase tracking-wide">
                  {stat.title}
                </CardTitle>
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  index === 0 ? 'bg-primary/10' :
                  index === 1 ? 'bg-accent/10' :
                  index === 2 ? 'bg-secondary/30' : 'bg-muted'
                }`}>
                  <stat.icon className={`w-5 h-5 ${
                    index === 0 ? 'text-primary' :
                    index === 1 ? 'text-accent' :
                    index === 2 ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  {stat.trend === 'up' && <TrendingUp className="w-3 h-3 text-primary" />}
                  <span className={stat.trend === 'up' ? 'text-primary' : 'text-muted-foreground'}>
                    {stat.change}
                  </span>
                  <span>from last month</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Modern Tabs */}
        <Tabs defaultValue="students" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto p-1 bg-muted/50">
            <TabsTrigger value="students" className="text-xs sm:text-sm gap-2">
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">Students</span>
              <span className="sm:hidden">Students</span>
            </TabsTrigger>
            <TabsTrigger value="courses" className="text-xs sm:text-sm gap-2">
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">Courses</span>
              <span className="sm:hidden">Courses</span>
            </TabsTrigger>
            <TabsTrigger value="teachers" className="text-xs sm:text-sm gap-2">
              <GraduationCap className="w-4 h-4" />
              <span className="hidden sm:inline">Teachers</span>
              <span className="sm:hidden">Teachers</span>
            </TabsTrigger>
            <TabsTrigger value="reports" className="text-xs sm:text-sm gap-2">
              <TrendingUp className="w-4 h-4" />
              <span className="hidden sm:inline">Reports</span>
              <span className="sm:hidden">Reports</span>
            </TabsTrigger>
          </TabsList>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-4 md:space-y-6">
            <Card>
              <CardHeader>
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <CardTitle>Students Management</CardTitle>
                    <CardDescription>View and manage all enrolled students</CardDescription>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search students..." 
                        className="pl-10 w-full sm:w-64" 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                    </div>
                    <select 
                      className="px-3 py-2 border border-border rounded-md text-sm bg-background"
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    <Button onClick={() => setShowAddStudent(true)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Add Student
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="text-left p-4 font-medium">Name</th>
                          <th className="text-left p-4 font-medium">Email</th>
                          <th className="text-left p-4 font-medium">Course</th>
                          <th className="text-left p-4 font-medium">Status</th>
                          <th className="text-left p-4 font-medium">Join Date</th>
                          <th className="text-left p-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredStudents.map((student) => (
                          <tr key={student.id} className="border-b hover:bg-muted/20">
                            <td className="p-4 font-medium">{student.name}</td>
                            <td className="p-4 text-muted-foreground">{student.email}</td>
                            <td className="p-4">{student.course}</td>
                            <td className="p-4">
                              <Badge variant={student.status === 'Active' ? 'default' : 'secondary'}>
                                {student.status}
                              </Badge>
                            </td>
                            <td className="p-4 text-muted-foreground">{student.joinDate}</td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Courses Management</CardTitle>
                    <CardDescription>Manage academy courses and curriculum</CardDescription>
                  </div>
                  <Button onClick={() => setShowAddCourse(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Course
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="text-left p-4 font-medium">Course Name</th>
                          <th className="text-left p-4 font-medium">Students</th>
                          <th className="text-left p-4 font-medium">Teacher</th>
                          <th className="text-left p-4 font-medium">Duration</th>
                          <th className="text-left p-4 font-medium">Status</th>
                          <th className="text-left p-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {courses.map((course) => (
                          <tr key={course.id} className="border-b hover:bg-muted/20">
                            <td className="p-4 font-medium">{course.name}</td>
                            <td className="p-4">{course.students} students</td>
                            <td className="p-4">{course.teacher}</td>
                            <td className="p-4 text-muted-foreground">{course.duration}</td>
                            <td className="p-4">
                              <Badge variant="default">{course.status}</Badge>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Teachers Tab */}
          <TabsContent value="teachers" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Teachers Management</CardTitle>
                    <CardDescription>Manage academy teaching staff</CardDescription>
                  </div>
                  <Button onClick={() => setShowAddTeacher(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Teacher
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b bg-muted/50">
                          <th className="text-left p-4 font-medium">Name</th>
                          <th className="text-left p-4 font-medium">Email</th>
                          <th className="text-left p-4 font-medium">Subject</th>
                          <th className="text-left p-4 font-medium">Experience</th>
                          <th className="text-left p-4 font-medium">Status</th>
                          <th className="text-left p-4 font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {teachers.map((teacher) => (
                          <tr key={teacher.id} className="border-b hover:bg-muted/20">
                            <td className="p-4 font-medium">{teacher.name}</td>
                            <td className="p-4 text-muted-foreground">{teacher.email}</td>
                            <td className="p-4">{teacher.subject}</td>
                            <td className="p-4 text-muted-foreground">{teacher.experience}</td>
                            <td className="p-4">
                              <Badge variant="default">{teacher.status}</Badge>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="sm">
                                  <Eye className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Edit className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <MoreHorizontal className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Enrollment Report</CardTitle>
                  <CardDescription>Monthly enrollment statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Enrollment chart would be displayed here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Course Performance</CardTitle>
                  <CardDescription>Student completion rates</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8 text-muted-foreground">
                    <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>Performance chart would be displayed here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Forms */}
      <AddStudentForm open={showAddStudent} onOpenChange={setShowAddStudent} />
      <AddTeacherForm open={showAddTeacher} onOpenChange={setShowAddTeacher} />
      <AddCourseForm open={showAddCourse} onOpenChange={setShowAddCourse} />
    </div>
  );
};

export default AdminDashboard;