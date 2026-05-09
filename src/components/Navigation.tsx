import icon from "@/assets/MSA-Icon.png";
import { Button } from "@/components/ui/button";
import { Menu, Shield, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/courses", label: "Courses" },
    { path: "/teachers", label: "Teachers" },
    { path: "/departments", label: "Departments" },
    { path: "/blogs", label: "Blogs" },
    // { path: '/AdminDashboard', label: 'AdminDashboard' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-card/95 backdrop-blur-sm border-b shadow-soft  top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className=" h-16  rounded-lg flex items-center justify-center  group-hover:shadow-islamic transition-smooth">
              {/* {<BookOpen className="h-6 w-6 text-white" /> */}
              <img
                src={icon}
                alt="Markazus Suffah Logo"
                className="object-contain w-full h-full"
              />
            </div>
            {/* <div className="hidden md:block">
              <h1 className="text-xl font-bold text-foreground">Markazus Suffah</h1>
              <p className="text-sm text-muted-foreground">Academy</p>
            </div> */}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-smooth ${
                  isActive(item.path)
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/login">
              <Button
                variant="secondary"
                size="sm"
                // onClick={() => navigate("/login")}
                className="bg-secondary hover:bg-secondary/80 text-secondary-foreground"
              >
                Login
              </Button>
            </Link>
            <Link to="/AdminDashboard">
              <Button
                variant="outline"
                size="sm"
                // onClick={() => Navigate("/AdminDashboard")}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Shield className="w-4 h-4 mr-2" />
                Admin
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-card border-t">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-smooth ${
                    isActive(item.path)
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="px-3 py-2 space-y-2">
                <Link
                  to="/login"
                  className="block w-full"
                  onClick={() => setIsOpen(false)}
                >
                  <Button variant="outline" className="w-full">
                    Login
                  </Button>
                </Link>
                <Button className="w-full">Enroll Now</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
