import Footer from '@/components/Footer';
import Navigation from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { BookOpen, Calendar, Clock, Heart, Search, User } from 'lucide-react';
import { useState } from 'react';

const blogPosts = [
  {
    id: 1,
    title: "The Importance of Daily Dhikr in Modern Life",
    excerpt: "Discover how incorporating dhikr (remembrance of Allah) into your daily routine can bring peace, mindfulness, and spiritual growth in our fast-paced world.",
    content: "In today's busy world, finding moments of peace and connection with Allah becomes increasingly important...",
    author: "Sheikh Ahmad Ibn Yusuf",
    date: "March 15, 2024",
    category: "Spirituality",
    readTime: "5 min read",
    featured: true,
    tags: ["Dhikr", "Spirituality", "Daily Practice", "Peace"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 2,
    title: "Learning Arabic: A Gateway to Understanding Islam",
    excerpt: "Explore how learning Arabic opens doors to deeper Islamic understanding and connects you with 1.8 billion Muslims worldwide.",
    content: "Arabic is not just a language; it's the key to unlocking the treasures of Islamic knowledge...",
    author: "Ustadha Khadijah Al-Andalusi",
    date: "March 12, 2024", 
    category: "Education",
    readTime: "7 min read",
    featured: true,
    tags: ["Arabic", "Language Learning", "Education", "Quran"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 3,
    title: "Raising Children with Islamic Values in the Digital Age",
    excerpt: "Practical guidance for parents on nurturing Islamic values in children while navigating modern technology and social media challenges.",
    content: "Parenting in the digital age presents unique challenges for Muslim families...",
    author: "Ustadh Omar Ibn Malik",
    date: "March 10, 2024",
    category: "Family",
    readTime: "8 min read",
    featured: false,
    tags: ["Parenting", "Children", "Digital Age", "Values"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 4,
    title: "The Science of Tajweed: Beautifying Quran Recitation",
    excerpt: "Understanding the scientific and spiritual aspects of Tajweed rules and how they enhance our connection with the Quran.",
    content: "Tajweed is not merely about correct pronunciation; it's about honoring the word of Allah...",
    author: "Hafizah Aisha Boutros",
    date: "March 8, 2024",
    category: "Quran Studies",
    readTime: "6 min read", 
    featured: false,
    tags: ["Tajweed", "Quran", "Recitation", "Science"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 5,
    title: "Women's Rights and Roles in Islamic Society",
    excerpt: "A comprehensive look at how Islam honors and empowers women, addressing common misconceptions with authentic sources.",
    content: "Islam came to liberate humanity, including women, from oppression and ignorance...",
    author: "Dr. Fatima Al-Zahra",
    date: "March 5, 2024",
    category: "Islamic Society",
    readTime: "10 min read",
    featured: false,
    tags: ["Women", "Rights", "Society", "Empowerment"],
    image: "/api/placeholder/600/300"
  },
  {
    id: 6,
    title: "The Healing Power of Quran: Science and Spirituality",
    excerpt: "Examining the therapeutic effects of Quran recitation and listening on mental health and spiritual wellbeing.",
    content: "Modern science is discovering what Muslims have known for centuries...",
    author: "Dr. Muhammad Al-Ghazali",
    date: "March 3, 2024",
    category: "Health & Wellness",
    readTime: "9 min read",
    featured: false,
    tags: ["Healing", "Quran", "Mental Health", "Science"],
    image: "/api/placeholder/600/300"
  }
];

const categories = [
  { name: "All", count: blogPosts.length },
  { name: "Spirituality", count: 2 },
  { name: "Education", count: 1 },
  { name: "Family", count: 1 },
  { name: "Quran Studies", count: 1 },
  { name: "Islamic Society", count: 1 },
  { name: "Health & Wellness", count: 1 }
];

const Blogs = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filteredPosts, setFilteredPosts] = useState(blogPosts);

  const handleSearch = (term: string) => {
    setSearchTerm(term);
    filterPosts(term, selectedCategory);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    filterPosts(searchTerm, category);
  };

  const filterPosts = (term: string, category: string) => {
    let filtered = blogPosts;
    
    if (category !== 'All') {
      filtered = filtered.filter(post => post.category === category);
    }
    
    if (term) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(term.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(term.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(term.toLowerCase()))
      );
    }
    
    setFilteredPosts(filtered);
  };

  const featuredPosts = blogPosts.filter(post => post.featured);
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Header */}
      <section className="py-10 soft-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold  mb-6">
            Islamic Education Blog
          </h1>
          <p className="text-xl  max-w-3xl mx-auto">
            Insights, guidance, and knowledge sharing from our Islamic scholars and educators. 
            Explore articles on spirituality, education, family life, and Islamic sciences.
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.name}
                  variant={selectedCategory === category.name ? "academy" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryChange(category.name)}
                  className="text-sm"
                >
                  {category.name} ({category.count})
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'All' && !searchTerm && (
        <section className="py-12 soft-gradient">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-card rounded-xl overflow-hidden shadow-soft hover:shadow-medium hover-lift transition-smooth border"
                >
                  <div className="h-48 hero-gradient flex items-center justify-center">
                    <BookOpen className="h-12 w-12 text-white opacity-80" />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                        {post.category}
                      </span>
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {post.date}
                      </div>
                      <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {post.readTime}
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-3 hover:text-primary transition-smooth cursor-pointer">
                      {post.title}
                    </h3>
                    
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <User className="h-4 w-4 mr-1" />
                        {post.author}
                      </div>
                      <Button variant="academy" size="sm">
                        Read More
                      </Button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-foreground mb-8">
                {searchTerm || selectedCategory !== 'All' 
                  ? `${filteredPosts.length} Articles Found` 
                  : 'Latest Articles'
                }
              </h2>
              
              <div className="space-y-8">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="bg-card rounded-xl p-6 shadow-soft hover:shadow-medium hover-lift transition-smooth border"
                  >
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-48 h-32 hero-gradient rounded-lg flex items-center justify-center flex-shrink-0">
                        <BookOpen className="h-8 w-8 text-white opacity-80" />
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                          <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                            {post.category}
                          </span>
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-1" />
                            {post.date}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {post.readTime}
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-foreground mb-3 hover:text-primary transition-smooth cursor-pointer">
                          {post.title}
                        </h3>
                        
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                          {post.excerpt}
                        </p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center text-sm text-muted-foreground">
                            <User className="h-4 w-4 mr-1" />
                            {post.author}
                          </div>
                          <div className="flex flex-wrap gap-1">
                            {post.tags.slice(0, 2).map((tag, index) => (
                              <span key={index} className="px-2 py-1 bg-muted text-muted-foreground rounded text-xs">
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-8">
              {/* Recent Posts */}
              <div className="bg-card rounded-xl p-6 shadow-soft border">
                <h3 className="text-xl font-bold text-foreground mb-6">Recent Posts</h3>
                <div className="space-y-4">
                  {recentPosts.map((post) => (
                    <div key={post.id} className="flex space-x-3 group cursor-pointer">
                      <div className="w-16 h-16 hero-gradient rounded-lg flex items-center justify-center flex-shrink-0">
                        <BookOpen className="h-6 w-6 text-white opacity-80" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground group-hover:text-primary transition-smooth text-sm leading-tight mb-1">
                          {post.title}
                        </h4>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3 mr-1" />
                          {post.date}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter Signup */}
              <div className="bg-card rounded-xl p-6 shadow-soft border text-center">
                <Heart className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-foreground mb-3">Stay Updated</h3>
                <p className="text-muted-foreground mb-4 text-sm">
                  Subscribe to receive new articles and Islamic insights directly in your inbox.
                </p>
                <div className="space-y-3">
                  <Input placeholder="Your email address" type="email" />
                  <Button variant="academy" className="w-full">
                    Subscribe
                  </Button>
                </div>
              </div>

              {/* Popular Tags */}
              <div className="bg-card rounded-xl p-6 shadow-soft border">
                <h3 className="text-xl font-bold text-foreground mb-6">Popular Topics</h3>
                <div className="flex flex-wrap gap-2">
                  {['Spirituality', 'Quran', 'Arabic', 'Parenting', 'Education', 'Health', 'Society'].map((tag) => (
                    <button
                      key={tag}
                      onClick={() => handleSearch(tag)}
                      className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-sm hover:bg-primary hover:text-primary-foreground transition-smooth"
                    >
                      #{tag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blogs;