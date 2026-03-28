import { Shield, Bug, Worm, Lock, Eye, Skull } from 'lucide-react';

const malwareTypes = [
  {
    icon: Bug,
    title: 'Virus',
    description: 'Self-replicating programs that attach to files and spread across systems, corrupting data and disrupting operations.',
    color: '#ff0040',
  },
  {
    icon: Worm,
    title: 'Trojan',
    description: 'Malicious software disguised as legitimate programs, providing unauthorized access to attackers.',
    color: '#a500ff',
  },
  {
    icon: Lock,
    title: 'Worm',
    description: 'Self-propagating malware that spreads across networks without user interaction, consuming resources.',
    color: '#00ffff',
  },
  {
    icon: Eye,
    title: 'Ransomware',
    description: 'Encrypts victim files and demands payment for decryption, causing significant financial and operational damage.',
    color: '#ff00ff',
  },
  {
    icon: Skull,
    title: 'Spyware',
    description: 'Secretly monitors user activity and collects sensitive information without consent.',
    color: '#0080ff',
  },
];

export function AboutPage() {
  return (
    <div className="relative min-h-screen pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 sunny-grid opacity-20" />
      <div className="absolute top-32 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-32 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
      
      <div className="container relative z-10 mx-auto px-4 max-w-6xl">
        {/* Page Header */}
        <div className="text-center mb-16 space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-orange-600">
            About Threatix
          </h1>
          <p className="text-xl text-purple-300 max-w-3xl mx-auto">
            Understanding the malware threat landscape and our AI-powered solution
          </p>
        </div>

        {/* What is Malware Section */}
        <section className="mb-16 animate-fade-in-up animation-delay-200">
          <div 
            className="p-8 rounded-lg border backdrop-blur-sm"
            style={{
              borderColor: 'rgba(0, 255, 255, 0.3)',
              background: 'rgba(0, 0, 0, 0.4)',
              boxShadow: '0 0 30px rgba(0, 255, 255, 0.1), inset 0 0 30px rgba(0, 255, 255, 0.05)',
            }}
          >
            <div className="flex items-center gap-3 mb-6">
              <Shield className="h-8 w-8 text-cyan-400 drop-shadow-glow" />
              <h2 className="text-3xl font-bold text-cyan-400 neon-text">What is Malware?</h2>
            </div>
            <p className="text-purple-300/70 leading-relaxed text-lg mb-4">
              Malware, short for malicious software, refers to any program or code designed to harm, exploit, or otherwise compromise computer systems, networks, or user data. It represents one of the most significant cybersecurity threats in the digital age, affecting individuals, businesses, and governments worldwide.
            </p>
            <p className="text-purple-300/70 leading-relaxed text-lg">
              Modern malware has evolved from simple viruses to sophisticated, multi-stage attacks that can evade traditional security measures. The financial and operational impact of malware attacks costs billions of dollars annually, making effective detection and prevention critical.
            </p>
          </div>
        </section>

        {/* Types of Malware Section */}
        <section className="mb-16 animate-fade-in-up animation-delay-400">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gradient-cyber neon-text mb-4">Types of Malware</h2>
            <p className="text-purple-300 text-lg">
              Understanding different malware categories is essential for effective protection
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {malwareTypes.map((type, index) => {
              const Icon = type.icon;
              return (
              <div
                key={type.title}
                className="p-6 rounded-lg border backdrop-blur-sm hover:scale-105 transition-all duration-300 animate-fade-in-up"
                style={{
                  animationDelay: `${index * 100}ms`,
                  borderColor: type.color,
                  borderWidth: '1px',
                  background: 'rgba(0, 0, 0, 0.4)',
                  boxShadow: `0 0 20px ${type.color}20, inset 0 0 20px ${type.color}10`,
                }}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${type.color}33, ${type.color}11)`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: type.color }} />
                  </div>
                  <h3 className="text-xl font-bold" style={{ color: type.color }}>{type.title}</h3>
                </div>
                <p className="text-purple-300/70 leading-relaxed">{type.description}</p>
              </div>
            );
            })}
          </div>
        </section>

        {/* Why AI & ML Section */}
        <section className="mb-16 animate-fade-in-up animation-delay-600">
          <div className="sunny-card p-8">
            <h2 className="text-3xl font-bold text-purple-600 mb-6">Why AI & Machine Learning?</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
              <p>
                Traditional signature-based malware detection methods are no longer sufficient in today's threat landscape. Cybercriminals continuously develop new variants and polymorphic malware that can evade conventional security measures.
              </p>
              <p>
                Artificial Intelligence and Machine Learning offer a paradigm shift in malware detection by:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-blue-600">Pattern Recognition:</strong> Identifying malicious patterns in file behavior and structure</li>
                <li><strong className="text-blue-600">Anomaly Detection:</strong> Detecting deviations from normal system behavior</li>
                <li><strong className="text-blue-600">Zero-Day Protection:</strong> Identifying previously unknown threats</li>
                <li><strong className="text-blue-600">Adaptive Learning:</strong> Continuously improving detection accuracy with new data</li>
                <li><strong className="text-blue-600">Speed & Scalability:</strong> Analyzing thousands of files in seconds</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Project Objectives Section */}
        <section className="mb-16 animate-fade-in-up animation-delay-800">
          <div className="sunny-card p-8">
            <h2 className="text-3xl font-bold text-blue-600 mb-6">Project Objectives</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                  <p className="text-muted-foreground">Develop a highly accurate AI-powered malware detection system</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                  <p className="text-muted-foreground">Provide real-time threat analysis and classification</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                  <p className="text-muted-foreground">Create an accessible web-based platform for file scanning</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
                  <p className="text-muted-foreground">Minimize false positives while maintaining high detection rates</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
                  <p className="text-muted-foreground">Deliver actionable insights and security recommendations</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-purple-500 rounded-full mt-2" />
                  <p className="text-muted-foreground">Enable continuous learning and model improvement</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scope Section */}
        <section className="animate-fade-in-up animation-delay-1000">
          <div className="sunny-card p-8">
            <h2 className="text-3xl font-bold text-red-600 mb-6">Project Scope</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
              <p>
                Threatix focuses on providing comprehensive malware detection capabilities for common file types including executables (.exe, .dll), mobile applications (.apk), documents (.pdf), and compressed archives (.zip).
              </p>
              <p>
                The platform encompasses:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>File upload and validation system</li>
                <li>Feature extraction and preprocessing pipeline</li>
                <li>Multiple ML model ensemble for improved accuracy</li>
                <li>Real-time threat classification and risk assessment</li>
                <li>Detailed scan reports with actionable recommendations</li>
                <li>Analytics dashboard for tracking detection trends</li>
                <li>Admin panel for system management and model training</li>
              </ul>
              <p className="mt-4">
                This academic project demonstrates the practical application of machine learning in cybersecurity, showcasing how AI can enhance threat detection capabilities and protect digital assets.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
