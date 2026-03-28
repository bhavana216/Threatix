import { Shield, AlertTriangle, Download, RotateCcw, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export function ScanResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [result] = useState(() => {
    // Simulate random result for demo
    const isSafe = Math.random() > 0.3;
    return {
      isSafe,
      confidence: isSafe ? Math.floor(Math.random() * 10 + 90) : Math.floor(Math.random() * 15 + 85),
      malwareType: isSafe ? null : ['Trojan', 'Ransomware', 'Spyware', 'Worm'][Math.floor(Math.random() * 4)],
      riskLevel: isSafe ? 'Low' : ['High', 'Critical'][Math.floor(Math.random() * 2)],
    };
  });

  const fileName = location.state?.fileName || 'unknown_file.exe';
  const fileSize = location.state?.fileSize ? parseInt(location.state.fileSize) : 0;
  const sha256Hash = Array.from({ length: 64 }, () => 
    Math.floor(Math.random() * 16).toString(16)
  ).join('');

  useEffect(() => {
    if (!location.state?.fileName) {
      navigate('/scanner');
    }
  }, [location.state?.fileName, navigate]);

  const handleDownloadReport = () => {
    // Simulate PDF download
    alert('PDF report download would start here');
  };

  return (
    <div className="relative min-h-screen pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 sunny-grid opacity-10" />
      
      <div className="container relative z-10 mx-auto px-4 max-w-5xl">
        {/* Page Header */}
        <div className="text-center mb-12 space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            <span className="text-orange-600">Scan Results</span>
          </h1>
        </div>

        {/* Status Card */}
        <div className={`sunny-card p-8 mb-8 animate-fade-in-up animation-delay-200 ${
          result.isSafe ? 'border-green-500/50' : 'border-red-500/50'
        }`}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {result.isSafe ? (
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                  <Shield className="w-8 h-8 text-green-500" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center">
                  <AlertTriangle className="w-8 h-8 text-red-500" />
                </div>
              )}
              <div>
                <Badge 
                  variant={result.isSafe ? 'default' : 'destructive'}
                  className="text-lg px-4 py-2 mb-2"
                >
                  {result.isSafe ? '🟢 SAFE' : '🔴 MALWARE DETECTED'}
                </Badge>
                <p className="text-muted-foreground">
                  Confidence: <span className="text-foreground font-bold">{result.confidence}%</span>
                </p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button
                onClick={handleDownloadReport}
                className="bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate('/scanner')}
                className="border-blue-400/50 hover:border-blue-500 text-blue-600 hover:text-blue-700"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Scan Another
              </Button>
            </div>
          </div>
        </div>

        {/* File Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="sunny-card p-6 animate-fade-in-up animation-delay-400">
            <h3 className="text-xl font-bold text-orange-600 mb-4">File Details</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">File Name</p>
                <p className="font-medium break-all">{fileName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">File Size</p>
                <p className="font-medium">{(fileSize / 1024).toFixed(2)} KB</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">SHA-256 Hash</p>
                <p className="font-mono text-xs break-all text-orange-600">{sha256Hash}</p>
              </div>
            </div>
          </div>

          <div className="sunny-card p-6 animate-fade-in-up animation-delay-600">
            <h3 className="text-xl font-bold text-purple-600 mb-4">Analysis Results</h3>
            <div className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Classification</p>
                <p className="font-medium">{result.malwareType || 'Clean File'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Risk Level</p>
                <Badge variant={result.isSafe ? 'default' : 'destructive'}>
                  {result.riskLevel}
                </Badge>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Detection Confidence</p>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${result.isSafe ? 'bg-green-500' : 'bg-red-500'}`}
                      style={{ width: `${result.confidence}%` }}
                    />
                  </div>
                  <span className="font-bold">{result.confidence}%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Action */}
        <div className="sunny-card p-8 animate-fade-in-up animation-delay-800">
          <h3 className="text-xl font-bold text-blue-600 mb-4">Recommended Action</h3>
          {result.isSafe ? (
            <div className="space-y-3">
              <p className="text-muted-foreground leading-relaxed">
                ✅ This file appears to be safe based on our analysis. No malicious patterns or behaviors were detected.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                However, always exercise caution when opening files from unknown sources. Keep your antivirus software updated and maintain regular system backups.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-red-400 font-medium leading-relaxed">
                ⚠️ DANGER: This file has been identified as malware. Do NOT execute or open this file.
              </p>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                <p className="font-medium mb-2">Immediate Actions Required:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Delete the file immediately from your system</li>
                  <li>Run a full system scan with updated antivirus software</li>
                  <li>Change passwords if you suspect data compromise</li>
                  <li>Monitor your system for unusual activity</li>
                  <li>Consider restoring from a clean backup if infection is confirmed</li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Technical Details */}
        <div className="sunny-card p-8 mt-8 animate-fade-in-up animation-delay-1000">
          <h3 className="text-xl font-bold text-red-600 mb-4">Technical Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <p className="text-muted-foreground mb-1">Scan Method</p>
              <p className="font-medium">ML Ensemble Analysis</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Models Used</p>
              <p className="font-medium">Random Forest, XGBoost, CNN</p>
            </div>
            <div>
              <p className="text-muted-foreground mb-1">Scan Duration</p>
              <p className="font-medium">1.8 seconds</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
