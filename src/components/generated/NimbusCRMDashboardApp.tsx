import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Bell, HelpCircle, User, ChevronDown, Home, Inbox, Users, Building2, Contact, Handshake, BarChart3, Calendar, CheckSquare, PieChart, Settings, Bot, Activity, Clock, Menu, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { DashboardPage } from './DashboardPage';
import { InboxPage } from './InboxPage';
interface KPITileProps {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  description: string;
  sparklineData?: number[];
}
const KPITile: React.FC<KPITileProps> = ({
  title,
  value,
  change,
  trend,
  description
}) => {
  return <motion.div initial={{
    opacity: 0,
    y: 20
  }} animate={{
    opacity: 1,
    y: 0
  }} className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:bg-card/70 transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <div className={`flex items-center text-xs font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`}>
          <span className="mr-1">{trend === 'up' ? '↗' : '↘'}</span>
          {change}
        </div>
      </div>
      <div className="mb-2">
        <span className="text-2xl font-semibold text-foreground">{value}</span>
      </div>
      <p className="text-xs text-muted-foreground">{description}</p>
    </motion.div>;
};
const NavigationItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  onClick?: () => void;
}> = ({
  icon,
  label,
  active = false,
  collapsed = false,
  onClick
}) => {
  return <motion.div whileHover={{
    x: 2
  }} onClick={onClick} className={`flex items-center px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 ${active ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`}>
      <div className="w-5 h-5 flex-shrink-0">{icon}</div>
      {!collapsed && <span className="ml-3 text-sm font-medium">{label}</span>}
    </motion.div>;
};
export const NimbusCRMDashboardApp: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [rightRailOpen, setRightRailOpen] = useState(true);
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'inbox'>('dashboard');
  const navigationItems = [{
    icon: <Home size={20} />,
    label: "Home",
    active: currentPage === 'dashboard',
    onClick: () => setCurrentPage('dashboard')
  }, {
    icon: <Inbox size={20} />,
    label: "Inbox",
    active: currentPage === 'inbox',
    onClick: () => setCurrentPage('inbox')
  }, {
    icon: <Users size={20} />,
    label: "Leads"
  }, {
    icon: <Building2 size={20} />,
    label: "Accounts"
  }, {
    icon: <Contact size={20} />,
    label: "Contacts"
  }, {
    icon: <Handshake size={20} />,
    label: "Deals"
  }, {
    icon: <BarChart3 size={20} />,
    label: "Pipeline"
  }, {
    icon: <Calendar size={20} />,
    label: "Calendar"
  }, {
    icon: <CheckSquare size={20} />,
    label: "Tasks"
  }, {
    icon: <PieChart size={20} />,
    label: "Reports"
  }, {
    icon: <Bot size={20} />,
    label: "Automation"
  }, {
    icon: <Settings size={20} />,
    label: "Settings"
  }];
  return <div className="h-screen w-full bg-gradient-to-br from-background via-background to-muted/20 flex overflow-hidden">
      {/* Left Sidebar */}
      <motion.div animate={{
      width: sidebarCollapsed ? 80 : 280
    }} className="bg-card/30 backdrop-blur-sm border-r border-border flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-gradient-to-br from-primary via-primary/80 to-primary/60 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="relative z-10">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" className="text-primary-foreground" />
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground" />
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground" />
              </svg>
            </div>
            {!sidebarCollapsed && <div className="ml-3">
                <h1 className="font-semibold text-foreground">Nimbus CRM</h1>
                <p className="text-xs text-muted-foreground">Acme Inc.</p>
              </div>}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {navigationItems.map((item, index) => <NavigationItem key={index} icon={item.icon} label={item.label} active={item.active} collapsed={sidebarCollapsed} onClick={item.onClick} />)}
        </nav>

        {/* Sidebar Toggle */}
        <div className="p-4 border-t border-border">
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-accent transition-colors">
            <Menu size={20} className="text-muted-foreground" />
          </button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-card/30 backdrop-blur-sm border-b border-border px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-semibold text-foreground">
                {currentPage === 'dashboard' ? 'Dashboard' : 'Inbox'}
              </h2>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Global Search */}
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <input type="text" placeholder="Search... (⌘K)" className="pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64" />
              </div>

              {/* Quick Add */}
              <button className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                <Plus size={16} />
              </button>

              {/* Notifications */}
              <button className="p-2 text-muted-foreground hover:text-foreground transition-colors relative">
                <Bell size={16} />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-background"></div>
              </button>

              {/* Help */}
              <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                <HelpCircle size={16} />
              </button>

              {/* User Avatar */}
              <div className="flex items-center space-x-2 cursor-pointer">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face&auto=format&q=80" alt="User profile picture" className="w-full h-full object-cover" />
                </div>
                <ChevronDown size={16} className="text-muted-foreground" />
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {currentPage === 'dashboard' ? <DashboardPage /> : <InboxPage />}
        </main>
      </div>

      {/* Right Utility Rail */}
      {rightRailOpen && <motion.div initial={{
      x: 320
    }} animate={{
      x: 0
    }} className="w-80 bg-card/30 backdrop-blur-sm border-l border-border flex flex-col">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <h3 className="font-semibold text-foreground">AI Copilot</h3>
            <button onClick={() => setRightRailOpen(false)} className="p-1 text-muted-foreground hover:text-foreground">
              <X size={16} />
            </button>
          </div>
          
          <div className="flex-1 p-4 space-y-4">
            <div className="bg-background border border-border rounded-lg p-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                  <Bot size={16} className="text-primary" />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-foreground mb-2">
                    I noticed 3 deals in your pipeline haven't been updated in over a week. 
                    Would you like me to help prioritize follow-ups?
                  </p>
                  <button className="text-xs text-primary hover:underline">
                    Show me →
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-background border border-border rounded-lg p-4">
              <h4 className="font-medium text-foreground mb-3">Recent Records</h4>
              <div className="space-y-3">
                {[{
              name: "Sarah Johnson",
              company: "TechFlow Solutions",
              time: "2m ago",
              avatar: "SJ"
            }, {
              name: "Michael Chen",
              company: "DataVault Inc",
              time: "5m ago",
              avatar: "MC"
            }, {
              name: "Emily Rodriguez",
              company: "CloudSync Corp",
              time: "8m ago",
              avatar: "ER"
            }, {
              name: "David Kim",
              company: "InnovateLab",
              time: "12m ago",
              avatar: "DK"
            }, {
              name: "Lisa Thompson",
              company: "NextGen Systems",
              time: "15m ago",
              avatar: "LT"
            }, {
              name: "James Wilson",
              company: "FutureScale",
              time: "18m ago",
              avatar: "JW"
            }, {
              name: "Anna Martinez",
              company: "QuantumLeap",
              time: "22m ago",
              avatar: "AM"
            }, {
              name: "Robert Taylor",
              company: "StreamlineOps",
              time: "25m ago",
              avatar: "RT"
            }, {
              name: "Jennifer Lee",
              company: "AgileCore",
              time: "28m ago",
              avatar: "JL"
            }, {
              name: "Thomas Brown",
              company: "VelocityTech",
              time: "32m ago",
              avatar: "TB"
            }].map((record, index) => <div key={index} className="flex items-center space-x-3 hover:bg-muted/30 rounded-lg p-2 transition-colors cursor-pointer">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-xs font-semibold text-primary">{record.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{record.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{record.company}</p>
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center">
                      <Clock size={12} className="mr-1" />
                      {record.time}
                    </div>
                  </div>)}
              </div>
            </div>
          </div>
        </motion.div>}

      {/* Right Rail Toggle (when closed) */}
      {!rightRailOpen && <button onClick={() => setRightRailOpen(true)} className="fixed right-4 top-1/2 transform -translate-y-1/2 p-2 bg-card border border-border rounded-lg shadow-lg hover:bg-accent transition-colors">
          <Bot size={16} className="text-muted-foreground" />
        </button>}
    </div>;
};