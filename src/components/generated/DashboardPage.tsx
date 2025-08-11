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
  }} className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:bg-card/70 transition-all duration-300 group" data-magicpath-id="0" data-magicpath-path="DashboardPage.tsx">
      <div className="flex items-start justify-between mb-4" data-magicpath-id="1" data-magicpath-path="DashboardPage.tsx">
        <div className="flex items-center space-x-3" data-magicpath-id="2" data-magicpath-path="DashboardPage.tsx">
          <div className={`p-2 rounded-lg ${trend === 'up' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`} data-magicpath-id="3" data-magicpath-path="DashboardPage.tsx">
            {icon}
          </div>
          <h3 className="text-sm font-medium text-muted-foreground" data-magicpath-id="4" data-magicpath-path="DashboardPage.tsx">{title}</h3>
        </div>
        <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${trend === 'up' ? 'text-emerald-600 bg-emerald-50' : 'text-red-500 bg-red-50'}`} data-magicpath-id="5" data-magicpath-path="DashboardPage.tsx">
          {trend === 'up' ? <TrendingUp size={12} className="mr-1" data-magicpath-id="6" data-magicpath-path="DashboardPage.tsx" /> : <TrendingDown size={12} className="mr-1" data-magicpath-id="7" data-magicpath-path="DashboardPage.tsx" />}
          {change}
        </div>
      </div>
      
      <div className="mb-3" data-magicpath-id="8" data-magicpath-path="DashboardPage.tsx">
        <span className="text-3xl font-bold text-foreground" data-magicpath-id="9" data-magicpath-path="DashboardPage.tsx">
          {formatValue(animatedValue)}
        </span>
      </div>
      
      <p className="text-xs text-muted-foreground mb-3" data-magicpath-id="10" data-magicpath-path="DashboardPage.tsx">{description}</p>
      
      {/* Mini Sparkline */}
      <div className="h-8 flex items-end space-x-1" data-magicpath-id="11" data-magicpath-path="DashboardPage.tsx">
        {[...Array(12)].map((_, i) => <motion.div key={i} initial={{
        height: 0
      }} animate={{
        height: Math.random() * 20 + 4
      }} transition={{
        delay: i * 0.05,
        duration: 0.3
      }} className={`w-1 rounded-full ${trend === 'up' ? 'bg-emerald-200' : 'bg-red-200'}`} data-magicpath-id="12" data-magicpath-path="DashboardPage.tsx" />)}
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
  }} className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:bg-card/60 transition-all duration-300" data-magicpath-id="13" data-magicpath-path="DashboardPage.tsx">
      <div className="flex items-center justify-between mb-6" data-magicpath-id="14" data-magicpath-path="DashboardPage.tsx">
        <div data-magicpath-id="15" data-magicpath-path="DashboardPage.tsx">
          <h3 className="text-lg font-semibold text-foreground" data-magicpath-id="16" data-magicpath-path="DashboardPage.tsx">{title}</h3>
          {subtitle && <p className="text-sm text-muted-foreground mt-1" data-magicpath-id="17" data-magicpath-path="DashboardPage.tsx">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center space-x-2" data-magicpath-id="18" data-magicpath-path="DashboardPage.tsx">{actions}</div>}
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
        return <Mail size={16} data-magicpath-id="19" data-magicpath-path="DashboardPage.tsx" />;
      case 'call':
        return <Phone size={16} data-magicpath-id="20" data-magicpath-path="DashboardPage.tsx" />;
      case 'meeting':
        return <Calendar size={16} data-magicpath-id="21" data-magicpath-path="DashboardPage.tsx" />;
      case 'deal':
        return <DollarSign size={16} data-magicpath-id="22" data-magicpath-path="DashboardPage.tsx" />;
      case 'task':
        return <CheckCircle size={16} data-magicpath-id="23" data-magicpath-path="DashboardPage.tsx" />;
      default:
        return <MessageSquare size={16} data-magicpath-id="24" data-magicpath-path="DashboardPage.tsx" />;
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
  }} className={`border-l-4 ${getPriorityColor()} p-4 rounded-r-lg cursor-pointer transition-all duration-200`} data-magicpath-id="25" data-magicpath-path="DashboardPage.tsx">
      <div className="flex items-start space-x-3" data-magicpath-id="26" data-magicpath-path="DashboardPage.tsx">
        <div className="p-2 bg-background rounded-lg" data-magicpath-id="27" data-magicpath-path="DashboardPage.tsx">
          {getIcon()}
        </div>
        <div className="flex-1" data-magicpath-id="28" data-magicpath-path="DashboardPage.tsx">
          <h4 className="font-medium text-foreground text-sm" data-magicpath-id="29" data-magicpath-path="DashboardPage.tsx">{title}</h4>
          <p className="text-xs text-muted-foreground mt-1" data-magicpath-id="30" data-magicpath-path="DashboardPage.tsx">{description}</p>
          <div className="flex items-center justify-between mt-2" data-magicpath-id="31" data-magicpath-path="DashboardPage.tsx">
            <span className="text-xs text-muted-foreground" data-magicpath-id="32" data-magicpath-path="DashboardPage.tsx">{time}</span>
            <button className="text-xs text-primary hover:underline" data-magicpath-id="33" data-magicpath-path="DashboardPage.tsx">View</button>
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
  return <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6" data-magicpath-id="34" data-magicpath-path="DashboardPage.tsx">
      <h3 className="text-lg font-semibold text-foreground mb-4" data-magicpath-id="35" data-magicpath-path="DashboardPage.tsx">{title}</h3>
      <div className="space-y-3" data-magicpath-id="36" data-magicpath-path="DashboardPage.tsx">
        {data.map((item, index) => <motion.div key={index} initial={{
        opacity: 0,
        x: -10
      }} animate={{
        opacity: 1,
        x: 0
      }} transition={{
        delay: index * 0.1
      }} className="flex items-center justify-between p-3 bg-background/50 rounded-lg hover:bg-accent/30 transition-colors" data-magicpath-id="37" data-magicpath-path="DashboardPage.tsx">
            <div className="flex items-center space-x-3" data-magicpath-id="38" data-magicpath-path="DashboardPage.tsx">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${index === 0 ? 'bg-amber-100 text-amber-600' : index === 1 ? 'bg-gray-100 text-gray-600' : index === 2 ? 'bg-orange-100 text-orange-600' : 'bg-muted text-muted-foreground'}`} data-magicpath-id="39" data-magicpath-path="DashboardPage.tsx">
                {index + 1}
              </div>
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center" data-magicpath-id="40" data-magicpath-path="DashboardPage.tsx">
                <span className="text-primary-foreground text-xs font-bold" data-magicpath-id="41" data-magicpath-path="DashboardPage.tsx">
                  {item.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <span className="font-medium text-foreground text-sm" data-magicpath-id="42" data-magicpath-path="DashboardPage.tsx">{item.name}</span>
            </div>
            <div className="flex items-center space-x-2" data-magicpath-id="43" data-magicpath-path="DashboardPage.tsx">
              <span className="font-semibold text-foreground" data-magicpath-id="44" data-magicpath-path="DashboardPage.tsx">{item.value}</span>
              {item.trend && <div className={item.trend === 'up' ? 'text-emerald-600' : 'text-red-500'} data-magicpath-id="45" data-magicpath-path="DashboardPage.tsx">
                  {item.trend === 'up' ? <TrendingUp size={14} data-magicpath-id="46" data-magicpath-path="DashboardPage.tsx" /> : <TrendingDown size={14} data-magicpath-id="47" data-magicpath-path="DashboardPage.tsx" />}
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
          icon: <AlertTriangle size={16} data-magicpath-id="48" data-magicpath-path="DashboardPage.tsx" />,
          color: 'from-red-50 to-orange-50 border-red-200',
          iconBg: 'bg-red-100 text-red-600'
        };
      case 'opportunity':
        return {
          icon: <TrendUp size={16} data-magicpath-id="49" data-magicpath-path="DashboardPage.tsx" />,
          color: 'from-emerald-50 to-green-50 border-emerald-200',
          iconBg: 'bg-emerald-100 text-emerald-600'
        };
      case 'forecast':
        return {
          icon: <BarChart3 size={16} data-magicpath-id="50" data-magicpath-path="DashboardPage.tsx" />,
          color: 'from-blue-50 to-indigo-50 border-blue-200',
          iconBg: 'bg-blue-100 text-blue-600'
        };
      case 'action':
        return {
          icon: <Zap size={16} data-magicpath-id="51" data-magicpath-path="DashboardPage.tsx" />,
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
  }} className={`bg-gradient-to-r ${config.color} border rounded-xl p-4 cursor-pointer transition-all duration-200`} data-magicpath-id="52" data-magicpath-path="DashboardPage.tsx">
      <div className="flex items-start space-x-3" data-magicpath-id="53" data-magicpath-path="DashboardPage.tsx">
        <div className={`p-2 rounded-lg ${config.iconBg}`} data-magicpath-id="54" data-magicpath-path="DashboardPage.tsx">
          {config.icon}
        </div>
        <div className="flex-1" data-magicpath-id="55" data-magicpath-path="DashboardPage.tsx">
          <div className="flex items-center justify-between mb-2" data-magicpath-id="56" data-magicpath-path="DashboardPage.tsx">
            <h4 className="font-semibold text-foreground text-sm" data-magicpath-id="57" data-magicpath-path="DashboardPage.tsx">{title}</h4>
            <div className="flex items-center space-x-1" data-magicpath-id="58" data-magicpath-path="DashboardPage.tsx">
              <Brain size={12} className="text-primary" data-magicpath-id="59" data-magicpath-path="DashboardPage.tsx" />
              <span className="text-xs text-muted-foreground" data-magicpath-id="60" data-magicpath-path="DashboardPage.tsx">{confidence}%</span>
            </div>
          </div>
          <p className="text-sm text-muted-foreground mb-3" data-magicpath-id="61" data-magicpath-path="DashboardPage.tsx">{description}</p>
          <button className="text-xs bg-primary text-primary-foreground px-3 py-1.5 rounded-md hover:bg-primary/90 transition-colors font-medium" data-magicpath-id="62" data-magicpath-path="DashboardPage.tsx">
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
    icon: <DollarSign size={16} data-magicpath-id="63" data-magicpath-path="DashboardPage.tsx" />
  }, {
    title: "Win Rate",
    value: "68.5%",
    change: "+4.2%",
    trend: "up" as const,
    description: "Deals closed successfully",
    icon: <Target size={16} data-magicpath-id="64" data-magicpath-path="DashboardPage.tsx" />
  }, {
    title: "Forecast",
    value: "$890,000",
    change: "-2.1%",
    trend: "down" as const,
    description: "Expected revenue this month",
    icon: <TrendingUp size={16} data-magicpath-id="65" data-magicpath-path="DashboardPage.tsx" />
  }, {
    title: "SQLs Created",
    value: "156",
    change: "+18.3%",
    trend: "up" as const,
    description: "Sales qualified leads this week",
    icon: <Users size={16} data-magicpath-id="66" data-magicpath-path="DashboardPage.tsx" />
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
  return <div className="p-6 space-y-6 max-w-7xl mx-auto" data-magicpath-id="67" data-magicpath-path="DashboardPage.tsx">
      {/* Dashboard Header */}
      <motion.div initial={{
      opacity: 0,
      y: -10
    }} animate={{
      opacity: 1,
      y: 0
    }} className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0" data-magicpath-id="68" data-magicpath-path="DashboardPage.tsx">
        <div data-magicpath-id="69" data-magicpath-path="DashboardPage.tsx">
          <h1 className="text-3xl font-bold text-foreground mb-2" data-magicpath-id="70" data-magicpath-path="DashboardPage.tsx">Good morning, Sam</h1>
          <p className="text-muted-foreground" data-magicpath-id="71" data-magicpath-path="DashboardPage.tsx">Here's what's happening with your sales today.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-4" data-magicpath-id="72" data-magicpath-path="DashboardPage.tsx">
          {/* Date Range Picker */}
          <div className="flex bg-muted rounded-lg p-1" data-magicpath-id="73" data-magicpath-path="DashboardPage.tsx">
            {['Today', '7d', '30d', 'QTD'].map(range => <button key={range} onClick={() => setDateRange(range.toLowerCase())} className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all duration-200 ${dateRange === range.toLowerCase() ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`} data-magicpath-id="74" data-magicpath-path="DashboardPage.tsx">
                {range}
              </button>)}
          </div>

          {/* Segment Chips */}
          <div className="flex items-center space-x-2" data-magicpath-id="75" data-magicpath-path="DashboardPage.tsx">
            {['All', 'Enterprise', 'Mid-Market', 'SMB'].map(segment => <button key={segment} onClick={() => setSelectedSegment(segment.toLowerCase())} className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all duration-200 ${selectedSegment === segment.toLowerCase() ? 'bg-primary text-primary-foreground border-primary' : 'bg-background text-muted-foreground border-border hover:border-primary/50'}`} data-magicpath-id="76" data-magicpath-path="DashboardPage.tsx">
                {segment}
              </button>)}
          </div>
        </div>
      </motion.div>

      {/* KPI Tiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-magicpath-id="77" data-magicpath-path="DashboardPage.tsx">
        {kpiData.map((kpi, index) => <motion.div key={index} initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: index * 0.1
      }} data-magicpath-id="78" data-magicpath-path="DashboardPage.tsx">
            <KPITile {...kpi} data-magicpath-id="79" data-magicpath-path="DashboardPage.tsx" />
          </motion.div>)}
      </div>

      {/* Primary Charts Section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6" data-magicpath-id="80" data-magicpath-path="DashboardPage.tsx">
        {/* Revenue Trend Chart - Takes 2 columns */}
        <div className="xl:col-span-2" data-magicpath-id="81" data-magicpath-path="DashboardPage.tsx">
          <ChartCard title="Revenue Trend" subtitle="Monthly recurring revenue with goal tracking" actions={<div className="flex items-center space-x-2" data-magicpath-id="83" data-magicpath-path="DashboardPage.tsx">
                <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="84" data-magicpath-path="DashboardPage.tsx">
                  <Download size={16} data-magicpath-id="85" data-magicpath-path="DashboardPage.tsx" />
                </button>
                <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="86" data-magicpath-path="DashboardPage.tsx">
                  <RefreshCw size={16} data-magicpath-id="87" data-magicpath-path="DashboardPage.tsx" />
                </button>
              </div>} data-magicpath-id="82" data-magicpath-path="DashboardPage.tsx">
            <div className="h-80" data-magicpath-id="88" data-magicpath-path="DashboardPage.tsx">
              <ResponsiveContainer width="100%" height="100%" data-magicpath-id="89" data-magicpath-path="DashboardPage.tsx">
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
              }]} data-magicpath-id="90" data-magicpath-path="DashboardPage.tsx">
                  <defs data-magicpath-id="91" data-magicpath-path="DashboardPage.tsx">
                    <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1" data-magicpath-id="92" data-magicpath-path="DashboardPage.tsx">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.05} />
                    </linearGradient>
                    <linearGradient id="goalGradient" x1="0" y1="0" x2="0" y2="1" data-magicpath-id="93" data-magicpath-path="DashboardPage.tsx">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0.05} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.3} data-magicpath-id="94" data-magicpath-path="DashboardPage.tsx" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{
                  fontSize: 12,
                  fill: '#6B7280'
                }} data-magicpath-id="95" data-magicpath-path="DashboardPage.tsx" />
                  <YAxis axisLine={false} tickLine={false} tick={{
                  fontSize: 12,
                  fill: '#6B7280'
                }} tickFormatter={value => `$${(value / 1000).toFixed(0)}K`} data-magicpath-id="96" data-magicpath-path="DashboardPage.tsx" />
                  <Tooltip contentStyle={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  border: '1px solid #E5E7EB',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }} formatter={(value: any, name: string) => [name === 'revenue' ? `$${value.toLocaleString()}` : name === 'goal' ? `$${value.toLocaleString()}` : value, name === 'revenue' ? 'Actual Revenue' : name === 'goal' ? 'Goal' : 'Deals Closed']} data-magicpath-id="97" data-magicpath-path="DashboardPage.tsx" />
                  <Area type="monotone" dataKey="goal" stroke="#10B981" strokeWidth={2} strokeDasharray="5 5" fill="url(#goalGradient)" fillOpacity={0.1} data-magicpath-id="98" data-magicpath-path="DashboardPage.tsx" />
                  <Area type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={3} fill="url(#revenueGradient)" dot={{
                  fill: '#3B82F6',
                  strokeWidth: 2,
                  r: 4
                }} activeDot={{
                  r: 6,
                  stroke: '#3B82F6',
                  strokeWidth: 2
                }} data-magicpath-id="99" data-magicpath-path="DashboardPage.tsx" />
                  <Legend wrapperStyle={{
                  paddingTop: '20px'
                }} iconType="line" data-magicpath-id="100" data-magicpath-path="DashboardPage.tsx" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        {/* Sales Funnel - Takes 1 column */}
        <ChartCard title="Sales Funnel" subtitle="Lead conversion through pipeline stages" data-magicpath-id="101" data-magicpath-path="DashboardPage.tsx">
          <div className="h-80" data-magicpath-id="102" data-magicpath-path="DashboardPage.tsx">
            <ResponsiveContainer width="100%" height="100%" data-magicpath-id="103" data-magicpath-path="DashboardPage.tsx">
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
            }} data-magicpath-id="104" data-magicpath-path="DashboardPage.tsx">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.3} data-magicpath-id="105" data-magicpath-path="DashboardPage.tsx" />
                <XAxis type="number" hide data-magicpath-id="106" data-magicpath-path="DashboardPage.tsx" />
                <YAxis type="category" dataKey="stage" axisLine={false} tickLine={false} tick={{
                fontSize: 12,
                fill: '#6B7280'
              }} width={80} data-magicpath-id="107" data-magicpath-path="DashboardPage.tsx" />
                <Tooltip contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }} formatter={(value: any, name: string) => [name === 'count' ? `${value} leads` : `${value}%`, name === 'count' ? 'Count' : 'Conversion Rate']} data-magicpath-id="108" data-magicpath-path="DashboardPage.tsx" />
                <Bar dataKey="count" fill="#3B82F6" radius={[0, 4, 4, 0]} data-magicpath-id="109" data-magicpath-path="DashboardPage.tsx">
                  <LabelList dataKey="conversion" position="right" formatter={(value: any) => `${value}%`} style={{
                  fontSize: '12px',
                  fill: '#6B7280'
                }} data-magicpath-id="110" data-magicpath-path="DashboardPage.tsx" />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Secondary Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-magicpath-id="111" data-magicpath-path="DashboardPage.tsx">
        {/* Pipeline by Stage */}
        <ChartCard title="Pipeline by Stage" subtitle="Deal distribution across sales stages" data-magicpath-id="112" data-magicpath-path="DashboardPage.tsx">
          <div className="h-64" data-magicpath-id="113" data-magicpath-path="DashboardPage.tsx">
            <ResponsiveContainer width="100%" height="100%" data-magicpath-id="114" data-magicpath-path="DashboardPage.tsx">
              <RechartsPieChart data-magicpath-id="115" data-magicpath-path="DashboardPage.tsx">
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
              }]} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value" data-magicpath-id="116" data-magicpath-path="DashboardPage.tsx">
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
                }].map((entry, index) => <Cell key={`cell-${index}`} fill={entry.fill} data-magicpath-id="117" data-magicpath-path="DashboardPage.tsx" />)}
                  <LabelList dataKey="value" position="outside" formatter={(value: any) => `${value}%`} style={{
                  fontSize: '12px',
                  fill: '#374151'
                }} data-magicpath-id="118" data-magicpath-path="DashboardPage.tsx" />
                </Pie>
                <Tooltip contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }} formatter={(value: any) => [`${value}%`, 'Percentage']} data-magicpath-id="119" data-magicpath-path="DashboardPage.tsx" />
                <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{
                fontSize: '12px'
              }} data-magicpath-id="120" data-magicpath-path="DashboardPage.tsx" />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        {/* Team Performance */}
        <ChartCard title="Team Performance" subtitle="Monthly bookings by sales rep" data-magicpath-id="121" data-magicpath-path="DashboardPage.tsx">
          <div className="h-64" data-magicpath-id="122" data-magicpath-path="DashboardPage.tsx">
            <ResponsiveContainer width="100%" height="100%" data-magicpath-id="123" data-magicpath-path="DashboardPage.tsx">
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
            }]} data-magicpath-id="124" data-magicpath-path="DashboardPage.tsx">
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" opacity={0.3} data-magicpath-id="125" data-magicpath-path="DashboardPage.tsx" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{
                fontSize: 11,
                fill: '#6B7280'
              }} data-magicpath-id="126" data-magicpath-path="DashboardPage.tsx" />
                <YAxis axisLine={false} tickLine={false} tick={{
                fontSize: 12,
                fill: '#6B7280'
              }} tickFormatter={value => `$${(value / 1000).toFixed(0)}K`} data-magicpath-id="127" data-magicpath-path="DashboardPage.tsx" />
                <Tooltip contentStyle={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                border: '1px solid #E5E7EB',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
              }} formatter={(value: any, name: string) => [`$${value.toLocaleString()}`, name === 'current' ? 'Current' : 'Target']} data-magicpath-id="128" data-magicpath-path="DashboardPage.tsx" />
                <Bar dataKey="target" fill="#E5E7EB" radius={[4, 4, 0, 0]} data-magicpath-id="129" data-magicpath-path="DashboardPage.tsx" />
                <Bar dataKey="current" fill="#3B82F6" radius={[4, 4, 0, 0]} data-magicpath-id="130" data-magicpath-path="DashboardPage.tsx" />
                <Legend data-magicpath-id="131" data-magicpath-path="DashboardPage.tsx" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* Operational Views Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" data-magicpath-id="132" data-magicpath-path="DashboardPage.tsx">
        {/* Activity Feed */}
        <div className="lg:col-span-2" data-magicpath-id="133" data-magicpath-path="DashboardPage.tsx">
          <ChartCard title="Activity Feed" subtitle="Recent sales activities and updates" actions={<button className="text-sm text-primary hover:underline flex items-center" data-magicpath-id="135" data-magicpath-path="DashboardPage.tsx">
                View All <ArrowRight size={14} className="ml-1" data-magicpath-id="136" data-magicpath-path="DashboardPage.tsx" />
              </button>} data-magicpath-id="134" data-magicpath-path="DashboardPage.tsx">
            <div className="space-y-3 max-h-96 overflow-y-auto" data-magicpath-id="137" data-magicpath-path="DashboardPage.tsx">
              {activityFeed.map((activity, index) => <ActivityFeedItem key={index} {...activity} data-magicpath-id="138" data-magicpath-path="DashboardPage.tsx" />)}
            </div>
          </ChartCard>
        </div>

        {/* Leaderboard */}
        <LeaderboardCard title="Top Performers" data={leaderboardData} data-magicpath-id="139" data-magicpath-path="DashboardPage.tsx" />
      </div>

      {/* AI Insights Grid */}
      <div data-magicpath-id="140" data-magicpath-path="DashboardPage.tsx">
        <div className="flex items-center justify-between mb-6" data-magicpath-id="141" data-magicpath-path="DashboardPage.tsx">
          <div data-magicpath-id="142" data-magicpath-path="DashboardPage.tsx">
            <h2 className="text-xl font-semibold text-foreground" data-magicpath-id="143" data-magicpath-path="DashboardPage.tsx">AI Insights</h2>
            <p className="text-sm text-muted-foreground" data-magicpath-id="144" data-magicpath-path="DashboardPage.tsx">Powered by machine learning analysis</p>
          </div>
          <button className="text-sm text-primary hover:underline flex items-center" data-magicpath-id="145" data-magicpath-path="DashboardPage.tsx">
            View All Insights <ArrowRight size={14} className="ml-1" data-magicpath-id="146" data-magicpath-path="DashboardPage.tsx" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4" data-magicpath-id="147" data-magicpath-path="DashboardPage.tsx">
          {aiInsights.map((insight, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: index * 0.1
        }} data-magicpath-id="148" data-magicpath-path="DashboardPage.tsx">
              <AIInsightCard {...insight} data-magicpath-id="149" data-magicpath-path="DashboardPage.tsx" />
            </motion.div>)}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6" data-magicpath-id="150" data-magicpath-path="DashboardPage.tsx">
        <h3 className="text-lg font-semibold text-foreground mb-4" data-magicpath-id="151" data-magicpath-path="DashboardPage.tsx">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3" data-magicpath-id="152" data-magicpath-path="DashboardPage.tsx">
          {[{
          label: 'Import CSV',
          icon: <Download size={16} data-magicpath-id="153" data-magicpath-path="DashboardPage.tsx" />
        }, {
          label: 'Create Playbook',
          icon: <PieChart size={16} data-magicpath-id="154" data-magicpath-path="DashboardPage.tsx" />
        }, {
          label: 'New Sequence',
          icon: <Mail size={16} data-magicpath-id="155" data-magicpath-path="DashboardPage.tsx" />
        }, {
          label: 'Add Contact',
          icon: <Users size={16} data-magicpath-id="156" data-magicpath-path="DashboardPage.tsx" />
        }, {
          label: 'Create Deal',
          icon: <DollarSign size={16} data-magicpath-id="157" data-magicpath-path="DashboardPage.tsx" />
        }, {
          label: 'Connect Integration',
          icon: <Zap size={16} data-magicpath-id="158" data-magicpath-path="DashboardPage.tsx" />
        }].map((action, index) => <motion.button key={index} whileHover={{
          scale: 1.02
        }} whileTap={{
          scale: 0.98
        }} className="flex flex-col items-center space-y-2 p-4 bg-background border border-border rounded-lg hover:bg-accent/30 transition-all duration-200" data-magicpath-id="159" data-magicpath-path="DashboardPage.tsx">
              <div className="p-2 bg-primary/10 text-primary rounded-lg" data-magicpath-id="160" data-magicpath-path="DashboardPage.tsx">
                {action.icon}
              </div>
              <span className="text-xs font-medium text-foreground text-center" data-magicpath-id="161" data-magicpath-path="DashboardPage.tsx">{action.label}</span>
            </motion.button>)}
        </div>
      </div>
    </div>;
};