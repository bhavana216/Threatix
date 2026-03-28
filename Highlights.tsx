import { Brain, Target, Globe, Zap } from 'lucide-react';

const highlights = [
  {
    icon: Brain,
    title: 'AI-Based Detection',
    description: 'Advanced machine learning algorithms analyze file patterns and behaviors to detect even the most sophisticated threats.',
    color: 'orange',
    hex: '#FF8C42',
  },
  {
    icon: Target,
    title: 'High Accuracy',
    description: 'Industry-leading detection rates with minimal false positives, ensuring reliable protection for your systems.',
    color: 'blue',
    hex: '#4A90E2',
  },
  {
    icon: Globe,
    title: 'Web-Based Protection',
    description: 'Access powerful malware detection from anywhere with our cloud-based platform. No installation required.',
    color: 'green',
    hex: '#2ECC71',
  },
  {
    icon: Zap,
    title: 'Fast & Secure Scanning',
    description: 'Lightning-fast analysis with enterprise-grade encryption. Your files are processed securely and never stored.',
    color: 'gold',
    hex: '#F39C12',
  },
];

export function Highlights() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 sunny-grid opacity-10" />
      <div className="absolute top-32 left-1/4 w-96 h-96 bg-orange-300/8 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-32 right-1/4 w-96 h-96 bg-blue-300/8 rounded-full blur-3xl -z-10" />
      
      <div className="container relative z-10 mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-orange-600">
            Advanced Protection
          </h2>
          <p className="text-blue-600 text-lg max-w-2xl mx-auto">
            Cutting-edge technology designed to keep you safe from evolving cyber threats
          </p>
        </div>

        {/* Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {highlights.map((highlight, index) => {
            const Icon = highlight.icon;
            const colorMap = {
              orange: { bg: 'from-orange-500/15 to-orange-500/3', text: 'text-orange-500', glow: 'shadow-[0_0_15px_rgba(255,140,66,0.2),inset_0_0_15px_rgba(255,140,66,0.05)]' },
              blue: { bg: 'from-blue-500/15 to-blue-500/3', text: 'text-blue-500', glow: 'shadow-[0_0_15px_rgba(74,144,226,0.2),inset_0_0_15px_rgba(74,144,226,0.05)]' },
              green: { bg: 'from-green-500/15 to-green-500/3', text: 'text-green-500', glow: 'shadow-[0_0_15px_rgba(46,204,113,0.2),inset_0_0_15px_rgba(46,204,113,0.05)]' },
              gold: { bg: 'from-yellow-500/15 to-yellow-500/3', text: 'text-yellow-600', glow: 'shadow-[0_0_15px_rgba(243,156,18,0.2),inset_0_0_15px_rgba(243,156,18,0.05)]' },
            };
            const style = colorMap[highlight.color as keyof typeof colorMap];
            
            return (
              <div
                key={highlight.title}
                className="group py-8 px-6 rounded-lg border border-opacity-30 backdrop-blur-sm hover:scale-105 transition-all duration-300 animate-fade-in-up cursor-pointer relative overflow-hidden"
                style={{
                  borderColor: highlight.hex,
                  borderWidth: '1px',
                  backgroundColor: `rgba(255, 255, 255, 0.5)`,
                  boxShadow: `0 0 15px ${highlight.hex}20, inset 0 0 15px ${highlight.hex}08`,
                  animationDelay: `${index * 100}ms`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 20px ${highlight.hex}35, inset 0 0 15px ${highlight.hex}12`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = `0 0 15px ${highlight.hex}20, inset 0 0 15px ${highlight.hex}08`;
                }}
              >
                {/* Icon Container */}
                <div className="relative mb-6">
                  <div 
                    className="w-16 h-16 rounded-lg flex items-center justify-center transition-all duration-300"
                    style={{
                      background: `linear-gradient(135deg, ${highlight.hex}33, ${highlight.hex}11)`,
                    }}
                  >
                    <Icon className="w-8 h-8" style={{ color: highlight.hex }} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 transition-all duration-300" style={{ color: highlight.hex }}>
                  {highlight.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {highlight.description}
                </p>

                {/* Hover Effect Line */}
                <div 
                  className="mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                  style={{
                    background: `linear-gradient(to right, ${highlight.hex}, transparent)`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="mt-20 max-w-4xl mx-auto animate-fade-in-up animation-delay-200">
          <div 
            className="p-8 text-center rounded-lg border backdrop-blur-sm transition-all duration-300 hover:border-orange-400"
            style={{
              borderColor: 'rgba(255, 140, 66, 0.3)',
              background: 'rgba(255, 255, 255, 0.8)',
              boxShadow: '0 0 20px rgba(255, 140, 66, 0.1), inset 0 0 15px rgba(255, 140, 66, 0.05)',
            }}
          >
            <h3 className="text-2xl font-bold mb-4 text-orange-600">
              Trusted by Security Professionals
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Our platform combines state-of-the-art artificial intelligence with years of cybersecurity expertise 
              to deliver unparalleled protection against malware, ransomware, and emerging threats.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
