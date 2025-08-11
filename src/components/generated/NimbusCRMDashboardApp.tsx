import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Bell, HelpCircle, User, ChevronDown, Home, Inbox, Users, Building2, Contact, Handshake, BarChart3, Calendar, CheckSquare, PieChart, Settings, Bot, Activity, Clock, Menu, X } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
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
  }} className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6 hover:bg-card/70 transition-all duration-200" data-magicpath-id="0" data-magicpath-path="NimbusCRMDashboardApp.tsx">
      <div className="flex items-start justify-between mb-4" data-magicpath-id="1" data-magicpath-path="NimbusCRMDashboardApp.tsx">
        <h3 className="text-sm font-medium text-muted-foreground" data-magicpath-id="2" data-magicpath-path="NimbusCRMDashboardApp.tsx">{title}</h3>
        <div className={`flex items-center text-xs font-medium ${trend === 'up' ? 'text-emerald-600' : 'text-red-500'}`} data-magicpath-id="3" data-magicpath-path="NimbusCRMDashboardApp.tsx">
          <span className="mr-1" data-magicpath-id="4" data-magicpath-path="NimbusCRMDashboardApp.tsx">{trend === 'up' ? '↗' : '↘'}</span>
          {change}
        </div>
      </div>
      <div className="mb-2" data-magicpath-id="5" data-magicpath-path="NimbusCRMDashboardApp.tsx">
        <span className="text-2xl font-semibold text-foreground" data-magicpath-id="6" data-magicpath-path="NimbusCRMDashboardApp.tsx">{value}</span>
      </div>
      <p className="text-xs text-muted-foreground" data-magicpath-id="7" data-magicpath-path="NimbusCRMDashboardApp.tsx">{description}</p>
    </motion.div>;
};
const NavigationItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed?: boolean;
}> = ({
  icon,
  label,
  active = false,
  collapsed = false
}) => {
  return <motion.div whileHover={{
    x: 2
  }} className={`flex items-center px-3 py-2 rounded-lg cursor-pointer transition-all duration-200 ${active ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`} data-magicpath-id="8" data-magicpath-path="NimbusCRMDashboardApp.tsx">
      <div className="w-5 h-5 flex-shrink-0" data-magicpath-id="9" data-magicpath-path="NimbusCRMDashboardApp.tsx">{icon}</div>
      {!collapsed && <span className="ml-3 text-sm font-medium" data-magicpath-id="10" data-magicpath-path="NimbusCRMDashboardApp.tsx">{label}</span>}
    </motion.div>;
};
export const NimbusCRMDashboardApp: React.FC = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [rightRailOpen, setRightRailOpen] = useState(true);
  const kpiData = [{
    title: "Total Revenue",
    value: "$1,250.00",
    change: "+12.5%",
    trend: "up" as const,
    description: "Trending up this month"
  }, {
    title: "New Customers",
    value: "1,234",
    change: "-20%",
    trend: "down" as const,
    description: "Down 20% this period"
  }, {
    title: "Active Accounts",
    value: "45,678",
    change: "+12.5%",
    trend: "up" as const,
    description: "Strong user retention"
  }, {
    title: "Growth Rate",
    value: "4.5%",
    change: "+4.5%",
    trend: "up" as const,
    description: "Steady performance increase"
  }];
  const navigationItems = [{
    icon: <Home size={20} data-magicpath-id="11" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Home",
    active: true
  }, {
    icon: <Inbox size={20} data-magicpath-id="12" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Inbox"
  }, {
    icon: <Users size={20} data-magicpath-id="13" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Leads"
  }, {
    icon: <Building2 size={20} data-magicpath-id="14" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Accounts"
  }, {
    icon: <Contact size={20} data-magicpath-id="15" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Contacts"
  }, {
    icon: <Handshake size={20} data-magicpath-id="16" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Deals"
  }, {
    icon: <BarChart3 size={20} data-magicpath-id="17" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Pipeline"
  }, {
    icon: <Calendar size={20} data-magicpath-id="18" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Calendar"
  }, {
    icon: <CheckSquare size={20} data-magicpath-id="19" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Tasks"
  }, {
    icon: <PieChart size={20} data-magicpath-id="20" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Reports"
  }, {
    icon: <Bot size={20} data-magicpath-id="21" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Automation"
  }, {
    icon: <Settings size={20} data-magicpath-id="22" data-magicpath-path="NimbusCRMDashboardApp.tsx" />,
    label: "Settings"
  }];
  return <div className="h-screen w-full bg-gradient-to-br from-background via-background to-muted/20 flex overflow-hidden" data-magicpath-id="23" data-magicpath-path="NimbusCRMDashboardApp.tsx">
      {/* Left Sidebar */}
      <motion.div animate={{
      width: sidebarCollapsed ? 80 : 280
    }} className="bg-card/30 backdrop-blur-sm border-r border-border flex flex-col" data-magicpath-id="24" data-magicpath-path="NimbusCRMDashboardApp.tsx">
        {/* Logo */}
        <div className="p-6 border-b border-border" data-magicpath-id="25" data-magicpath-path="NimbusCRMDashboardApp.tsx">
          <div className="flex items-center" data-magicpath-id="26" data-magicpath-path="NimbusCRMDashboardApp.tsx">
            <div className="w-8 h-8 bg-gradient-to-br from-primary via-primary/80 to-primary/60 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden" data-magicpath-id="27" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent" data-magicpath-id="28" data-magicpath-path="NimbusCRMDashboardApp.tsx"></div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="relative z-10" data-magicpath-id="29" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" className="text-primary-foreground" data-magicpath-id="30" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground" data-magicpath-id="31" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary-foreground" data-magicpath-id="32" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
              </svg>
            </div>
            {!sidebarCollapsed && <div className="ml-3" data-magicpath-id="33" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <h1 className="font-semibold text-foreground" data-magicpath-id="34" data-magicpath-path="NimbusCRMDashboardApp.tsx">Nimbus CRM</h1>
                <p className="text-xs text-muted-foreground" data-magicpath-id="35" data-magicpath-path="NimbusCRMDashboardApp.tsx">Acme Inc.</p>
              </div>}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1" data-magicpath-id="36" data-magicpath-path="NimbusCRMDashboardApp.tsx">
          {navigationItems.map((item, index) => <NavigationItem key={index} icon={item.icon} label={item.label} active={item.active} collapsed={sidebarCollapsed} data-magicpath-id="37" data-magicpath-path="NimbusCRMDashboardApp.tsx" />)}
        </nav>

        {/* Sidebar Toggle */}
        <div className="p-4 border-t border-border" data-magicpath-id="38" data-magicpath-path="NimbusCRMDashboardApp.tsx">
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-accent transition-colors" data-magicpath-id="39" data-magicpath-path="NimbusCRMDashboardApp.tsx">
            <Menu size={20} className="text-muted-foreground" data-magicpath-id="40" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
          </button>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden" data-magicpath-id="41" data-magicpath-path="NimbusCRMDashboardApp.tsx">
        {/* Top Bar */}
        <header className="bg-card/30 backdrop-blur-sm border-b border-border px-6 py-4" data-magicpath-id="42" data-magicpath-path="NimbusCRMDashboardApp.tsx">
          <div className="flex items-center justify-between" data-magicpath-id="43" data-magicpath-path="NimbusCRMDashboardApp.tsx">
            <div className="flex items-center space-x-4" data-magicpath-id="44" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              <h2 className="text-xl font-semibold text-foreground" data-magicpath-id="45" data-magicpath-path="NimbusCRMDashboardApp.tsx">Dashboard</h2>
            </div>
            
            <div className="flex items-center space-x-4" data-magicpath-id="46" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              {/* Global Search */}
              <div className="relative" data-magicpath-id="47" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" data-magicpath-id="48" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                <input type="text" placeholder="Search... (⌘K)" className="pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64" data-magicpath-id="49" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
              </div>

              {/* Quick Add */}
              <button className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors" data-magicpath-id="50" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <Plus size={16} data-magicpath-id="51" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
              </button>

              {/* Notifications */}
              <button className="p-2 text-muted-foreground hover:text-foreground transition-colors relative" data-magicpath-id="52" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <Bell size={16} data-magicpath-id="53" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-background" data-magicpath-id="54" data-magicpath-path="NimbusCRMDashboardApp.tsx"></div>
              </button>

              {/* Help */}
              <button className="p-2 text-muted-foreground hover:text-foreground transition-colors" data-magicpath-id="55" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <HelpCircle size={16} data-magicpath-id="56" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
              </button>

              {/* User Avatar */}
              <div className="flex items-center space-x-2 cursor-pointer" data-magicpath-id="57" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center overflow-hidden" data-magicpath-id="58" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face&auto=format&q=80" alt="User profile picture" className="w-full h-full object-cover" data-magicpath-id="59" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                </div>
                <ChevronDown size={16} className="text-muted-foreground" data-magicpath-id="60" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="flex-1 overflow-auto" data-magicpath-id="61" data-magicpath-path="NimbusCRMDashboardApp.tsx">
          <div className="p-6 space-y-6" data-magicpath-id="62" data-magicpath-path="NimbusCRMDashboardApp.tsx">
            {/* Dashboard Header */}
            <div className="flex items-center justify-between" data-magicpath-id="63" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              <div data-magicpath-id="64" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <h1 className="text-2xl font-semibold text-foreground mb-1" data-magicpath-id="65" data-magicpath-path="NimbusCRMDashboardApp.tsx">Good morning, Sam</h1>
                <p className="text-muted-foreground" data-magicpath-id="66" data-magicpath-path="NimbusCRMDashboardApp.tsx">Here's what's happening with your sales today.</p>
              </div>
              
              <div className="flex items-center space-x-3" data-magicpath-id="67" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <div className="flex bg-muted rounded-lg p-1" data-magicpath-id="68" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  <button className="px-3 py-1 text-xs font-medium bg-background text-foreground rounded-md shadow-sm" data-magicpath-id="69" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    Last 7 days
                  </button>
                  <button className="px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground" data-magicpath-id="70" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    Last 30 days
                  </button>
                  <button className="px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground" data-magicpath-id="71" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    Last 3 months
                  </button>
                </div>
              </div>
            </div>

            {/* KPI Tiles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" data-magicpath-id="72" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              {kpiData.map((kpi, index) => <KPITile key={index} {...kpi} data-magicpath-id="73" data-magicpath-path="NimbusCRMDashboardApp.tsx" />)}
            </div>

            {/* Main Chart */}
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6" data-magicpath-id="74" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              <div className="flex items-center justify-between mb-6" data-magicpath-id="75" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <div data-magicpath-id="76" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  <h3 className="text-lg font-semibold text-foreground" data-magicpath-id="77" data-magicpath-path="NimbusCRMDashboardApp.tsx">Total Visitors</h3>
                  <p className="text-sm text-muted-foreground" data-magicpath-id="78" data-magicpath-path="NimbusCRMDashboardApp.tsx">Total for the last 3 months</p>
                </div>
                <div className="flex space-x-2" data-magicpath-id="79" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  <button className="px-3 py-1 text-xs font-medium bg-muted text-foreground rounded-md" data-magicpath-id="80" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    Last 3 months
                  </button>
                  <button className="px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground" data-magicpath-id="81" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    Last 30 days
                  </button>
                  <button className="px-3 py-1 text-xs font-medium text-muted-foreground hover:text-foreground" data-magicpath-id="82" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    Last 7 days
                  </button>
                </div>
              </div>
              
              {/* Chart Placeholder */}
              <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center" data-magicpath-id="83" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <ResponsiveContainer width="100%" height="100%" data-magicpath-id="84" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  <AreaChart data={[{
                  name: 'Jan',
                  visitors: 4000,
                  revenue: 2400
                }, {
                  name: 'Feb',
                  visitors: 3000,
                  revenue: 1398
                }, {
                  name: 'Mar',
                  visitors: 2000,
                  revenue: 9800
                }, {
                  name: 'Apr',
                  visitors: 2780,
                  revenue: 3908
                }, {
                  name: 'May',
                  visitors: 1890,
                  revenue: 4800
                }, {
                  name: 'Jun',
                  visitors: 2390,
                  revenue: 3800
                }, {
                  name: 'Jul',
                  visitors: 3490,
                  revenue: 4300
                }, {
                  name: 'Aug',
                  visitors: 4200,
                  revenue: 5200
                }, {
                  name: 'Sep',
                  visitors: 3800,
                  revenue: 4900
                }, {
                  name: 'Oct',
                  visitors: 4500,
                  revenue: 5800
                }, {
                  name: 'Nov',
                  visitors: 5200,
                  revenue: 6200
                }, {
                  name: 'Dec',
                  visitors: 5800,
                  revenue: 7100
                }]} margin={{
                  top: 10,
                  right: 30,
                  left: 0,
                  bottom: 0
                }} data-magicpath-id="85" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    <defs data-magicpath-id="86" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                      <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1" data-magicpath-id="87" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} data-magicpath-id="88" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{
                    fontSize: 12,
                    fill: 'hsl(var(--muted-foreground))'
                  }} data-magicpath-id="89" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                    <YAxis axisLine={false} tickLine={false} tick={{
                    fontSize: 12,
                    fill: 'hsl(var(--muted-foreground))'
                  }} data-magicpath-id="90" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                    <Tooltip contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                    fontSize: '12px'
                  }} labelStyle={{
                    color: 'hsl(var(--foreground))'
                  }} data-magicpath-id="91" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                    <Area type="monotone" dataKey="visitors" stroke="hsl(var(--primary))" strokeWidth={2} fillOpacity={1} fill="url(#colorVisitors)" data-magicpath-id="92" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6" data-magicpath-id="93" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              {/* Recent Activity */}
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6" data-magicpath-id="94" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <div className="flex items-center justify-between mb-4" data-magicpath-id="95" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  <h3 className="text-lg font-semibold text-foreground" data-magicpath-id="96" data-magicpath-path="NimbusCRMDashboardApp.tsx">Live Activity Feed</h3>
                  <div className="flex items-center space-x-2" data-magicpath-id="97" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" data-magicpath-id="98" data-magicpath-path="NimbusCRMDashboardApp.tsx"></div>
                    <span className="text-xs text-muted-foreground" data-magicpath-id="99" data-magicpath-path="NimbusCRMDashboardApp.tsx">Live</span>
                  </div>
                </div>
                <div className="space-y-4" data-magicpath-id="100" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  {[1, 2, 3].map(item => <div key={item} className="flex items-start space-x-3" data-magicpath-id="101" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center" data-magicpath-id="102" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                        <Activity size={16} className="text-primary" data-magicpath-id="103" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                      </div>
                      <div className="flex-1" data-magicpath-id="104" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                        <p className="text-sm text-foreground" data-magicpath-id="105" data-magicpath-path="NimbusCRMDashboardApp.tsx">New lead created from website form</p>
                        <p className="text-xs text-muted-foreground" data-magicpath-id="106" data-magicpath-path="NimbusCRMDashboardApp.tsx">2 minutes ago</p>
                      </div>
                    </div>)}
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-card/50 backdrop-blur-sm border border-border rounded-xl p-6" data-magicpath-id="107" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <h3 className="text-lg font-semibold text-foreground mb-4" data-magicpath-id="108" data-magicpath-path="NimbusCRMDashboardApp.tsx">Quick Actions</h3>
                <div className="grid grid-cols-2 gap-3" data-magicpath-id="109" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  {[{
                  label: "Add Contact",
                  icon: <Contact size={16} data-magicpath-id="110" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                }, {
                  label: "Create Deal",
                  icon: <Handshake size={16} data-magicpath-id="111" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                }, {
                  label: "Schedule Call",
                  icon: <Calendar size={16} data-magicpath-id="112" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                }, {
                  label: "Send Email",
                  icon: <Inbox size={16} data-magicpath-id="113" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                }].map((action, index) => <button key={index} className="flex items-center space-x-2 p-3 bg-background border border-border rounded-lg hover:bg-accent transition-colors" data-magicpath-id="114" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                      {action.icon}
                      <span className="text-sm font-medium" data-magicpath-id="115" data-magicpath-path="NimbusCRMDashboardApp.tsx">{action.label}</span>
                    </button>)}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Right Utility Rail */}
      {rightRailOpen && <motion.div initial={{
      x: 320
    }} animate={{
      x: 0
    }} className="w-80 bg-card/30 backdrop-blur-sm border-l border-border flex flex-col" data-magicpath-id="116" data-magicpath-path="NimbusCRMDashboardApp.tsx">
          <div className="p-4 border-b border-border flex items-center justify-between" data-magicpath-id="117" data-magicpath-path="NimbusCRMDashboardApp.tsx">
            <h3 className="font-semibold text-foreground" data-magicpath-id="118" data-magicpath-path="NimbusCRMDashboardApp.tsx">AI Copilot</h3>
            <button onClick={() => setRightRailOpen(false)} className="p-1 text-muted-foreground hover:text-foreground" data-magicpath-id="119" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              <X size={16} data-magicpath-id="120" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
            </button>
          </div>
          
          <div className="flex-1 p-4 space-y-4" data-magicpath-id="121" data-magicpath-path="NimbusCRMDashboardApp.tsx">
            <div className="bg-background border border-border rounded-lg p-4" data-magicpath-id="122" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              <div className="flex items-start space-x-3" data-magicpath-id="123" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center" data-magicpath-id="124" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  <Bot size={16} className="text-primary" data-magicpath-id="125" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                </div>
                <div className="flex-1" data-magicpath-id="126" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                  <p className="text-sm text-foreground mb-2" data-magicpath-id="127" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    I noticed 3 deals in your pipeline haven't been updated in over a week. 
                    Would you like me to help prioritize follow-ups?
                  </p>
                  <button className="text-xs text-primary hover:underline" data-magicpath-id="128" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    Show me →
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-background border border-border rounded-lg p-4" data-magicpath-id="129" data-magicpath-path="NimbusCRMDashboardApp.tsx">
              <h4 className="font-medium text-foreground mb-3" data-magicpath-id="130" data-magicpath-path="NimbusCRMDashboardApp.tsx">Recent Records</h4>
              <div className="space-y-3" data-magicpath-id="131" data-magicpath-path="NimbusCRMDashboardApp.tsx">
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
            }].map((record, index) => <div key={index} className="flex items-center space-x-3 hover:bg-muted/30 rounded-lg p-2 transition-colors cursor-pointer" data-magicpath-id="132" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary/20 to-primary/10 rounded-full flex items-center justify-center" data-magicpath-id="133" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                      <span className="text-xs font-semibold text-primary" data-magicpath-id="134" data-magicpath-path="NimbusCRMDashboardApp.tsx">{record.avatar}</span>
                    </div>
                    <div className="flex-1 min-w-0" data-magicpath-id="135" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                      <p className="text-sm font-medium text-foreground truncate" data-magicpath-id="136" data-magicpath-path="NimbusCRMDashboardApp.tsx">{record.name}</p>
                      <p className="text-xs text-muted-foreground truncate" data-magicpath-id="137" data-magicpath-path="NimbusCRMDashboardApp.tsx">{record.company}</p>
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center" data-magicpath-id="138" data-magicpath-path="NimbusCRMDashboardApp.tsx">
                      <Clock size={12} className="mr-1" data-magicpath-id="139" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
                      {record.time}
                    </div>
                  </div>)}
              </div>
            </div>
          </div>
        </motion.div>}

      {/* Right Rail Toggle (when closed) */}
      {!rightRailOpen && <button onClick={() => setRightRailOpen(true)} className="fixed right-4 top-1/2 transform -translate-y-1/2 p-2 bg-card border border-border rounded-lg shadow-lg hover:bg-accent transition-colors" data-magicpath-id="140" data-magicpath-path="NimbusCRMDashboardApp.tsx">
          <Bot size={16} className="text-muted-foreground" data-magicpath-id="141" data-magicpath-path="NimbusCRMDashboardApp.tsx" />
        </button>}
    </div>;
};