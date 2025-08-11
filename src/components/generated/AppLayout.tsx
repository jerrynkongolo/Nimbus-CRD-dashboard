import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Bell, HelpCircle, User, ChevronDown, Home, Inbox, Users, Building2, Contact, Handshake, BarChart3, Calendar, CheckSquare, PieChart, Settings, Bot, Activity, Clock, Menu, X, ChevronLeft, ChevronRight, Zap, FileText, Target } from 'lucide-react';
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
  }} className={`relative flex items-center px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 group ${active ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'}`} data-magicpath-id="0" data-magicpath-path="AppLayout.tsx">
      <div className="w-5 h-5 flex-shrink-0" data-magicpath-id="1" data-magicpath-path="AppLayout.tsx">{icon}</div>
      
      <AnimatePresence data-magicpath-id="2" data-magicpath-path="AppLayout.tsx">
        {!collapsed && <motion.span initial={{
        opacity: 0,
        width: 0
      }} animate={{
        opacity: 1,
        width: 'auto'
      }} exit={{
        opacity: 0,
        width: 0
      }} className="ml-3 text-sm font-medium whitespace-nowrap overflow-hidden" data-magicpath-id="3" data-magicpath-path="AppLayout.tsx">
            {label}
          </motion.span>}
      </AnimatePresence>

      {badge && badge > 0 && <motion.div initial={{
      scale: 0
    }} animate={{
      scale: 1
    }} className={`${collapsed ? 'absolute -top-1 -right-1' : 'ml-auto'} 
            w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center`} data-magicpath-id="4" data-magicpath-path="AppLayout.tsx">
          {badge > 99 ? '99+' : badge}
        </motion.div>}

      {/* Tooltip for collapsed state */}
      {collapsed && <div className="absolute left-full ml-2 px-2 py-1 bg-popover text-popover-foreground text-xs rounded-md shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-50" data-magicpath-id="5" data-magicpath-path="AppLayout.tsx">
          {label}
          {badge && badge > 0 && <span className="ml-1 px-1.5 py-0.5 bg-red-500 text-white rounded-full text-xs" data-magicpath-id="6" data-magicpath-path="AppLayout.tsx">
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
  return <header className="bg-card/30 backdrop-blur-sm border-b border-border px-6 py-4 sticky top-0 z-40" data-magicpath-id="7" data-magicpath-path="AppLayout.tsx">
      <div className="flex items-center justify-between" data-magicpath-id="8" data-magicpath-path="AppLayout.tsx">
        <div className="flex items-center space-x-4" data-magicpath-id="9" data-magicpath-path="AppLayout.tsx">
          <h2 className="text-xl font-semibold text-foreground" data-magicpath-id="10" data-magicpath-path="AppLayout.tsx">Dashboard</h2>
          <div className="hidden md:flex items-center space-x-2 text-xs text-muted-foreground" data-magicpath-id="11" data-magicpath-path="AppLayout.tsx">
            <span data-magicpath-id="12" data-magicpath-path="AppLayout.tsx">•</span>
            <span data-magicpath-id="13" data-magicpath-path="AppLayout.tsx">Last updated 2 min ago</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-3" data-magicpath-id="14" data-magicpath-path="AppLayout.tsx">
          {/* Global Search */}
          <motion.div whileHover={{
          scale: 1.02
        }} className="relative hidden md:block" data-magicpath-id="15" data-magicpath-path="AppLayout.tsx">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" data-magicpath-id="16" data-magicpath-path="AppLayout.tsx" />
            <input type="text" placeholder="Search... (⌘K)" onClick={onSearch} className="pl-10 pr-4 py-2 bg-background/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary w-64 transition-all duration-200" data-magicpath-id="17" data-magicpath-path="AppLayout.tsx" />
          </motion.div>

          {/* Mobile Search */}
          <button onClick={onSearch} className="md:hidden p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="18" data-magicpath-path="AppLayout.tsx">
            <Search size={18} data-magicpath-id="19" data-magicpath-path="AppLayout.tsx" />
          </button>

          {/* Quick Add */}
          <motion.button whileHover={{
          scale: 1.05
        }} whileTap={{
          scale: 0.95
        }} onClick={onQuickAdd} className="p-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors shadow-sm" data-magicpath-id="20" data-magicpath-path="AppLayout.tsx">
            <Plus size={16} data-magicpath-id="21" data-magicpath-path="AppLayout.tsx" />
          </motion.button>

          {/* Notifications */}
          <motion.button whileHover={{
          scale: 1.05
        }} className="relative p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="22" data-magicpath-path="AppLayout.tsx">
            <Bell size={16} data-magicpath-id="23" data-magicpath-path="AppLayout.tsx" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" data-magicpath-id="24" data-magicpath-path="AppLayout.tsx"></div>
          </motion.button>

          {/* Help */}
          <motion.button whileHover={{
          scale: 1.05
        }} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="25" data-magicpath-path="AppLayout.tsx">
            <HelpCircle size={16} data-magicpath-id="26" data-magicpath-path="AppLayout.tsx" />
          </motion.button>

          {/* Team Switcher */}
          <div className="hidden lg:flex items-center space-x-2 px-3 py-2 bg-background/50 border border-border rounded-lg cursor-pointer hover:bg-accent/50 transition-colors" data-magicpath-id="27" data-magicpath-path="AppLayout.tsx">
            <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md flex items-center justify-center" data-magicpath-id="28" data-magicpath-path="AppLayout.tsx">
              <span className="text-white text-xs font-bold" data-magicpath-id="29" data-magicpath-path="AppLayout.tsx">A</span>
            </div>
            <span className="text-sm font-medium text-foreground" data-magicpath-id="30" data-magicpath-path="AppLayout.tsx">Acme Inc.</span>
            <ChevronDown size={14} className="text-muted-foreground" data-magicpath-id="31" data-magicpath-path="AppLayout.tsx" />
          </div>

          {/* User Avatar */}
          <motion.div whileHover={{
          scale: 1.05
        }} className="flex items-center space-x-2 cursor-pointer px-2 py-1 rounded-lg hover:bg-accent/50 transition-colors" data-magicpath-id="32" data-magicpath-path="AppLayout.tsx">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center" data-magicpath-id="33" data-magicpath-path="AppLayout.tsx">
              <User size={16} className="text-primary-foreground" data-magicpath-id="34" data-magicpath-path="AppLayout.tsx" />
            </div>
            <div className="hidden md:block" data-magicpath-id="35" data-magicpath-path="AppLayout.tsx">
              <div className="text-sm font-medium text-foreground" data-magicpath-id="36" data-magicpath-path="AppLayout.tsx">Sam Wilson</div>
              <div className="text-xs text-muted-foreground" data-magicpath-id="37" data-magicpath-path="AppLayout.tsx">Online</div>
            </div>
            <ChevronDown size={14} className="text-muted-foreground" data-magicpath-id="38" data-magicpath-path="AppLayout.tsx" />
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
    icon: <Home size={20} data-magicpath-id="39" data-magicpath-path="AppLayout.tsx" />,
    label: "Dashboard",
    active: true
  }, {
    icon: <Inbox size={20} data-magicpath-id="40" data-magicpath-path="AppLayout.tsx" />,
    label: "Inbox",
    badge: 12
  }, {
    icon: <Users size={20} data-magicpath-id="41" data-magicpath-path="AppLayout.tsx" />,
    label: "Leads",
    badge: 5
  }, {
    icon: <Building2 size={20} data-magicpath-id="42" data-magicpath-path="AppLayout.tsx" />,
    label: "Accounts"
  }, {
    icon: <Contact size={20} data-magicpath-id="43" data-magicpath-path="AppLayout.tsx" />,
    label: "Contacts"
  }, {
    icon: <Handshake size={20} data-magicpath-id="44" data-magicpath-path="AppLayout.tsx" />,
    label: "Deals",
    badge: 3
  }, {
    icon: <BarChart3 size={20} data-magicpath-id="45" data-magicpath-path="AppLayout.tsx" />,
    label: "Pipeline"
  }, {
    icon: <Calendar size={20} data-magicpath-id="46" data-magicpath-path="AppLayout.tsx" />,
    label: "Calendar"
  }, {
    icon: <CheckSquare size={20} data-magicpath-id="47" data-magicpath-path="AppLayout.tsx" />,
    label: "Tasks",
    badge: 8
  }, {
    icon: <PieChart size={20} data-magicpath-id="48" data-magicpath-path="AppLayout.tsx" />,
    label: "Reports"
  }, {
    icon: <Zap size={20} data-magicpath-id="49" data-magicpath-path="AppLayout.tsx" />,
    label: "Playbooks"
  }, {
    icon: <Settings size={20} data-magicpath-id="50" data-magicpath-path="AppLayout.tsx" />,
    label: "Settings"
  }];
  return <motion.div animate={{
    width: collapsed ? 80 : 280
  }} transition={{
    duration: 0.3,
    ease: "easeInOut"
  }} className="bg-card/30 backdrop-blur-sm border-r border-border flex flex-col relative z-30" data-magicpath-id="51" data-magicpath-path="AppLayout.tsx">
      {/* Logo */}
      <div className="p-6 border-b border-border" data-magicpath-id="52" data-magicpath-path="AppLayout.tsx">
        <div className="flex items-center" data-magicpath-id="53" data-magicpath-path="AppLayout.tsx">
          <motion.div whileHover={{
          scale: 1.05
        }} className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-lg flex items-center justify-center shadow-sm" data-magicpath-id="54" data-magicpath-path="AppLayout.tsx">
            <span className="text-primary-foreground font-bold text-sm" data-magicpath-id="55" data-magicpath-path="AppLayout.tsx">N</span>
          </motion.div>
          
          <AnimatePresence data-magicpath-id="56" data-magicpath-path="AppLayout.tsx">
            {!collapsed && <motion.div initial={{
            opacity: 0,
            x: -10
          }} animate={{
            opacity: 1,
            x: 0
          }} exit={{
            opacity: 0,
            x: -10
          }} className="ml-3" data-magicpath-id="57" data-magicpath-path="AppLayout.tsx">
                <h1 className="font-semibold text-foreground" data-magicpath-id="58" data-magicpath-path="AppLayout.tsx">Nimbus CRM</h1>
                <p className="text-xs text-muted-foreground" data-magicpath-id="59" data-magicpath-path="AppLayout.tsx">AI-Powered Sales</p>
              </motion.div>}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto" data-magicpath-id="60" data-magicpath-path="AppLayout.tsx">
        <div className="space-y-1" data-magicpath-id="61" data-magicpath-path="AppLayout.tsx">
          {navigationItems.slice(0, 6).map((item, index) => <NavigationItem key={index} icon={item.icon} label={item.label} active={item.active} collapsed={collapsed} badge={item.badge} data-magicpath-id="62" data-magicpath-path="AppLayout.tsx" />)}
        </div>

        <div className="pt-4" data-magicpath-id="63" data-magicpath-path="AppLayout.tsx">
          {!collapsed && <div className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wider" data-magicpath-id="64" data-magicpath-path="AppLayout.tsx">
              Tools
            </div>}
          <div className="space-y-1" data-magicpath-id="65" data-magicpath-path="AppLayout.tsx">
            {navigationItems.slice(6).map((item, index) => <NavigationItem key={index + 6} icon={item.icon} label={item.label} collapsed={collapsed} badge={item.badge} data-magicpath-id="66" data-magicpath-path="AppLayout.tsx" />)}
          </div>
        </div>
      </nav>

      {/* Sidebar Toggle */}
      <div className="p-4 border-t border-border" data-magicpath-id="67" data-magicpath-path="AppLayout.tsx">
        <motion.button whileHover={{
        scale: 1.05
      }} whileTap={{
        scale: 0.95
      }} onClick={onToggle} className="w-full flex items-center justify-center p-2 rounded-lg hover:bg-accent/50 transition-colors group" data-magicpath-id="68" data-magicpath-path="AppLayout.tsx">
          {collapsed ? <ChevronRight size={20} className="text-muted-foreground group-hover:text-foreground" data-magicpath-id="69" data-magicpath-path="AppLayout.tsx" /> : <ChevronLeft size={20} className="text-muted-foreground group-hover:text-foreground" data-magicpath-id="70" data-magicpath-path="AppLayout.tsx" />}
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
      <AnimatePresence data-magicpath-id="71" data-magicpath-path="AppLayout.tsx">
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
      }} className="w-80 bg-card/30 backdrop-blur-sm border-l border-border flex flex-col z-20" data-magicpath-id="72" data-magicpath-path="AppLayout.tsx">
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center justify-between" data-magicpath-id="73" data-magicpath-path="AppLayout.tsx">
              <div className="flex items-center space-x-2" data-magicpath-id="74" data-magicpath-path="AppLayout.tsx">
                <Bot size={18} className="text-primary" data-magicpath-id="75" data-magicpath-path="AppLayout.tsx" />
                <h3 className="font-semibold text-foreground" data-magicpath-id="76" data-magicpath-path="AppLayout.tsx">AI Copilot</h3>
              </div>
              <button onClick={onToggle} className="p-1 text-muted-foreground hover:text-foreground hover:bg-accent rounded-md transition-colors" data-magicpath-id="77" data-magicpath-path="AppLayout.tsx">
                <X size={16} data-magicpath-id="78" data-magicpath-path="AppLayout.tsx" />
              </button>
            </div>
            
            {/* Content */}
            <div className="flex-1 overflow-y-auto" data-magicpath-id="79" data-magicpath-path="AppLayout.tsx">
              {/* AI Insights */}
              <div className="p-4 space-y-4" data-magicpath-id="80" data-magicpath-path="AppLayout.tsx">
                <motion.div initial={{
              opacity: 0,
              y: 10
            }} animate={{
              opacity: 1,
              y: 0
            }} className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-lg p-4" data-magicpath-id="81" data-magicpath-path="AppLayout.tsx">
                  <div className="flex items-start space-x-3" data-magicpath-id="82" data-magicpath-path="AppLayout.tsx">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center" data-magicpath-id="83" data-magicpath-path="AppLayout.tsx">
                      <Target size={16} className="text-primary" data-magicpath-id="84" data-magicpath-path="AppLayout.tsx" />
                    </div>
                    <div className="flex-1" data-magicpath-id="85" data-magicpath-path="AppLayout.tsx">
                      <h4 className="font-medium text-foreground mb-1" data-magicpath-id="86" data-magicpath-path="AppLayout.tsx">Deal at Risk</h4>
                      <p className="text-sm text-muted-foreground mb-3" data-magicpath-id="87" data-magicpath-path="AppLayout.tsx">
                        Acme Corp deal ($50K) hasn't been updated in 8 days. Last activity shows pricing concerns.
                      </p>
                      <button className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded-md hover:bg-primary/90 transition-colors" data-magicpath-id="88" data-magicpath-path="AppLayout.tsx">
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
            }} className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg p-4" data-magicpath-id="89" data-magicpath-path="AppLayout.tsx">
                  <div className="flex items-start space-x-3" data-magicpath-id="90" data-magicpath-path="AppLayout.tsx">
                    <div className="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center" data-magicpath-id="91" data-magicpath-path="AppLayout.tsx">
                      <Zap size={16} className="text-emerald-600" data-magicpath-id="92" data-magicpath-path="AppLayout.tsx" />
                    </div>
                    <div className="flex-1" data-magicpath-id="93" data-magicpath-path="AppLayout.tsx">
                      <h4 className="font-medium text-foreground mb-1" data-magicpath-id="94" data-magicpath-path="AppLayout.tsx">Hot Lead</h4>
                      <p className="text-sm text-muted-foreground mb-3" data-magicpath-id="95" data-magicpath-path="AppLayout.tsx">
                        TechStart Inc. visited pricing page 5x today. High intent score: 92/100.
                      </p>
                      <button className="text-xs bg-emerald-600 text-white px-3 py-1 rounded-md hover:bg-emerald-700 transition-colors" data-magicpath-id="96" data-magicpath-path="AppLayout.tsx">
                        Reach Out Now
                      </button>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Activity Timeline */}
              <div className="border-t border-border p-4" data-magicpath-id="97" data-magicpath-path="AppLayout.tsx">
                <h4 className="font-medium text-foreground mb-4 flex items-center" data-magicpath-id="98" data-magicpath-path="AppLayout.tsx">
                  <Activity size={16} className="mr-2" data-magicpath-id="99" data-magicpath-path="AppLayout.tsx" />
                  Recent Activity
                </h4>
                <div className="space-y-4" data-magicpath-id="100" data-magicpath-path="AppLayout.tsx">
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
              }} className="flex items-start space-x-3" data-magicpath-id="101" data-magicpath-path="AppLayout.tsx">
                      <div className="w-6 h-6 bg-muted rounded-full flex items-center justify-center" data-magicpath-id="102" data-magicpath-path="AppLayout.tsx">
                        <div className="w-2 h-2 bg-primary rounded-full" data-magicpath-id="103" data-magicpath-path="AppLayout.tsx"></div>
                      </div>
                      <div className="flex-1" data-magicpath-id="104" data-magicpath-path="AppLayout.tsx">
                        <p className="text-sm text-foreground" data-magicpath-id="105" data-magicpath-path="AppLayout.tsx">{activity.desc}</p>
                        <p className="text-xs text-muted-foreground" data-magicpath-id="106" data-magicpath-path="AppLayout.tsx">{activity.time}</p>
                      </div>
                    </motion.div>)}
                </div>
              </div>

              {/* Recent Records */}
              <div className="border-t border-border p-4" data-magicpath-id="107" data-magicpath-path="AppLayout.tsx">
                <h4 className="font-medium text-foreground mb-4 flex items-center" data-magicpath-id="108" data-magicpath-path="AppLayout.tsx">
                  <Clock size={16} className="mr-2" data-magicpath-id="109" data-magicpath-path="AppLayout.tsx" />
                  Recent Records
                </h4>
                <div className="space-y-3" data-magicpath-id="110" data-magicpath-path="AppLayout.tsx">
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
              }} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-accent/30 cursor-pointer transition-colors group" data-magicpath-id="111" data-magicpath-path="AppLayout.tsx">
                      <div className="w-8 h-8 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center" data-magicpath-id="112" data-magicpath-path="AppLayout.tsx">
                        <span className="text-muted-foreground text-xs font-bold" data-magicpath-id="113" data-magicpath-path="AppLayout.tsx">
                          {record.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0" data-magicpath-id="114" data-magicpath-path="AppLayout.tsx">
                        <p className="text-sm font-medium text-foreground truncate" data-magicpath-id="115" data-magicpath-path="AppLayout.tsx">{record.name}</p>
                        <div className="flex items-center space-x-2" data-magicpath-id="116" data-magicpath-path="AppLayout.tsx">
                          <span className="text-xs text-muted-foreground" data-magicpath-id="117" data-magicpath-path="AppLayout.tsx">{record.type}</span>
                          <span className="text-xs text-muted-foreground" data-magicpath-id="118" data-magicpath-path="AppLayout.tsx">•</span>
                          <span className="text-xs text-muted-foreground" data-magicpath-id="119" data-magicpath-path="AppLayout.tsx">{record.time}</span>
                        </div>
                        <div className="flex items-center justify-between mt-1" data-magicpath-id="120" data-magicpath-path="AppLayout.tsx">
                          <span className="text-xs font-medium text-primary" data-magicpath-id="121" data-magicpath-path="AppLayout.tsx">{record.value}</span>
                          <div className={`w-2 h-2 rounded-full ${record.status === 'active' ? 'bg-emerald-500' : record.status === 'hot' ? 'bg-red-500' : record.status === 'negotiation' ? 'bg-amber-500' : record.status === 'qualified' ? 'bg-blue-500' : record.status === 'renewal' ? 'bg-purple-500' : 'bg-gray-400'}`} data-magicpath-id="122" data-magicpath-path="AppLayout.tsx" />
                        </div>
                      </div>
                    </motion.div>)}
                </div>
              </div>
            </div>
          </motion.div>}
      </AnimatePresence>

      {/* Right Rail Toggle (when closed) */}
      <AnimatePresence data-magicpath-id="123" data-magicpath-path="AppLayout.tsx">
        {!open && <motion.button initial={{
        opacity: 0,
        x: 20
      }} animate={{
        opacity: 1,
        x: 0
      }} exit={{
        opacity: 0,
        x: 20
      }} onClick={onToggle} className="fixed right-4 top-1/2 transform -translate-y-1/2 p-3 bg-card/80 backdrop-blur-sm border border-border rounded-lg shadow-lg hover:bg-accent/50 transition-colors z-50" data-magicpath-id="124" data-magicpath-path="AppLayout.tsx">
            <Bot size={18} className="text-primary" data-magicpath-id="125" data-magicpath-path="AppLayout.tsx" />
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
  return <div className="h-screen w-full bg-gradient-to-br from-background via-background to-muted/20 flex overflow-hidden" data-magicpath-id="126" data-magicpath-path="AppLayout.tsx">
      {/* Left Sidebar */}
      <LeftSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} data-magicpath-id="127" data-magicpath-path="AppLayout.tsx" />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden" data-magicpath-id="128" data-magicpath-path="AppLayout.tsx">
        <TopBar onQuickAdd={onQuickAdd} onSearch={onSearch} data-magicpath-id="129" data-magicpath-path="AppLayout.tsx" />
        <main className="flex-1 overflow-auto" data-magicpath-id="130" data-magicpath-path="AppLayout.tsx">
          {children}
        </main>
      </div>

      {/* Right Utility Rail */}
      <RightUtilityRail open={rightRailOpen} onToggle={() => setRightRailOpen(!rightRailOpen)} data-magicpath-id="131" data-magicpath-path="AppLayout.tsx" />
    </div>;
};