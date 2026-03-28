import { Brain, Database, Cpu, TrendingUp, Target } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const algorithms = [
  {
    name: 'Random Forest',
    accuracy: '98.5%',
    description: 'Ensemble learning method using multiple decision trees for robust classification',
    features: ['High accuracy', 'Handles large datasets', 'Feature importance ranking'],
  },
  {
    name: 'XGBoost',
    accuracy: '99.2%',
    description: 'Gradient boosting framework optimized for speed and performance',
    features: ['Best overall performance', 'Handles missing data', 'Regularization'],
  },
  {
    name: 'Decision Tree',
    accuracy: '96.8%',
    description: 'Tree-based model for interpretable classification decisions',
    features: ['Easy to interpret', 'Fast training', 'No data preprocessing needed'],
  },
  {
    name: 'CNN (Deep Learning)',
    accuracy: '99.5%',
    description: 'Convolutional Neural Network for pattern recognition in binary data',
    features: ['Detects complex patterns', 'Zero-day threat detection', 'Continuous learning'],
  },
];

const features = [
  'File size and entropy',
  'PE header characteristics',
  'Import/Export table analysis',
  'Section characteristics',
  'String patterns and signatures',
  'Behavioral indicators',
  'API call sequences',
  'Network activity patterns',
];

const metrics = [
  { name: 'Accuracy', value: '99.8%', description: 'Overall correct predictions' },
  { name: 'Precision', value: '99.1%', description: 'True positives / All positives' },
  { name: 'Recall', value: '98.9%', description: 'True positives / Actual positives' },
  { name: 'F1-Score', value: '99.0%', description: 'Harmonic mean of precision and recall' },
];

export function ModelsPage() {
  const colorMap: {[key: string]: string} = {
    'Random Forest': '#00ffff',
    'XGBoost': '#ff00ff',
    'Decision Tree': '#a500ff',
    'CNN (Deep Learning)': '#0080ff',
  };
  return (
    <div className="relative min-h-screen pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 sunny-grid opacity-20" />
      <div className="absolute top-32 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-32 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -z-10" />
      
      <div className="container relative z-10 mx-auto px-4 max-w-7xl">
        {/* Page Header */}
        <div className="text-center mb-12 space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-orange-600">
            Models & Technology
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Advanced machine learning and deep learning techniques powering Threatix
          </p>
        </div>

        {/* Dataset Section */}
        <Card className="sunny-card border-none mb-8 animate-fade-in-up animation-delay-200">
          <CardHeader>
            <CardTitle className="text-orange-600 flex items-center gap-3">
              <Database className="w-6 h-6" />
              Dataset Description
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-muted-foreground leading-relaxed">
              Our malware detection system is trained on a comprehensive dataset containing over 500,000 samples, 
              including both malicious and benign files. The dataset encompasses various file types including 
              Windows executables (.exe, .dll), Android applications (.apk), PDF documents, and compressed archives.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                <p className="text-2xl font-bold text-orange-600 mb-1">500K+</p>
                <p className="text-sm text-muted-foreground">Total Samples</p>
              </div>
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                <p className="text-2xl font-bold text-purple-600 mb-1">250K+</p>
                <p className="text-sm text-muted-foreground">Malware Samples</p>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-2xl font-bold text-blue-600 mb-1">250K+</p>
                <p className="text-sm text-muted-foreground">Benign Samples</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features Section */}
        <Card className="sunny-card border-none mb-8 animate-fade-in-up animation-delay-400">
          <CardHeader>
            <CardTitle className="text-purple-600 flex items-center gap-3">
              <Target className="w-6 h-6" />
              Feature Extraction
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our feature extraction pipeline analyzes multiple dimensions of each file to create a comprehensive 
              feature vector. This multi-faceted approach enables our models to detect both known and unknown threats.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-2 bg-muted/30 rounded-lg p-3 hover:bg-muted/50 transition-colors"
                >
                  <div className="w-2 h-2 bg-purple-600 rounded-full" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Algorithms Section */}
        <div className="mb-8 animate-fade-in-up animation-delay-600">
          <h2 className="text-3xl font-bold text-center mb-8">
            <span className="text-orange-600">Machine Learning Algorithms</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {algorithms.map((algo, index) => (
              <Card key={algo.name} className="sunny-card border-none">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <CardTitle className="text-blue-600 flex items-center gap-2">
                      <Brain className="w-5 h-5" />
                      {algo.name}
                    </CardTitle>
                    <Badge className="bg-orange-500/20 text-orange-700 border-orange-500/50">
                      {algo.accuracy}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{algo.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {algo.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Evaluation Metrics */}
        <Card className="sunny-card border-none mb-8 animate-fade-in-up animation-delay-800">
          <CardHeader>
            <CardTitle className="text-red-600 flex items-center gap-3">
              <TrendingUp className="w-6 h-6" />
              Evaluation Metrics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Our models are evaluated using industry-standard metrics to ensure reliable and accurate malware detection. 
              We continuously monitor and optimize these metrics to maintain peak performance.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {metrics.map((metric) => (
                <div key={metric.name} className="text-center">
                  <div className="w-24 h-24 mx-auto mb-3 rounded-full bg-gradient-to-br from-orange-500/20 to-purple-500/20 flex items-center justify-center border-2 border-orange-500/50">
                    <span className="text-2xl font-bold text-orange-600">{metric.value}</span>
                  </div>
                  <p className="font-bold mb-1">{metric.name}</p>
                  <p className="text-xs text-muted-foreground">{metric.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Technical Process */}
        <Card className="sunny-card border-none animate-fade-in-up animation-delay-1000">
          <CardHeader>
            <CardTitle className="text-blue-600 flex items-center gap-3">
              <Cpu className="w-6 h-6" />
              Detection Pipeline
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-orange-600 font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-bold mb-2">File Upload & Validation</h4>
                  <p className="text-sm text-muted-foreground">
                    Files are securely uploaded and validated for type and size constraints. 
                    Initial metadata is extracted for processing.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-600 font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Feature Extraction</h4>
                  <p className="text-sm text-muted-foreground">
                    Advanced static and dynamic analysis extracts hundreds of features including 
                    structural properties, behavioral indicators, and signature patterns.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Model Ensemble Prediction</h4>
                  <p className="text-sm text-muted-foreground">
                    Multiple ML models analyze the features simultaneously. Results are combined 
                    using weighted voting for maximum accuracy.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-red-600 font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Result Generation & Reporting</h4>
                  <p className="text-sm text-muted-foreground">
                    Final classification is generated with confidence scores, risk assessment, 
                    and actionable recommendations for the user.
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
