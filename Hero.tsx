import { Scan, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

export function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 sunny-grid opacity-10" />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-300/15 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-300/15 rounded-full blur-3xl animate-float-delayed" />
      
      {/* Hero Background Image */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="/assets/generated/hero-background.svg"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Logo */}
          <div className="flex justify-center mb-8 animate-fade-in">
            <img
              src="/assets/generated/threatix-logo-transparent.svg"
              alt="Threatix Logo"
              className="h-24 drop-shadow-glow-strong"
            />
          </div>

          {/* Main Heading */}
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight animate-fade-in-up">
            <span className="text-orange-600">Threatix</span>
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in-up animation-delay-200">
            Threatix is an AI-powered malware detection platform that analyzes files using machine learning to identify cyber threats in computers and laptops.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              onClick={() => navigate('/scanner')}
              className="group relative overflow-hidden bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 transition-all duration-300 text-base px-8 py-6 h-auto text-white"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Scan className="h-5 w-5" />
                Scan a File
              </span>
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate('/analytics')}
              className="group relative overflow-hidden border-blue-500/50 hover:border-blue-600 hover:bg-blue-50 transition-all duration-300 text-base px-8 py-6 h-auto text-blue-600"
            >
              <span className="relative z-10 flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                View Analytics
              </span>
            </Button>
          </div>

          {/* Floating Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-16 animate-fade-in-up animation-delay-600">
            <div className="sunny-card p-4">
              <div className="text-3xl font-bold text-orange-500">99.8%</div>
              <div className="text-xs text-muted-foreground mt-1">Accuracy</div>
            </div>
            <div className="sunny-card p-4">
              <div className="text-3xl font-bold text-blue-500">&lt; 2s</div>
              <div className="text-xs text-muted-foreground mt-1">Scan Time</div>
            </div>
            <div className="sunny-card p-4">
              <div className="text-3xl font-bold text-green-500">24/7</div>
              <div className="text-xs text-muted-foreground mt-1">Protection</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-orange-400/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-orange-400 rounded-full animate-scroll" />
        </div>
      </div>
    </section>
  );
}
