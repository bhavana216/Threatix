import { useState } from 'react';
import { Lock, Users, Activity, Database, RefreshCw, FileText, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';

const adminStats = [
  { label: 'Total Users', value: '1,247', icon: Users, color: '#4A90E2' },
  { label: 'Total Scans', value: '12,847', icon: Activity, color: '#FF8C42' },
  { label: 'Malware Detected', value: '1,234', icon: AlertCircle, color: '#F39C12' },
  { label: 'Dataset Size', value: '500K', icon: Database, color: '#2ECC71' },
];

const scanLogs = [
  { id: 1, user: 'user@example.com', file: 'document.pdf', result: 'Safe', time: '2024-02-01 14:23' },
  { id: 2, user: 'admin@threatix.com', file: 'malware.exe', result: 'Malware', time: '2024-02-01 14:15' },
  { id: 3, user: 'test@test.com', file: 'app.apk', result: 'Safe', time: '2024-02-01 14:08' },
  { id: 4, user: 'user2@example.com', file: 'suspicious.dll', result: 'Malware', time: '2024-02-01 13:55' },
  { id: 5, user: 'demo@demo.com', file: 'archive.zip', result: 'Safe', time: '2024-02-01 13:42' },
];

const errorLogs = [
  { id: 1, type: 'Upload Error', message: 'File size exceeded limit', time: '2024-02-01 14:30' },
  { id: 2, type: 'Model Error', message: 'Feature extraction timeout', time: '2024-02-01 13:20' },
  { id: 3, type: 'System Error', message: 'Database connection lost', time: '2024-02-01 12:15' },
];

export function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isRetraining, setIsRetraining] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple demo authentication
    if (username === 'admin' && password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Invalid credentials. Try admin/admin123');
    }
  };

  const handleRetrain = async () => {
    setIsRetraining(true);
    // Simulate retraining
    await new Promise(resolve => setTimeout(resolve, 3000));
    setIsRetraining(false);
    alert('Model retraining completed successfully!');
  };

  const handleDatasetUpload = () => {
    alert('Dataset upload functionality would be implemented here');
  };

    if (!isAuthenticated) {
    return (
      <div className="relative min-h-screen pt-24 pb-16 flex items-center justify-center">
        {/* Background */}
        <div className="absolute inset-0 sunny-grid opacity-10" />
        
        <div className="container relative z-10 mx-auto px-4 max-w-md">
          <Card className="sunny-card border-none animate-fade-in-up">
            <CardHeader className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full" style={{ backgroundColor: '#4A90E233', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Lock className="w-8 h-8" style={{ color: '#4A90E2' }} />
              </div>
              <CardTitle className="text-3xl text-orange-600">Admin Login</CardTitle>
              <p className="text-muted-foreground">Enter your credentials to access the admin panel</p>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter username"
                    className="bg-background/50"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="bg-background/50"
                  />
                </div>
                {loginError && (
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>{loginError}</AlertDescription>
                  </Alert>
                )}
                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 text-white"
                >
                  Login
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 sunny-grid opacity-10" />
      
      <div className="container relative z-10 mx-auto px-4 max-w-7xl">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-12 animate-fade-in-up">
          <div>
            <h1 className="text-5xl font-bold tracking-tight">
              <span className="text-orange-600">Admin Panel</span>
            </h1>
            <p className="text-xl text-muted-foreground mt-2">System management and monitoring</p>
          </div>
          <Button
            variant="outline"
            onClick={() => setIsAuthenticated(false)}
            className="border-red-500/50 hover:border-red-500"
          >
            Logout
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {adminStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
                <Card
                  key={stat.label}
                  className="sunny-card border-none animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: `${stat.color}33` }}>
                      <Icon className="w-6 h-6" style={{ color: stat.color }} />
                    </div>
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Dataset Management */}
        <Card className="sunny-card border-none mb-8 animate-fade-in-up animation-delay-400">
          <CardHeader>
            <CardTitle className="text-blue-600 flex items-center gap-3">
              <Database className="w-6 h-6" />
              Dataset Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p className="text-muted-foreground mb-2">
                  Current dataset contains 500,000 samples (250K malware, 250K benign)
                </p>
                <p className="text-sm text-muted-foreground">
                  Last updated: February 1, 2026
                </p>
              </div>
              <Button
                onClick={handleDatasetUpload}
                className="bg-gradient-to-r from-orange-500 to-blue-500 hover:from-orange-600 hover:to-blue-600 text-white"
              >
                <Database className="w-4 h-4 mr-2" />
                Upload Dataset
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Model Control */}
        <Card className="sunny-card border-none mb-8 animate-fade-in-up animation-delay-600">
          <CardHeader>
            <CardTitle className="text-purple-600 flex items-center gap-3">
              <RefreshCw className="w-6 h-6" />
              Model Control
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <p className="text-muted-foreground mb-2">
                  Retrain models with latest dataset to improve detection accuracy
                </p>
                <p className="text-sm text-muted-foreground">
                  Last training: January 28, 2026 • Duration: 2h 15m
                </p>
              </div>
              <Button
                onClick={handleRetrain}
                disabled={isRetraining}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
              >
                {isRetraining ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Retraining...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Retrain Models
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Scan Logs */}
        <Card className="sunny-card border-none mb-8 animate-fade-in-up animation-delay-800">
          <CardHeader>
            <CardTitle className="text-blue-600 flex items-center gap-3">
              <Activity className="w-6 h-6" />
              Recent Scan Logs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>File</TableHead>
                  <TableHead>Result</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scanLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.user}</TableCell>
                    <TableCell>{log.file}</TableCell>
                    <TableCell>
                      <Badge variant={log.result === 'Safe' ? 'default' : 'destructive'}>
                        {log.result}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{log.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Error Logs */}
        <Card className="sunny-card border-none animate-fade-in-up animation-delay-1000">
          <CardHeader>
            <CardTitle className="text-red-600 flex items-center gap-3">
              <FileText className="w-6 h-6" />
              Error Logs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Timestamp</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {errorLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell>
                      <Badge variant="destructive">{log.type}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{log.message}</TableCell>
                    <TableCell className="text-muted-foreground">{log.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
