import { TrendingUp, Shield, AlertTriangle, FileCheck, Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { BarChart, Bar, PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const statsData = [
  { label: 'Total Scanned', value: '12,847', icon: FileCheck, color: '#FF8C42', bgColor: 'from-orange-500/15 to-orange-500/3' },
  { label: 'Malware Detected', value: '1,234', icon: AlertTriangle, color: '#F39C12', bgColor: 'from-yellow-500/15 to-yellow-500/3' },
  { label: 'Safe Files', value: '11,613', icon: Shield, color: '#2ECC71', bgColor: 'from-green-500/15 to-green-500/3' },
  { label: 'Accuracy Rate', value: '99.8%', icon: Activity, color: '#4A90E2', bgColor: 'from-blue-500/15 to-blue-500/3' },
];

const pieData = [
  { name: 'Safe Files', value: 11613, color: '#2ECC71' },
  { name: 'Malware', value: 1234, color: '#F39C12' },
];

const barData = [
  { name: 'Trojan', count: 456 },
  { name: 'Ransomware', count: 312 },
  { name: 'Spyware', count: 234 },
  { name: 'Worm', count: 156 },
  { name: 'Virus', count: 76 },
];

const trendData = [
  { month: 'Jan', scans: 980, malware: 98 },
  { month: 'Feb', scans: 1120, malware: 112 },
  { month: 'Mar', scans: 1450, malware: 145 },
  { month: 'Apr', scans: 1680, malware: 134 },
  { month: 'May', scans: 1890, malware: 151 },
  { month: 'Jun', scans: 2127, malware: 170 },
];

const recentScans = [
  { id: 1, file: 'document.pdf', status: 'Safe', time: '2 min ago', risk: 'Low' },
  { id: 2, file: 'installer.exe', status: 'Malware', time: '15 min ago', risk: 'Critical' },
  { id: 3, file: 'archive.zip', status: 'Safe', time: '1 hour ago', risk: 'Low' },
  { id: 4, file: 'app.apk', status: 'Safe', time: '2 hours ago', risk: 'Low' },
  { id: 5, file: 'update.dll', status: 'Malware', time: '3 hours ago', risk: 'High' },
];

export function AnalyticsPage() {
  return (
    <div className="relative min-h-screen pt-24 pb-16">
      {/* Background */}
      <div className="absolute inset-0 sunny-grid opacity-10" />
      
      <div className="container relative z-10 mx-auto px-4 max-w-7xl">
        {/* Page Header */}
        <div className="text-center mb-12 space-y-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-orange-600">
            Security Analytics
          </h1>
          <p className="text-xl text-gray-700">
            Real-time insights into threat detection and system performance
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statsData.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card 
                key={stat.label}
                className="border-none animate-fade-in-up"
                style={{
                  animationDelay: `${index * 100}ms`,
                  background: 'rgba(0, 0, 0, 0.4)',
                  borderColor: stat.color,
                  borderWidth: '1px',
                  boxShadow: `0 0 20px ${stat.color}20, inset 0 0 20px ${stat.color}10`,
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div 
                      className="w-12 h-12 rounded-lg flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${stat.color}33, ${stat.color}11)`,
                      }}
                    >
                      <Icon className="w-6 h-6" style={{ color: stat.color }} />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-400" />
                  </div>
                  <p className="text-3xl font-bold mb-1" style={{ color: stat.color }}>{stat.value}</p>
                  <p className="text-sm text-purple-300/70">{stat.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Pie Chart */}
          <Card 
            className="border-none animate-fade-in-up animation-delay-400"
            style={{
              background: 'rgba(255, 140, 66, 0.05)',
              borderColor: 'rgba(255, 140, 66, 0.3)',
              borderWidth: '1px',
              boxShadow: '0 0 20px rgba(255, 140, 66, 0.1), inset 0 0 20px rgba(255, 140, 66, 0.05)',
            }}
          >
            <CardHeader>
              <CardTitle className="text-orange-600">Malware vs Safe Files</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid rgba(255, 140, 66, 0.3)',
                      borderRadius: '8px'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Bar Chart */}
          <Card 
            className="border-none animate-fade-in-up animation-delay-600"
            style={{
              background: 'rgba(139, 92, 246, 0.05)',
              borderColor: 'rgba(139, 92, 246, 0.3)',
              borderWidth: '1px',
              boxShadow: '0 0 20px rgba(139, 92, 246, 0.1), inset 0 0 20px rgba(139, 92, 246, 0.05)',
            }}
          >
            <CardHeader>
              <CardTitle className="text-purple-600">Malware Types Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={barData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 92, 246, 0.2)" />
                  <XAxis dataKey="name" stroke="rgba(139, 92, 246, 0.7)" />
                  <YAxis stroke="rgba(139, 92, 246, 0.7)" />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="count" fill="#a855f7" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Line Chart */}
        <Card 
          className="border-none mb-8 animate-fade-in-up animation-delay-800"
          style={{
            background: 'rgba(0, 128, 255, 0.05)',
            borderColor: 'rgba(0, 128, 255, 0.3)',
            borderWidth: '1px',
            boxShadow: '0 0 20px rgba(0, 128, 255, 0.1), inset 0 0 20px rgba(0, 128, 255, 0.05)',
          }}
        >
          <CardHeader>
            <CardTitle className="text-blue-600">Detection Trends (Last 6 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0, 128, 255, 0.2)" />
                <XAxis dataKey="month" stroke="rgba(0, 128, 255, 0.7)" />
                <YAxis stroke="rgba(0, 128, 255, 0.7)" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid rgba(0, 128, 255, 0.3)',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line type="monotone" dataKey="scans" stroke="#0080ff" strokeWidth={2} name="Total Scans" />
                <Line type="monotone" dataKey="malware" stroke="#ff3366" strokeWidth={2} name="Malware Detected" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Scans Table */}
        <Card 
          className="border-none mb-8 animate-fade-in-up animation-delay-1000"
          style={{
            background: 'rgba(0, 0, 0, 0.4)',
            borderColor: 'rgba(255, 0, 127, 0.3)',
            borderWidth: '1px',
            boxShadow: '0 0 20px rgba(255, 0, 127, 0.1), inset 0 0 20px rgba(255, 0, 127, 0.05)',
          }}
        >
          <CardHeader>
            <CardTitle className="text-pink-400 neon-text">Recent Scan History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-cyan-500/20 hover:bg-cyan-500/5">
                  <TableHead className="text-cyan-400">File Name</TableHead>
                  <TableHead className="text-cyan-400">Status</TableHead>
                  <TableHead className="text-cyan-400">Risk Level</TableHead>
                  <TableHead className="text-cyan-400">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentScans.map((scan) => (
                  <TableRow key={scan.id} className="border-cyan-500/10 hover:bg-cyan-500/5 transition-colors duration-200">
                    <TableCell className="font-medium text-purple-200">{scan.file}</TableCell>
                    <TableCell>
                      <Badge 
                        className={scan.status === 'Safe' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}
                      >
                        {scan.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        className={scan.risk === 'Low' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-red-500/20 text-red-400'}
                      >
                        {scan.risk}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-purple-300/60">{scan.time}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Insights Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up animation-delay-1200">
          <Card 
            className="border-none"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              borderColor: 'rgba(0, 255, 255, 0.3)',
              borderWidth: '1px',
              boxShadow: '0 0 20px rgba(0, 255, 255, 0.1), inset 0 0 20px rgba(0, 255, 255, 0.05)',
            }}
          >
            <CardHeader>
              <CardTitle className="text-cyan-400 neon-text">Key Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-cyan-400 rounded-full mt-2" />
                <div>
                  <p className="font-medium text-cyan-300">Most Common Malware Type</p>
                  <p className="text-sm text-purple-300/70">Trojan (37% of detections)</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-purple-400 rounded-full mt-2" />
                <div>
                  <p className="font-medium text-purple-300">Detection Success Rate</p>
                  <p className="text-sm text-purple-300/70">99.8% accuracy with minimal false positives</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2" />
                <div>
                  <p className="font-medium text-blue-300">Peak Scan Time</p>
                  <p className="text-sm text-purple-300/70">2-4 PM daily (business hours)</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card 
            className="border-none"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              borderColor: 'rgba(165, 0, 255, 0.3)',
              borderWidth: '1px',
              boxShadow: '0 0 20px rgba(165, 0, 255, 0.1), inset 0 0 20px rgba(165, 0, 255, 0.05)',
            }}
          >
            <CardHeader>
              <CardTitle className="text-purple-400 neon-text">System Performance</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-purple-300">
                  <span>Average Scan Time</span>
                  <span className="font-bold">1.8s</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden border border-cyan-500/20">
                  <div className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400" style={{ width: '90%' }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-purple-300">
                  <span>Model Accuracy</span>
                  <span className="font-bold">99.8%</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden border border-purple-500/20">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-purple-400" style={{ width: '99.8%' }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-purple-300">
                  <span>System Uptime</span>
                  <span className="font-bold">99.9%</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden border border-blue-500/20">
                  <div className="h-full bg-gradient-to-r from-blue-500 to-blue-400" style={{ width: '99.9%' }} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
