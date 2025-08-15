import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, TrendingDown, Users, DollarSign, Target, Calendar, BarChart3, PieChart, MapPin, Clock, Star, AlertTriangle, CheckCircle, ArrowRight, Filter, Download, RefreshCw, Eye, Phone, Mail, MessageSquare, Plus, MoreHorizontal, Zap, Brain, TrendingUp as TrendUp } from 'lucide-react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart as RechartsPieChart, Cell, Pie, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LabelList } from 'recharts';
interface KPITileProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  description: string;
  icon: React.ReactNode;
  sparklineData?: number[];
}
const KPITile: React.FC<KPITileProps> = ({
  title,
  value,
  change,
  trend,
  description,
  icon
}) => {
  const [animatedValue, setAnimatedValue] = useState(0);
  const numericValue = parseFloat(value.replace(/[^0-9.-]+/g, ''));
  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const increment = numericValue / 50;
      const counter = setInterval(() => {
        start += increment;
        if (start >= numericValue) {
          setAnimatedValue(numericValue);
          clearInterval(counter);
        } else {
          setAnimatedValue(start);
        }
      }, 20);
    }, 200);
    return () => clearTimeout(timer);
  }, [numericValue]);
  const formatValue = (val: number) => {
    if (value.includes('$')) return `$${val.toLocaleString()}`;
    if (value.includes('%')) return `${val.toFixed(1)}%`;
    return val.toLocaleString();
  };
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} whileHover={{
    y: -2,
    boxShadow: "0 8px 25px rgba(0,0,0,0.1)"
  }} className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:bg-card/70 transition-all duration-300 group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`p-2 rounded-lg ${trend === 'up' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
            {icon}
          </div>
          <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        </div>
        <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${trend === 'up' ? 'text-emerald-600 bg-emerald-50' : 'text-red-500 bg-red-50'}`}>
          {trend === 'up' ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
          {change}
        </div>
      </div>
      
      <div className="mb-3">
        <span className="text-3xl font-bold text-foreground">
          {formatValue(animatedValue)}
        </span>
      </div>
      
      <p className="text-xs text-muted-foreground mb-3">{description}</p>
      
      {/* Mini Sparkline */}
      <div className="h-8 flex items-end space-x-1">
        {[...Array(12)].map((_, i) => <motion.div key={i} initial={{
        height: 0
      }} animate={{
        height: Math.random() * 20 + 4
      }} transition={{
        delay: i * 0.05,
        duration: 0.3
      }} className={`w-1 rounded-full ${trend === 'up' ? 'bg-emerald-200' : 'bg-red-200'}`} />)}
      </div>
    </motion.div>;
};
interface ChartCardProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
}
const ChartCard: React.FC<ChartCardProps> = ({
  title,
  subtitle,
  children,
  actions
}) => {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:bg-card/60 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{title}</h3>
          {subtitle && <p className="text-sm text-muted-foreground mt-1">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center space-x-2">{actions}</div>}
      </div>
      {children}
    </motion.div>;
};
const ActivityFeedItem: React.FC<{
  type: 'email' | 'call' | 'meeting' | 'deal' | 'task';
  title: string;
  description: string;
  time: string;
  priority?: 'high' | 'medium' | 'low';
}> = ({
  type,
  title,
  description,
  time,
  priority = 'medium'
}) => {
  const getIcon = () => {
    switch (type) {
      case 'email':
        return <Mail size={16} />;
      case 'call':
        return <Phone size={16} />;
      case 'meeting':
        return <Calendar size={16} />;
      case 'deal':
        return <DollarSign size={16} />;
      case 'task':
        return <CheckCircle size={16} />;
      default:
        return <MessageSquare size={16} />;
    }
  };
  const getPriorityColor = () => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-amber-500 bg-amber-50';
      case 'low':
        return 'border-l-emerald-500 bg-emerald-50';
      default:
        return 'border-l-muted bg-muted/20';
    }
  };
  return <motion.div initial={{
    opacity: 0,
    x: -10
  }} animate={{
    opacity: 1,
    x: 0
  }} whileHover={{
    x: 4
  }} className={`border-l-4 ${getPriorityColor()} p-4 rounded-r-lg cursor-pointer transition-all duration-200`}>
      <div className="flex items-start space-x-3">
        <div className="p-2 bg-background rounded-lg">
          {getIcon()}
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-foreground text-sm">{title}</h4>
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-muted-foreground">{time}</span>
            <button className="text-xs text-primary hover:underline">View</button>
          </div>
        </div>
      </div>
    </motion.div>;
};
const LeaderboardCard: React.FC<{
  title: string;
  data: Array<{
    name: string;
    value: string;
    avatar?: string;
    trend?: 'up' | 'down';
  }>;
}> = ({
  title,
  data
}) => {
  return <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4">{title}</h3>
      <div className="space-y-3">
        {data.map((item, index) => <motion.div key={index} initial={{
        opacity: 0,
        x: -10
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        delay: index * 0.1
      }} className="flex items-center justify-between p-3 bg-background/50 rounded-lg hover:bg-accent/30 transition-colors">
            <div className="flex items-center space-x-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${index === 0 ? 'bg-amber-100 text-amber-600' : index === 1 ? 'bg-gray-100 text-gray-600' : index === 2 ? 'bg-orange-100 text-orange-600' : 'bg-muted text-muted-foreground'}`}>
                {index + 1}
              </div>
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center">
                <span className="text-primary-foreground text-xs font-bold">
                  {item.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <span className="font-medium text-foreground text-sm">{item.name}</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-foreground">{item.value}</span>
              {item.trend && <div className={item.trend === 'up' ? 'text-emerald-600' : 'text-red-500'}>
                  {item.trend === 'up' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
                </div>}
            </div>
          </motion.div>)}
      </div>
    </div>;
};
const AIInsightCard: React.FC<{
  type: 'risk' | 'opportunity' | 'forecast' | 'action';
  title: string;
  description: string;
  confidence: number;
  action: string;
}> = ({
  type,
  title,
  description,
  confidence,
  action
}) => {
  const getTypeConfig = () => {
    switch (type) {
      case 'risk':
        return {
          icon: <AlertTriangle size={16} />,
          color: 'from-red-50 to-orange-50 border-red-200',
          iconBg: 'bg-red-100 text-red-600'
        };
      case 'opportunity':
        return {
          icon: <TrendUp size={16} />,
          color: 'from-emerald-50 to-green-50 border-emerald-200',
          iconBg: 'bg-emerald-100 text-emerald-600'
        };
      case 'forecast':
        return {
          icon: <BarChart3 size={16} />,
          color: 'from-blue-50 to-indigo-50 border-blue-200',
          iconBg: 'bg-blue-100 text-blue-600'
        };
      case 'action':
        return {
          icon: <Zap size={16} />,
          color: 'from-purple-50 to-violet-50 border-purple-200',
          iconBg: 'bg-purple-100 text-purple-600'
        };
    }
  };
  const config = getTypeConfig();
  return <motion.div initial={{
    opacity: 0,
    scale: 0.95
  }} animate={{
    opacity: 1,
    scale: 1
  }} whileHover={{
    scale: 1.02
  }} className={`bg-gradient-to-r ${config.color} border rounded-xl p-4 cursor-pointer transition-all duration-200`}>
      <div className="flex items-start space-x-3">
        <div className={`p-2 rounded-lg ${config.iconBg}`}>
          {config.icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold text-foreground text-sm">{title}</h4>
            <div className="flex items-center space-x-1">
              <Brain size={12} className="text-primary" />
              <span className="text-xs text-muted-foreground">{confidence}%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-3">{description}</p>
          <button className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded-md hover:bg-primary/90 transition-colors font-medium">
            {action}
          </button>
        </div>
      </div>
    </motion.div>;
};
export const DashboardPage: React.FC = () => {
  const [dateRange, setDateRange] = useState('7d');
  const [selectedSegment, setSelectedSegment] = useState('all');
  const kpiData = [{
    title: "Pipeline Value",
    value: "$2,450,000",
    change: "+12.5%",
    trend: "up" as const,
    description: "Total pipeline value this quarter",
    icon: <DollarSign size={16} />
  }, {
    title: "Win Rate",
    value: "68.5%",
    change: "+4.2%",
    trend: "up" as const,
    description: "Deals closed successfully",
    icon: <Target size={16} />
  }, {
    title: "Forecast",
    value: "$890,000",
    change: "-2.1%",
    trend: "down" as const,
    description: "Expected revenue this month",
    icon: <TrendingUp size={16} />
  }, {
    title: "SQLs Created",
    value: "156",
    change: "+18.3%",
    trend: "up" as const,
    description: "Sales qualified leads this week",
    icon: <Users size={16} />
  }];
  const activityFeed = [{
    type: 'deal' as const,
    title: 'Deal moved to Negotiation',
    description: 'Acme Corp - Enterprise Plan ($50,000)',
    time: '2 minutes ago',
    priority: 'high' as const
  }, {
    type: 'email' as const,
    title: 'Email opened by prospect',
    description: 'John Smith from TechStart Inc.',
    time: '15 minutes ago',
    priority: 'medium' as const
  }, {
    type: 'meeting' as const,
    title: 'Demo completed',
    description: 'Product demo with Sarah Johnson',
    time: '1 hour ago',
    priority: 'medium' as const
  }, {
    type: 'call' as const,
    title: 'Follow-up call scheduled',
    description: 'Discovery call with Global Systems',
    time: '2 hours ago',
    priority: 'low' as const
  }];
  const leaderboardData = [{
    name: 'Sarah Johnson',
    value: '$125K',
    trend: 'up' as const
  }, {
    name: 'Mike Chen',
    value: '$98K',
    trend: 'up' as const
  }, {
    name: 'Emily Davis',
    value: '$87K',
    trend: 'down' as const
  }, {
    name: 'Alex Rodriguez',
    value: '$76K',
    trend: 'up' as const
  }];
  const aiInsights = [{
    type: 'risk' as const,
    title: 'Deal at Risk',
    description: 'Acme Corp deal ($50K) shows declining engagement. Last activity 8 days ago.',
    confidence: 87,
    action: 'Schedule Follow-up'
  }, {
    type: 'opportunity' as const,
    title: 'Hot Lead',
    description: 'TechStart Inc. visited pricing page 5x today. High intent score: 92/100.',
    confidence: 92,
    action: 'Reach Out Now'
  }, {
    type: 'forecast' as const,
    title: 'Forecast Override',
    description: 'Q4 forecast may exceed target by 15% based on current pipeline velocity.',
    confidence: 78,
    action: 'Review Forecast'
  }, {
    type: 'action' as const,
    title: 'Next Best Action',
    description: 'Send pricing proposal to 3 deals in negotiation stage for maximum impact.',
    confidence: 85,
    action: 'Send Proposals'
  }];
  return <div className="p-6 space-y-6 max-w-7xl mx-auto">
      {/* Dashboard Header */}
      <motion.div initial={{
      opacity: 0,
      y: -10
    }} animate={{
      opacity: 1,
      y: 0
    }} className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Good morning, Sam</h1>
          <p className="text-muted-foreground">Here's what's happening with your sales today.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
          {/* Date Range Picker */}
          <div className="flex bg-muted rounded-lg p-1">
            {['Today', '7d', '30d', 'QTD'].map(range => <button key={range} onClick={() => setDateRange(range.toLowerCase())} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${dateRange === range.toLowerCase() ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>
                {range}
              </button>)}
          </div>

          {/* Segment Chips */}
          <div className="flex items-center space-x-2">
            {['All', 'Enterprise', 'Mid-Market', 'SMB'].map(segment => <button key={segment} onClick={() => setSelectedSegment(segment.toLowerCase())} className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all duration-200 ${selectedSegment === segment.toLowerCase() ? 'bg-primary text-primary-foreground border-primary' : 'bg-background text-muted-foreground border-border hover:border-primary/50'}`}>
                {segment}
              </button>)}
          </div>
        </div>
      </motion.div>

      {/* KPI Tiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiData.map((kpi, index) => <motion.div key={index} initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: index * 0.1
      }}>
            <KPITile {...kpi} />
          </motion.div>)}
      </div>

      {/* Primary Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Revenue Trend Chart - Takes 2 columns */}
        <div className="xl:col-span-2">
          <ChartCard title="Revenue Trend" subtitle="Monthly recurring revenue with goal tracking" actions={<div className="flex items-center space-x-2">
                <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
                  <Download size={16} />
                </button>
                <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
                  <RefreshCw size={16} />
                </button>
              </div>}>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={[{
                month: 'Jan',
                revenue: 45000,
                goal: 50000,
                deals: 12
              }, {
                month: 'Feb',
                revenue: 52000,
                goal: 55000,
                deals: 15
              }, {
                month: 'Mar',
                revenue: 48000,
                goal: 60000,
                deals: 11
              }, {
                month: 'Apr',
                revenue: 61000,
                goal: 65000,
                deals: 18
              }, {
                month: 'May',
                revenue: 55000,
                goal: 70000,
                deals: 14
              }, {
                month: 'Jun',
                revenue: 67000,
                goal: 75000,
                deals: 20
              }, {
                month: 'Jul',
                revenue: 72000,
                goal: 80000,
                deals: 22
              }, {
                month: 'Aug',
                revenue: 69000,
                goal: 85000,
                deals: 19
              }, {
                month: 'Sep',
                revenue: 78000,
                goal: 90000,
                deals: 24
              }, {
                month: 'Oct',
                revenue: 85000,
                goal: 95000,
                deals: 26
              }, {
                month: 'Nov',
                revenue: 92000,
                goal: 100000,
                deals: 28
              }, {
                month: 'Dec',
                revenue: 98000,
                goal: 105000,
                deals: 30
              }]}>
                  <defs>
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="goalGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.3} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                  fontSize: 12,
                  fill: '#6B7280'
                }} />
                  <YAxis axisLine={false} tickLine={false} tick={{
                  fontSize: 12,
                  fill: '#6B7280'
                }} tickFormatter={value => `$${(value / 1000).toFixed(0)}K`} />
                  <Tooltip contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} formatter={(value: any, name: string) => [name === 'revenue' ? `$${value.toLocaleString()}` : name === 'goal' ? `$${value.toLocaleString()}` : value, name === 'revenue' ? 'Actual Revenue' : name === 'goal' ? 'Goal' : 'Deals Closed']} />
                  <Area type="monotone" dataKey="goal" stroke="#10B981" strokeWidth={2} strokeDasharray="5 5" fill="url(#goalGradient)" fillOpacity={0.1} />
                  <Area type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={3} fill="url(#revenueGradient)" dot={{
                  fill: '#3B82F6',
                  strokeWidth: 2,
                  r: 4
                }} activeDot={{
                  r: 6,
                  stroke: '#3B82F6',
                  strokeWidth: 2
                }} />
                  <Legend wrapperStyle={{
                  paddingTop: '20px'
                }} iconType="line" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        {/* Sales Funnel - Takes 1 column */}
        <ChartCard title="Sales Funnel" subtitle="Lead conversion through pipeline stages">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[{
              stage: 'Leads',
              count: 1250,
              conversion: 100,
              color: '#E5E7EB'
            }, {
              stage: 'MQL',
              count: 875,
              conversion: 70,
              color: '#93C5FD'
            }, {
              stage: 'SQL',
              count: 525,
              conversion: 42,
              color: '#60A5FA'
            }, {
              stage: 'Opportunity',
              count: 315,
              conversion: 25,
              color: '#3B82F6'
            }, {
              stage: 'Won',
              count: 189,
              conversion: 15,
              color: '#1D4ED8'
            }]} layout="horizontal" margin={{
              top: 20,
              right: 30,
              left: 20,
              bottom: 5
            }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.3} />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="stage" axisLine={false} tickLine={false} tick={{
                fontSize: 12,
                fill: '#6B7280'
              }} width={80} />
                <Tooltip contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }} formatter={(value: any, name: string) => [name === 'count' ? `${value} leads` : `${value}%`, name === 'count' ? 'Count' : 'Conversion Rate']} />
                <Bar dataKey="count" fill="#3B82F6" radius={[0, 4, 4, 0]}>
                  <LabelList dataKey="conversion" position="right" formatter={(value: any) => `${value}%`} style={{
                  fontSize: '12px',
                  fill: '#6B7280'
                }} />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Secondary Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Pipeline by Stage */}
        <ChartCard title="Pipeline by Stage" subtitle="Deal distribution across sales stages">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RechartsPieChart>
                <Pie data={[{
                name: 'Prospecting',
                value: 35,
                fill: '#3B82F6'
              }, {
                name: 'Qualification',
                value: 25,
                fill: '#10B981'
              }, {
                name: 'Proposal',
                value: 20,
                fill: '#F59E0B'
              }, {
                name: 'Negotiation',
                value: 15,
                fill: '#7C3AED'
              }, {
                name: 'Closed Won',
                value: 5,
                fill: '#F97316'
              }]} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
                  {[{
                  name: 'Prospecting',
                  value: 35,
                  fill: '#3B82F6'
                }, {
                  name: 'Qualification',
                  value: 25,
                  fill: '#10B981'
                }, {
                  name: 'Proposal',
                  value: 20,
                  fill: '#F59E0B'
                }, {
                  name: 'Negotiation',
                  value: 15,
                  fill: '#7C3AED'
                }, {
                  name: 'Closed Won',
                  value: 5,
                  fill: '#F97316'
                }].map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} />)}
                  <LabelList dataKey="value" position="outside" formatter={(value: any) => `${value}%`} style={{
                  fontSize: '12px',
                  fill: '#374151'
                }} />
                </Pie>
                <Tooltip contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }} formatter={(value: any) => [`${value}%`, 'Percentage']} />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{
                fontSize: '12px'
              }} />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* Team Performance */}
        <ChartCard title="Team Performance" subtitle="Monthly bookings by sales rep">
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[{
              name: 'Sarah J.',
              current: 125000,
              target: 100000
            }, {
              name: 'Mike C.',
              current: 98000,
              target: 100000
            }, {
              name: 'Emily D.',
              current: 87000,
              target: 100000
            }, {
              name: 'Alex R.',
              current: 76000,
              target: 100000
            }, {
              name: 'Lisa W.',
              current: 112000,
              target: 100000
            }, {
              name: 'David K.',
              current: 89000,
              target: 100000
            }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.3} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{
                fontSize: 11,
                fill: '#6B7280'
              }} />
                <YAxis axisLine={false} tickLine={false} tick={{
                fontSize: 12,
                fill: '#6B7280'
              }} tickFormatter={value => `$${(value / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }} formatter={(value: any, name: string) => [`$${value.toLocaleString()}`, name === 'current' ? 'Current' : 'Target']} />
                <Bar dataKey="target" fill="#E5E7EB" radius={[4, 4, 0, 0]} />
                <Bar dataKey="current" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Legend />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Operational Views Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Feed */}
        <div className="lg:col-span-2">
          <ChartCard title="Activity Feed" subtitle="Recent sales activities and updates" actions={<button className="text-sm text-primary hover:underline flex items-center">
                View All <ArrowRight size={14} className="ml-1" />
              </button>}>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {activityFeed.map((activity, index) => <ActivityFeedItem key={index} {...activity} />)}
            </div>
          </ChartCard>
        </div>

        {/* Leaderboard */}
        <LeaderboardCard title="Top Performers" data={leaderboardData} />
      </div>

      {/* AI Insights Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-semibold text-foreground">AI Insights</h2>
            <p className="text-sm text-muted-foreground">Powered by machine learning analysis</p>
          </div>
          <button className="text-sm text-primary hover:underline flex items-center">
            View All Insights <ArrowRight size={14} className="ml-1" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {aiInsights.map((insight, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: index * 0.1
        }}>
              <AIInsightCard {...insight} />
            </motion.div>)}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {[{
          label: 'Import CSV',
          icon: <Download size={16} />
        }, {
          label: 'Create Playbook',
          icon: <PieChart size={16} />
        }, {
          label: 'New Sequence',
          icon: <Mail size={16} />
        }, {
          label: 'Add Contact',
          icon: <Users size={16} />
        }, {
          label: 'Create Deal',
          icon: <DollarSign size={16} />
        }, {
          label: 'Connect Integration',
          icon: <Zap size={16} />
        }].map((action, index) => <motion.button key={index} whileHover={{
          scale: 1.02
        }} whileTap={{
          scale: 0.98
        }} className="flex flex-col items-center space-y-2 p-4 bg-background border border-border rounded-lg hover:bg-accent/30 transition-all duration-200">
              <div className="p-2 bg-primary/10 text-primary rounded-lg">
                {action.icon}
              </div>
              <span className="text-xs font-medium text-foreground text-center">{action.label}</span>
            </motion.button>)}
        </div>
      </div>
    </div>;
};