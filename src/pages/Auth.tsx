// import React from 'react';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
// import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Button } from "@/components/ui/button";
// import { Checkbox } from "@/components/ui/checkbox";
// import Navigation from '@/components/Navigation';
// import Footer from '@/components/Footer';
// import { LogIn, UserPlus, Github, Mail } from 'lucide-react';
// import { useLocation, useNavigate } from 'react-router-dom';

// const Auth = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const defaultTab = location.pathname === '/register' ? 'signup' : 'login';

//   return (
//     <div className="min-h-screen bg-background islamic-pattern">
//       <Navigation />
      
//       <main className="container mx-auto flex items-center justify-center px-4 py-16">
//         <div className="w-full max-w-md">
//           <Tabs key={location.pathname} defaultValue={defaultTab} className="w-full transition-smooth">
//             <TabsList className="grid w-full grid-cols-2 mb-8">
//               <TabsTrigger value="login" className="flex items-center gap-2">
//                 <LogIn className="w-4 h-4" />
//                 Login
//               </TabsTrigger>
//               <TabsTrigger value="signup" className="flex items-center gap-2">
//                 <UserPlus className="w-4 h-4" />
//                 Sign Up
//               </TabsTrigger>
//             </TabsList>
            
//             <TabsContent value="login" className="animate-in fade-in-50 duration-500">
//               <Card className="border-primary/20 shadow-islamic">
//                 <CardHeader className="space-y-1">
//                   <CardTitle className="text-2xl font-bold text-center">Welcome Back</CardTitle>
//                   <CardDescription className="text-center">
//                     Enter your email and password to access your account
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <div className="space-y-2">
//                     <Label htmlFor="email">Email</Label>
//                     <Input id="email" type="email" placeholder="m@example.com" className="focus:ring-primary/50" />
//                   </div>
//                   <div className="space-y-2">
//                     <div className="flex items-center justify-between">
//                       <Label htmlFor="password">Password</Label>
//                       <Button variant="link" className="px-0 font-normal text-xs text-primary hover:text-primary/80">
//                         Forgot password?
//                       </Button>
//                     </div>
//                     <Input id="password" type="password" className="focus:ring-primary/50" />
//                   </div>
//                   <div className="flex items-center space-x-2">
//                     <Checkbox id="remember" />
//                     <label
//                       htmlFor="remember"
//                       className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
//                     >
//                       Remember me
//                     </label>
//                   </div>
//                 </CardContent>
//                 <CardFooter className="flex flex-col space-y-4">
//                   <Button className="w-full hover-glow">Login</Button>
                  
//                   <div className="relative w-full">
//                     <div className="absolute inset-0 flex items-center">
//                       <span className="w-full border-t" />
//                     </div>
//                     <div className="relative flex justify-center text-xs uppercase">
//                       <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
//                     </div>
//                   </div>
                  
//                   <div className="grid grid-cols-2 gap-4 w-full">
//                     <Button variant="outline" className="hover:bg-primary/5 transition-smooth">
//                       <Github className="mr-2 h-4 w-4" />
//                       Github
//                     </Button>
//                     <Button variant="outline" className="hover:bg-primary/5 transition-smooth">
//                       <Mail className="mr-2 h-4 w-4" />
//                       Google
//                     </Button>
//                   </div>
//                   <p className="text-sm text-center text-muted-foreground mt-4">
//                     Don't have an account? <Button variant="link" className="p-0 h-auto text-primary" onClick={() => navigate('/register')}>Sign up</Button>
//                   </p>
//                 </CardFooter>
//               </Card>
//             </TabsContent>
            
//             <TabsContent value="signup" className="animate-in fade-in-50 duration-500">
//               <Card className="border-primary/20 shadow-islamic">
//                 <CardHeader className="space-y-1">
//                   <CardTitle className="text-2xl font-bold text-center">Create an Account</CardTitle>
//                   <CardDescription className="text-center">
//                     Join our community and start your learning journey
//                   </CardDescription>
//                 </CardHeader>
//                 <CardContent className="space-y-4">
//                   <div className="grid grid-cols-2 gap-4">
//                     <div className="space-y-2">
//                       <Label htmlFor="first-name">First Name</Label>
//                       <Input id="first-name" placeholder="John" />
//                     </div>
//                     <div className="space-y-2">
//                       <Label htmlFor="last-name">Last Name</Label>
//                       <Input id="last-name" placeholder="Doe" />
//                     </div>
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="signup-email">Email</Label>
//                     <Input id="signup-email" type="email" placeholder="m@example.com" />
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="signup-password">Password</Label>
//                     <Input id="signup-password" type="password" />
//                   </div>
//                   <div className="space-y-2">
//                     <Label htmlFor="confirm-password">Confirm Password</Label>
//                     <Input id="confirm-password" type="password" />
//                   </div>
//                 </CardContent>
//                 <CardFooter className="flex flex-col space-y-4">
//                   <Button className="w-full hover-glow">Create Account</Button>
                  
//                   <div className="relative w-full">
//                     <div className="absolute inset-0 flex items-center">
//                       <span className="w-full border-t" />
//                     </div>
//                     <div className="relative flex justify-center text-xs uppercase">
//                       <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
//                     </div>
//                   </div>
                  
//                   <div className="grid grid-cols-2 gap-4 w-full">
//                     <Button variant="outline" className="hover:bg-primary/5 transition-smooth">
//                       <Github className="mr-2 h-4 w-4" />
//                       Github
//                     </Button>
//                     <Button variant="outline" className="hover:bg-primary/5 transition-smooth">
//                       <Mail className="mr-2 h-4 w-4" />
//                       Google
//                     </Button>
//                   </div>
//                   <p className="text-sm text-center text-muted-foreground mt-4">
//                     Already have an account? <Button variant="link" className="p-0 h-auto text-primary" onClick={() => navigate('/login')}>Login</Button>
//                   </p>
//                   <p className="text-xs text-center text-muted-foreground mt-4">
//                     By clicking continue, you agree to our <a href="#" className="underline hover:text-primary">Terms of Service</a> and <a href="#" className="underline hover:text-primary">Privacy Policy</a>.
//                   </p>
//                 </CardFooter>
//               </Card>
//             </TabsContent>
//           </Tabs>
//         </div>
//       </main>

//       <Footer />
//     </div>
//   );
// };

// export default Auth;
