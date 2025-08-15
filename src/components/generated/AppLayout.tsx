import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Bell, HelpCircle, User, ChevronDown, Home, Inbox, Users, Building2, Contact, Handshake, BarChart3, Calendar, CheckSquare, PieChart, Settings, Bot, Activity, Clock, Menu, X, ChevronLeft, ChevronRight, Zap, FileText, Target } from 'lucide-react';
import logo from '../../assets/logo.png';
interface NavigationItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  collapsed?: boolean;
  badge?: number;
}
const NavigationItem: React.FC<NavigationItemProps> = ({
  icon,
  label,
  active = false,
  collapsed = false,
  badge
}) => {
  return <motion.div whileHover={{
    x: collapsed ? 0 : 2
  }} whileTap={{
    scale: 0.98
  }} className={`relative flex items-center px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 group ${active ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'}`}>
      <div className="w-5 h-5 flex-shrink-0">{icon}</div>
      
      <AnimatePresence>
        {!collapsed && <motion.span initial={{
        opacity: 0,
        width: 0
      }} animate={{
        opacity: 1,
        width: 'auto'
      }} exit={{
        opacity: 0,
        width: 0
      }} className="ml-3 text-sm font-medium whitespace-nowrap overflow-hidden">
            {label}
          </motion.span>}
      </AnimatePresence>

      {badge && badge > 0 && <motion.div initial={{
      scale: 0
    }} animate={{
      scale: 1
    }} className={`${collapsed ? 'absolute -top-1 -right-1' : 'ml-auto'} 
            w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center`}>
          {badge > 99 ? '99+' : badge}
        </motion.div>}

      {/* Tooltip for collapsed state */}
      {collapsed && <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50">
          {label}
          {badge && badge > 0 && <span className="ml-1 px-1.5 py-0.5 bg-red-500 text-white rounded-full text-xs">
              {badge > 99 ? '99+' : badge}
            </span>}
        </div>}
    </motion.div>;
};
interface TopBarProps {
  onQuickAdd: () => void;
  onSearch: () => void;
}
const TopBar: React.FC<TopBarProps> = ({
  onQuickAdd,
  onSearch
}) => {
  return <header className="bg-card/30 backdrop-blur-sm border-b border-border px-6 py-4 sticky top-0 z-40">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold text-foreground">Dashboard</h2>
          <div className="hidden md:flex items-center space-x-2 text-xs text-muted-foreground">
            <span>•</span>
            <span>Last updated 2 min ago</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Global Search */}
          <motion.div whileHover={{
          scale: 1.02
        }} className="relative hidden md:block">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input type="text" placeholder="Search... (⌘K)" onClick={onSearch} className="pl-10 pr-4 py-2 bg-background/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64 transition-all duration-200" />
          </motion.div>

          {/* Mobile Search */}
          <button onClick={onSearch} className="md:hidden p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
            <Search size={18} />
          </button>

          {/* Quick Add */}
          <motion.button whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} onClick={onQuickAdd} className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-sm">
            <Plus size={16} />
          </motion.button>

          {/* Notifications */}
          <motion.button whileHover={{
          scale: 1.05
        }} className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
            <Bell size={16} />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
          </motion.button>

          {/* Help */}
          <motion.button whileHover={{
          scale: 1.05
        }} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
            <HelpCircle size={16} />
          </motion.button>

          {/* Team Switcher */}
          <div className="hidden lg:flex items-center space-x-2 px-3 py-2 bg-background/50 border border-border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center">
              <span className="text-white text-xs font-bold">A</span>
            </div>
            <span className="text-sm font-medium text-foreground">Acme Inc.</span>
            <ChevronDown size={14} className="text-muted-foreground" />
          </div>

          {/* User Avatar */}
          <motion.div whileHover={{
          scale: 1.05
        }} className="flex items-center space-x-2 cursor-pointer px-2 py-1 rounded-lg hover:bg-accent/50 transition-colors">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center">
              <User size={16} className="text-primary-foreground" />
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-medium text-foreground">Sam Wilson</div>
              <div className="text-xs text-muted-foreground">Online</div>
            </div>
            <ChevronDown size={14} className="text-muted-foreground" />
          </motion.div>
        </div>
      </div>
    </header>;
};
interface LeftSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}
const LeftSidebar: React.FC<LeftSidebarProps> = ({
  collapsed,
  onToggle
}) => {
  const navigationItems = [{
    icon: <Home size={20} />,
    label: "Dashboard",
    active: true
  }, {
    icon: <Inbox size={20} />,
    label: "Inbox",
    badge: 12
  }, {
    icon: <Users size={20} />,
    label: "Leads",
    badge: 5
  }, {
    icon: <Building2 size={20} />,
    label: "Accounts"
  }, {
    icon: <Contact size={20} />,
    label: "Contacts"
  }, {
    icon: <Handshake size={20} />,
    label: "Deals",
    badge: 3
  }, {
    icon: <BarChart3 size={20} />,
    label: "Pipeline"
  }, {
    icon: <Calendar size={20} />,
    label: "Calendar"
  }, {
    icon: <CheckSquare size={20} />,
    label: "Tasks",
    badge: 8
  }, {
    icon: <PieChart size={20} />,
    label: "Reports"
  }, {
    icon: <Zap size={20} />,
    label: "Playbooks"
  }, {
    icon: <Settings size={20} />,
    label: "Settings"
  }];
  return <motion.div animate={{
    width: collapsed ? 80 : 280
  }} transition={{
    duration: 0.3,
    ease: "easeInOut"
  }} className="bg-card/30 backdrop-blur-sm border-r border-border flex flex-col relative z-30">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center">
          <motion.div whileHover={{
          scale: 1.05
        }} className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center shadow-sm">
            <img src={logo} alt="logo" />
          </motion.div>
          
          <AnimatePresence>
            {!collapsed && <motion.div initial={{
            opacity: 0,
            x: -10
          }} animate={{
            opacity: 1,
            x: 0
          }} exit={{
            opacity: 0,
            x: -10
          }} className="ml-3">
                <h1 className="font-semibold text-foreground">Nimbus CRM</h1>
                <p className="text-xs text-muted-foreground">AI-Powered Sales</p>
              </motion.div>}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <div className="space-y-1">
          {navigationItems.slice(0, 6).map((item, index) => <NavigationItem key={index} icon={item.icon} label={item.label} active={item.active} collapsed={collapsed} badge={item.badge} />)}
        </div>

        <div className="pt-4">
          {!collapsed && <div className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Tools
            </div>}
          <div className="space-y-1">
            {navigationItems.slice(6).map((item, index) => <NavigationItem key={index + 6} icon={item.icon} label={item.label} collapsed={collapsed} badge={item.badge} />)}
          </div>
        </div>
      </nav>

      {/* Sidebar Toggle */}
      <div className="p-4 border-t border-border">
        <motion.button whileHover={{
        scale: 1.05
      }} whileTap={{
        scale: 0.95
      }} onClick={onToggle} className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-accent/50 transition-colors group">
          {collapsed ? <ChevronRight size={20} className="text-muted-foreground group-hover:text-foreground" /> : <ChevronLeft size={20} className="text-muted-foreground group-hover:text-foreground" />}
        </motion.button>
      </div>
    </motion.div>;
};
interface RightUtilityRailProps {
  open: boolean;
  onToggle: () => void;
}
const RightUtilityRail: React.FC<RightUtilityRailProps> = ({
  open,
  onToggle
}) => {
  return <>
      <AnimatePresence>
        {open && <motion.div initial={{
        x: 320,
        opacity: 0
      }} animate={{
        x: 0,
        opacity: 1
      }} exit={{
        x: 320,
        opacity: 0
      }} transition={{
        duration: 0.3,
        ease: "easeInOut"
      }} className="w-80 bg-card/30 backdrop-blur-sm border-l border-border flex flex-col z-20">
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bot size={18} className="text-primary" />
                <h3 className="font-semibold text-foreground">AI Copilot</h3>
              </div>
              <button onClick={onToggle} className="p-1 text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors">
                <X size={16} />
              </button>
            </div>
            
            {/* Content */}
            <div className="flex-1 overflow-y-auto">
              {/* AI Insights */}
              <div className="p-4 space-y-4">
                <motion.div initial={{
              opacity: 0,
              y: 10
            }} animate={{
              opacity: 1,
              y: 0
            }} className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Target size={16} className="text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground mb-1">Deal at Risk</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Acme Corp deal ($50K) hasn't been updated in 8 days. Last activity shows pricing concerns.
                      </p>
                      <button className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded-md hover:bg-primary/90 transition-colors">
                        Schedule Follow-up
                      </button>
                    </div>
                  </div>
                </motion.div>

                <motion.div initial={{
              opacity: 0,
              y: 10
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.1
            }} className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center">
                      <Zap size={16} className="text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground mb-1">Hot Lead</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        TechStart Inc. visited pricing page 5x today. High intent score: 92/100.
                      </p>
                      <button className="text-xs bg-emerald-600 text-white px-3 py-1 rounded-md hover:bg-emerald-700 transition-colors">
                        Reach Out Now
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Activity Timeline */}
              <div className="border-t border-border p-4">
                <h4 className="font-medium text-foreground mb-4 flex items-center">
                  <Activity size={16} className="mr-2" />
                  Recent Activity
                </h4>
                <div className="space-y-4">
                  {[{
                type: 'email',
                time: '2m ago',
                desc: 'Email opened by John Smith'
              }, {
                type: 'call',
                time: '15m ago',
                desc: 'Call completed with Sarah Johnson'
              }, {
                type: 'meeting',
                time: '1h ago',
                desc: 'Demo scheduled for tomorrow'
              }, {
                type: 'note',
                time: '2h ago',
                desc: 'Added follow-up note to deal'
              }].map((activity, index) => <motion.div key={index} initial={{
                opacity: 0,
                x: 10
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                delay: index * 0.05
              }} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-foreground">{activity.desc}</p>
                        <p className="text-xs text-muted-foreground">{activity.time}</p>
                      </div>
                    </motion.div>)}
                </div>
              </div>

              {/* Recent Records */}
              <div className="border-t border-border p-4">
                <h4 className="font-medium text-foreground mb-4 flex items-center">
                  <Clock size={16} className="mr-2" />
                  Recent Records
                </h4>
                <div className="space-y-3">
                  {[{
                name: 'Acme Corporation',
                type: 'Account',
                time: '5m ago',
                value: '$125K ARR',
                status: 'active'
              }, {
                name: 'Sarah Johnson',
                type: 'Contact',
                time: '12m ago',
                value: 'VP of Sales',
                status: 'hot'
              }, {
                name: 'Q4 Enterprise Deal',
                type: 'Opportunity',
                time: '25m ago',
                value: '$50K',
                status: 'negotiation'
              }, {
                name: 'TechStart Inc.',
                type: 'Lead',
                time: '1h ago',
                value: 'Enterprise',
                status: 'qualified'
              }, {
                name: 'Global Systems Ltd',
                type: 'Account',
                time: '2h ago',
                value: '$200K ARR',
                status: 'renewal'
              }, {
                name: 'Mike Chen',
                type: 'Contact',
                time: '3h ago',
                value: 'CTO',
                status: 'engaged'
              }].map((record, index) => <motion.div key={index} initial={{
                opacity: 0,
                x: 10
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                delay: index * 0.05
              }} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent/30 cursor-pointer transition-colors group">
                      <div className="w-8 h-8 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center">
                        <span className="text-muted-foreground text-xs font-bold">
                          {record.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">{record.name}</p>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-muted-foreground">{record.type}</span>
                          <span className="text-xs text-muted-foreground">•</span>
                          <span className="text-xs text-muted-foreground">{record.time}</span>
                        </div>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs font-medium text-primary">{record.value}</span>
                          <div className={`w-2 h-2 rounded-full ${record.status === 'active' ? 'bg-emerald-500' : record.status === 'hot' ? 'bg-red-500' : record.status === 'negotiation' ? 'bg-amber-500' : record.status === 'qualified' ? 'bg-blue-500' : record.status === 'renewal' ? 'bg-purple-500' : 'bg-gray-400'}`} />
                        </div>
                      </div>
                    </motion.div>)}
                </div>
              </div>
            </div>
          </motion.div>}
      </AnimatePresence>

      {/* Right Rail Toggle (when closed) */}
      <AnimatePresence>
        {!open && <motion.button initial={{
        opacity: 0,
        x: 20
      }} animate={{
        opacity: 1,
        x: 0
      }} exit={{
        opacity: 0,
        x: 20
      }} onClick={onToggle} className="fixed right-4 top-1/2 transform -translate-y-1/2 p-3 bg-card/80 backdrop-blur-sm border border-border rounded-lg shadow-lg hover:bg-accent/50 transition-colors z-50">
            <Bot size={18} className="text-primary" />
          </motion.button>}
      </AnimatePresence>
    </>;
};
interface AppLayoutProps {
  children: React.ReactNode;
  onQuickAdd?: () => void;
  onSearch?: () => void;
}
export const AppLayout: React.FC<AppLayoutProps> = ({
  children,
  onQuickAdd = () => {},
  onSearch = () => {}
}) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [rightRailOpen, setRightRailOpen] = useState(true);
  return <div className="h-screen w-full bg-gradient-to-br from-background via-background to-muted/20 flex overflow-hidden">
      {/* Left Sidebar */}
      <LeftSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onQuickAdd={onQuickAdd} onSearch={onSearch} />
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>

      {/* Right Utility Rail */}
      <RightUtilityRail open={rightRailOpen} onToggle={() => setRightRailOpen(!rightRailOpen)} />
    </div>;
};