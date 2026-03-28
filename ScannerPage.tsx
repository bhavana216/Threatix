import { useState, useCallback } from 'react';
import { Upload, FileCheck, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useNavigate } from 'react-router-dom';

const ALLOWED_EXTENSIONS = ['.exe', '.dll', '.apk', '.pdf', '.zip'];
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB

export function ScannerPage() {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string>('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStep, setScanStep] = useState('');

  const validateFile = (file: File): string | null => {
    const extension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      return `Invalid file type. Allowed types: ${ALLOWED_EXTENSIONS.join(', ')}`;
    }
    if (file.size > MAX_FILE_SIZE) {
      return `File too large. Maximum size: ${MAX_FILE_SIZE / (1024 * 1024)}MB`;
    }
    return null;
  };

  const handleFileSelect = (selectedFile: File) => {
    const validationError = validateFile(selectedFile);
    if (validationError) {
      setError(validationError);
      setFile(null);
      return;
    }
    setError('');
    setFile(selectedFile);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleScan = async () => {
    if (!file) return;

    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate scanning process
    setScanStep('Uploading file...');
    await new Promise(resolve => setTimeout(resolve, 800));
    setScanProgress(25);
    
    setScanStep('Extracting features...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    setScanProgress(50);
    
    setScanStep('Running ML analysis...');
    await new Promise(resolve => setTimeout(resolve, 1200));
    setScanProgress(75);
    
    setScanStep('Generating prediction...');
    await new Promise(resolve => setTimeout(resolve, 800));
    setScanProgress(100);

    // Navigate to results page with file info
    setTimeout(() => {
      navigate('/scan-results', {
        state: { 
          fileName: file.name,
          fileSize: file.size.toString(),
        }
      });
    }, 500);
  };

  return (
    <div className="relative min-h-screen pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 sunny-grid opacity-10" />
      
      <div className="container relative z-10 mx-auto px-4 max-w-4xl">
        {/* Page Header */}
        <div className="text-center mb-12 space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-orange-600">
            Malware Scanner
          </h1>
          <p className="text-xl text-blue-600">
            Upload your file for AI-powered threat analysis
          </p>
        </div>

        {/* Upload Area */}
        <div className="sunny-card p-8 mb-8 animate-fade-in-up animation-delay-200">
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            className={`border-2 border-dashed rounded-lg p-12 text-center transition-all duration-300 ${
              isDragging
                ? 'border-orange-400 bg-orange-500/8'
                : 'border-orange-400/40 hover:border-orange-400/60'
            }`}
            style={isDragging ? {
              boxShadow: '0 0 20px rgba(255, 140, 66, 0.2), inset 0 0 15px rgba(255, 140, 66, 0.08)'
            } : {
              boxShadow: '0 0 15px rgba(255, 140, 66, 0.1), inset 0 0 10px rgba(255, 140, 66, 0.04)'
            }}
          >
            <div className="flex flex-col items-center gap-4">
              <div className="relative">
                <Upload className="w-24 h-24 text-orange-500/80 drop-shadow-glow" />
                {file && (
                  <div className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-400 to-orange-500 rounded-full p-2 drop-shadow-glow-strong">
                    <FileCheck className="w-5 h-5 text-slate-900 font-bold" />
                  </div>
                )}
              </div>
              
              {file ? (
                <div className="space-y-2">
                  <p className="text-lg font-medium text-orange-500 drop-shadow-glow">✓ File uploaded safely!</p>
                  <p className="text-blue-600">{file.name}</p>
                  <p className="text-sm text-blue-500/70">
                    {(file.size / 1024).toFixed(2)} KB
                  </p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-lg font-medium text-orange-500">Drag & drop your file here</p>
                  <p className="text-blue-500/70">or click to browse</p>
                </div>
              )}

              <input
                type="file"
                id="file-upload"
                className="hidden"
                accept={ALLOWED_EXTENSIONS.join(',')}
                onChange={(e) => {
                  const selectedFile = e.target.files?.[0];
                  if (selectedFile) handleFileSelect(selectedFile);
                }}
              />
              
              <Button
                variant="outline"
                onClick={() => document.getElementById('file-upload')?.click()}
                className="border-orange-400/50 hover:border-orange-400 hover:bg-orange-500/10 text-orange-600 hover:text-orange-700 transition-all duration-300"
              >
                <Upload className="w-4 h-4 mr-2" />
                Choose File
              </Button>

              <p className="text-xs text-blue-500/60 mt-4">
                Supported formats: {ALLOWED_EXTENSIONS.join(', ')} • Max size: 50MB
              </p>
            </div>
          </div>

          {error && (
            <Alert variant="destructive" className="mt-4">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </div>

        {/* Scan Button */}
        {file && !isScanning && (
          <div className="text-center mb-8 animate-fade-in-up animation-delay-400">
            <Button
              size="lg"
              onClick={handleScan}
              className="bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 text-white font-bold transition-all duration-300 px-12 py-6 h-auto text-lg drop-shadow-glow-strong hover:drop-shadow-glow-strong"
            >
              <Loader2 className="w-6 h-6 mr-2" />
              Scan Now
            </Button>
          </div>
        )}

        {/* Scanning Progress */}
        {isScanning && (
          <div className="sunny-card p-8 animate-fade-in-up">
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-3">
                <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
                <p className="text-lg font-medium text-orange-500">{scanStep}</p>
              </div>
              
              <Progress value={scanProgress} className="h-3" />
              
              <p className="text-center text-muted-foreground text-sm">
                {scanProgress}% Complete
              </p>
            </div>
          </div>
        )}

        {/* Info Panel */}
        <div className="sunny-card p-8 animate-fade-in-up animation-delay-600">
          <h3 className="text-xl font-bold text-blue-600 mb-4">How It Works</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center flex-shrink-0 mt-1 drop-shadow-glow text-white font-bold">
                1
              </div>
              <div>
                <p className="font-medium text-orange-600">Feature Extraction</p>
                <p className="text-sm text-gray-600">
                  We analyze file structure, headers, and behavioral patterns
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-500 flex items-center justify-center flex-shrink-0 mt-1 drop-shadow-glow-purple text-white font-bold">
                2
              </div>
              <div>
                <p className="font-medium text-blue-600">ML Analysis</p>
                <p className="text-sm text-gray-600">
                  Multiple machine learning models evaluate the extracted features
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-500 flex items-center justify-center flex-shrink-0 mt-1 drop-shadow-glow text-white font-bold">
                3
              </div>
              <div>
                <p className="font-medium text-blue-600">Prediction Generation</p>
                <p className="text-sm text-gray-600">
                  Results are compiled with confidence scores and recommendations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
