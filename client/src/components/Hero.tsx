import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import heroBackground from '@assets/generated_images/Navy_blue_geometric_hero_background_35dd6f08.png';

export default function Hero() {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const titles = [
    'AI Engineer',
    'Machine Learning Engineer', 
    'Software Engineer',
    'LLM Specialist'
  ];
  
  useEffect(() => {
    const currentTitle = titles[currentIndex];
    const shouldDelete = isDeleting;
    
    if (!shouldDelete && displayText === currentTitle) {
      setTimeout(() => setIsDeleting(true), 2000);
      return;
    }
    
    if (shouldDelete && displayText === '') {
      setIsDeleting(false);
      setCurrentIndex((prev) => (prev + 1) % titles.length);
      return;
    }
    
    const timeout = setTimeout(() => {
      setDisplayText(prev => {
        if (shouldDelete) {
          return currentTitle.substring(0, prev.length - 1);
        }
        return currentTitle.substring(0, prev.length + 1);
      });
    }, shouldDelete ? 50 : 100);
    
    return () => clearTimeout(timeout);
  }, [displayText, currentIndex, isDeleting, titles]);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-900/90 via-navy-800/80 to-navy-700/70"></div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white">
              Ibad ur Rehman
            </h1>
            <div className="h-16 flex items-center justify-center">
              <p className="text-2xl sm:text-3xl lg:text-4xl text-navy-100">
                <span className="inline-block min-w-[1ch]">{displayText}</span>
                <span className="animate-pulse text-ring">|</span>
              </p>
            </div>
          </div>
          
          <p className="text-xl sm:text-2xl text-navy-200 max-w-3xl mx-auto leading-relaxed">
            Specialized in LLMs, RAG systems, and real-time AI applications. 
            Proven track record of reducing inference costs by 50% and delivering production-ready solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <Button 
              size="lg" 
              onClick={scrollToContact}
              className="bg-ring hover:bg-ring/90 text-white border-ring min-w-[160px]"
              data-testid="button-get-in-touch"
            >
              Get In Touch
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              onClick={scrollToAbout}
              className="text-white border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 min-w-[160px]"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
          
          <div className="flex items-center justify-center space-x-6 pt-8">
            <a 
              href="https://github.com/ibadurrehman1" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-navy-200 hover:text-white transition-colors hover-elevate p-2 rounded-md"
              data-testid="link-github"
            >
              <Github className="h-6 w-6" />
            </a>
            <a 
              href="https://linkedin.com/in/ibad-ur-rehman-/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-navy-200 hover:text-white transition-colors hover-elevate p-2 rounded-md"
              data-testid="link-linkedin"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="mailto:ibadurrehman4077@gmail.com"
              className="text-navy-200 hover:text-white transition-colors hover-elevate p-2 rounded-md"
              data-testid="link-email"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button 
            onClick={scrollToAbout}
            className="text-navy-200 hover:text-white transition-colors animate-bounce"
            data-testid="button-scroll-down"
          >
            <ArrowDown className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
}