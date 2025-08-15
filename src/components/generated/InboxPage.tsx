"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Archive, Star, StarOff, MoreHorizontal, Reply, Forward, Trash2, Clock, User, Building2, Tag, Paperclip, Send, Phone, Calendar, CheckCircle, Circle, AlertCircle, ArrowRight, Inbox, Mail, MailOpen, SortAsc, SortDesc, RefreshCw, Plus, Eye, EyeOff, MessageSquare, Users, Zap } from 'lucide-react';
interface EmailItem {
  id: string;
  from: {
    name: string;
    email: string;
    avatar?: string;
    company?: string;
  };
  subject: string;
  preview: string;
  timestamp: string;
  isRead: boolean;
  isStarred: boolean;
  hasAttachment: boolean;
  priority: 'high' | 'medium' | 'low';
  labels: string[];
  type: 'lead' | 'customer' | 'prospect' | 'internal';
}
interface InboxStats {
  total: number;
  unread: number;
  starred: number;
  archived: number;
}
const EmailListItem: React.FC<{
  email: EmailItem;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onStar: (id: string) => void;
  onRead: (id: string) => void;
}> = ({
  email,
  isSelected,
  onSelect,
  onStar,
  onRead
}) => {
  const getPriorityColor = () => {
    switch (email.priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50/30';
      case 'medium':
        return 'border-l-amber-500 bg-amber-50/30';
      case 'low':
        return 'border-l-emerald-500 bg-emerald-50/30';
      default:
        return 'border-l-muted bg-background';
    }
  };
  const getTypeIcon = () => {
    switch (email.type) {
      case 'lead':
        return <Users size={14} className="text-blue-600" data-magicpath-id="0" data-magicpath-path="InboxPage.tsx" />;
      case 'customer':
        return <Building2 size={14} className="text-emerald-600" data-magicpath-id="1" data-magicpath-path="InboxPage.tsx" />;
      case 'prospect':
        return <User size={14} className="text-purple-600" data-magicpath-id="2" data-magicpath-path="InboxPage.tsx" />;
      case 'internal':
        return <MessageSquare size={14} className="text-gray-600" data-magicpath-id="3" data-magicpath-path="InboxPage.tsx" />;
      default:
        return <Mail size={14} className="text-muted-foreground" data-magicpath-id="4" data-magicpath-path="InboxPage.tsx" />;
    }
  };
  return <motion.div initial={{
    opacity: 0,
    y: 10
  }} animate={{
    opacity: 1,
    y: 0
  }} whileHover={{
    x: 4,
    backgroundColor: 'rgba(0,0,0,0.02)'
  }} onClick={() => onSelect(email.id)} className={`
        border-l-4 ${getPriorityColor()} 
        p-4 cursor-pointer transition-all duration-200 
        ${isSelected ? 'bg-primary/5 border-r-2 border-r-primary' : 'hover:bg-accent/30'}
        ${!email.isRead ? 'font-medium' : 'font-normal'}
      `} data-magicpath-id="5" data-magicpath-path="InboxPage.tsx">
      <div className="flex items-start space-x-3" data-magicpath-id="6" data-magicpath-path="InboxPage.tsx">
        {/* Avatar */}
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center flex-shrink-0" data-magicpath-id="7" data-magicpath-path="InboxPage.tsx">
          {email.from.avatar ? <img src={email.from.avatar} alt={email.from.name} className="w-full h-full rounded-full object-cover" data-magicpath-id="8" data-magicpath-path="InboxPage.tsx" /> : <span className="text-primary-foreground text-sm font-semibold" data-magicpath-id="9" data-magicpath-path="InboxPage.tsx">
              {email.from.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </span>}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0" data-magicpath-id="10" data-magicpath-path="InboxPage.tsx">
          <div className="flex items-center justify-between mb-1" data-magicpath-id="11" data-magicpath-path="InboxPage.tsx">
            <div className="flex items-center space-x-2" data-magicpath-id="12" data-magicpath-path="InboxPage.tsx">
              <h4 className={`text-sm truncate ${!email.isRead ? 'font-semibold text-foreground' : 'font-medium text-foreground'}`} data-magicpath-id="13" data-magicpath-path="InboxPage.tsx">
                {email.from.name}
              </h4>
              {getTypeIcon()}
              {email.from.company && <span className="text-xs text-muted-foreground" data-magicpath-id="14" data-magicpath-path="InboxPage.tsx">• {email.from.company}</span>}
            </div>
            <div className="flex items-center space-x-1" data-magicpath-id="15" data-magicpath-path="InboxPage.tsx">
              <span className="text-xs text-muted-foreground" data-magicpath-id="16" data-magicpath-path="InboxPage.tsx">{email.timestamp}</span>
              {email.hasAttachment && <Paperclip size={12} className="text-muted-foreground" data-magicpath-id="17" data-magicpath-path="InboxPage.tsx" />}
            </div>
          </div>

          <div className="flex items-center justify-between mb-2" data-magicpath-id="18" data-magicpath-path="InboxPage.tsx">
            <h5 className={`text-sm truncate ${!email.isRead ? 'font-medium text-foreground' : 'text-foreground'}`} data-magicpath-id="19" data-magicpath-path="InboxPage.tsx">
              {email.subject}
            </h5>
            <div className="flex items-center space-x-1" data-magicpath-id="20" data-magicpath-path="InboxPage.tsx">
              <button onClick={e => {
              e.stopPropagation();
              onStar(email.id);
            }} className="p-1 hover:bg-accent rounded transition-colors" data-magicpath-id="21" data-magicpath-path="InboxPage.tsx">
                {email.isStarred ? <Star size={14} className="text-amber-500 fill-current" data-magicpath-id="22" data-magicpath-path="InboxPage.tsx" /> : <StarOff size={14} className="text-muted-foreground" data-magicpath-id="23" data-magicpath-path="InboxPage.tsx" />}
              </button>
              <button onClick={e => {
              e.stopPropagation();
              onRead(email.id);
            }} className="p-1 hover:bg-accent rounded transition-colors" data-magicpath-id="24" data-magicpath-path="InboxPage.tsx">
                {email.isRead ? <MailOpen size={14} className="text-muted-foreground" data-magicpath-id="25" data-magicpath-path="InboxPage.tsx" /> : <Mail size={14} className="text-primary" data-magicpath-id="26" data-magicpath-path="InboxPage.tsx" />}
              </button>
            </div>
          </div>

          <p className="text-xs text-muted-foreground line-clamp-2 mb-2" data-magicpath-id="27" data-magicpath-path="InboxPage.tsx">
            {email.preview}
          </p>

          {/* Labels */}
          {email.labels.length > 0 && <div className="flex items-center space-x-1" data-magicpath-id="28" data-magicpath-path="InboxPage.tsx">
              {email.labels.slice(0, 3).map((label, index) => <span key={index} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full" data-magicpath-id="29" data-magicpath-path="InboxPage.tsx">
                  {label}
                </span>)}
              {email.labels.length > 3 && <span className="text-xs text-muted-foreground" data-magicpath-id="30" data-magicpath-path="InboxPage.tsx">
                  +{email.labels.length - 3} more
                </span>}
            </div>}
        </div>
      </div>
    </motion.div>;
};
const InboxSidebar: React.FC<{
  stats: InboxStats;
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
}> = ({
  stats,
  selectedFilter,
  onFilterChange
}) => {
  const filters = [{
    id: 'all',
    label: 'All Messages',
    count: stats.total,
    icon: <Inbox size={16} data-magicpath-id="31" data-magicpath-path="InboxPage.tsx" />
  }, {
    id: 'unread',
    label: 'Unread',
    count: stats.unread,
    icon: <Mail size={16} data-magicpath-id="32" data-magicpath-path="InboxPage.tsx" />
  }, {
    id: 'starred',
    label: 'Starred',
    count: stats.starred,
    icon: <Star size={16} data-magicpath-id="33" data-magicpath-path="InboxPage.tsx" />
  }, {
    id: 'leads',
    label: 'Leads',
    count: 45,
    icon: <Users size={16} data-magicpath-id="34" data-magicpath-path="InboxPage.tsx" />
  }, {
    id: 'customers',
    label: 'Customers',
    count: 23,
    icon: <Building2 size={16} data-magicpath-id="35" data-magicpath-path="InboxPage.tsx" />
  }, {
    id: 'prospects',
    label: 'Prospects',
    count: 67,
    icon: <User size={16} data-magicpath-id="36" data-magicpath-path="InboxPage.tsx" />
  }, {
    id: 'archived',
    label: 'Archived',
    count: stats.archived,
    icon: <Archive size={16} data-magicpath-id="37" data-magicpath-path="InboxPage.tsx" />
  }];
  return <div className="w-64 bg-card/30 backdrop-blur-sm border-r border-border p-4 space-y-2" data-magicpath-id="38" data-magicpath-path="InboxPage.tsx">
      <div className="mb-6" data-magicpath-id="39" data-magicpath-path="InboxPage.tsx">
        <h2 className="text-lg font-semibold text-foreground mb-2" data-magicpath-id="40" data-magicpath-path="InboxPage.tsx">Inbox</h2>
        <button className="w-full flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors" data-magicpath-id="41" data-magicpath-path="InboxPage.tsx">
          <Plus size={16} data-magicpath-id="42" data-magicpath-path="InboxPage.tsx" />
          <span className="text-sm font-medium" data-magicpath-id="43" data-magicpath-path="InboxPage.tsx">Compose</span>
        </button>
      </div>

      <nav className="space-y-1" data-magicpath-id="44" data-magicpath-path="InboxPage.tsx">
        {filters.map(filter => <motion.button key={filter.id} whileHover={{
        x: 2
      }} onClick={() => onFilterChange(filter.id)} className={`
              w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all duration-200
              ${selectedFilter === filter.id ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'}
            `} data-magicpath-id="45" data-magicpath-path="InboxPage.tsx">
            <div className="flex items-center space-x-3" data-magicpath-id="46" data-magicpath-path="InboxPage.tsx">
              {filter.icon}
              <span className="font-medium" data-magicpath-id="47" data-magicpath-path="InboxPage.tsx">{filter.label}</span>
            </div>
            {filter.count > 0 && <span className={`
                px-2 py-0.5 rounded-full text-xs font-medium
                ${selectedFilter === filter.id ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground'}
              `} data-magicpath-id="48" data-magicpath-path="InboxPage.tsx">
                {filter.count}
              </span>}
          </motion.button>)}
      </nav>

      {/* Quick Actions */}
      <div className="pt-6 border-t border-border" data-magicpath-id="49" data-magicpath-path="InboxPage.tsx">
        <h3 className="text-sm font-medium text-foreground mb-3" data-magicpath-id="50" data-magicpath-path="InboxPage.tsx">Quick Actions</h3>
        <div className="space-y-2" data-magicpath-id="51" data-magicpath-path="InboxPage.tsx">
          {[{
          label: 'Schedule Follow-up',
          icon: <Calendar size={14} data-magicpath-id="52" data-magicpath-path="InboxPage.tsx" />
        }, {
          label: 'Create Task',
          icon: <CheckCircle size={14} data-magicpath-id="53" data-magicpath-path="InboxPage.tsx" />
        }, {
          label: 'Add to Sequence',
          icon: <Zap size={14} data-magicpath-id="54" data-magicpath-path="InboxPage.tsx" />
        }].map((action, index) => <button key={index} className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/30 rounded-lg transition-colors" data-magicpath-id="55" data-magicpath-path="InboxPage.tsx">
              {action.icon}
              <span data-magicpath-id="56" data-magicpath-path="InboxPage.tsx">{action.label}</span>
            </button>)}
        </div>
      </div>
    </div>;
};
const EmailPreview: React.FC<{
  email: EmailItem | null;
  onClose: () => void;
}> = ({
  email,
  onClose
}) => {
  if (!email) {
    return <div className="flex-1 flex items-center justify-center bg-muted/20" data-magicpath-id="57" data-magicpath-path="InboxPage.tsx">
        <div className="text-center" data-magicpath-id="58" data-magicpath-path="InboxPage.tsx">
          <Mail size={48} className="text-muted-foreground mx-auto mb-4" data-magicpath-id="59" data-magicpath-path="InboxPage.tsx" />
          <h3 className="text-lg font-medium text-foreground mb-2" data-magicpath-id="60" data-magicpath-path="InboxPage.tsx">No email selected</h3>
          <p className="text-muted-foreground" data-magicpath-id="61" data-magicpath-path="InboxPage.tsx">Choose an email from the list to view its contents</p>
        </div>
      </div>;
  }
  return <div className="flex-1 flex flex-col bg-background" data-magicpath-id="62" data-magicpath-path="InboxPage.tsx">
      {/* Email Header */}
      <div className="border-b border-border p-6" data-magicpath-id="63" data-magicpath-path="InboxPage.tsx">
        <div className="flex items-start justify-between mb-4" data-magicpath-id="64" data-magicpath-path="InboxPage.tsx">
          <div className="flex items-start space-x-4" data-magicpath-id="65" data-magicpath-path="InboxPage.tsx">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center" data-magicpath-id="66" data-magicpath-path="InboxPage.tsx">
              {email.from.avatar ? <img src={email.from.avatar} alt={email.from.name} className="w-full h-full rounded-full object-cover" data-magicpath-id="67" data-magicpath-path="InboxPage.tsx" /> : <span className="text-primary-foreground font-semibold" data-magicpath-id="68" data-magicpath-path="InboxPage.tsx">
                  {email.from.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </span>}
            </div>
            <div data-magicpath-id="69" data-magicpath-path="InboxPage.tsx">
              <h2 className="text-xl font-semibold text-foreground" data-magicpath-id="70" data-magicpath-path="InboxPage.tsx">{email.subject}</h2>
              <div className="flex items-center space-x-2 mt-1" data-magicpath-id="71" data-magicpath-path="InboxPage.tsx">
                <span className="text-sm font-medium text-foreground" data-magicpath-id="72" data-magicpath-path="InboxPage.tsx">{email.from.name}</span>
                <span className="text-sm text-muted-foreground" data-magicpath-id="73" data-magicpath-path="InboxPage.tsx">&lt;{email.from.email}&gt;</span>
                {email.from.company && <>
                    <span className="text-muted-foreground" data-magicpath-id="74" data-magicpath-path="InboxPage.tsx">•</span>
                    <span className="text-sm text-muted-foreground" data-magicpath-id="75" data-magicpath-path="InboxPage.tsx">{email.from.company}</span>
                  </>}
              </div>
              <div className="flex items-center space-x-4 mt-2" data-magicpath-id="76" data-magicpath-path="InboxPage.tsx">
                <span className="text-sm text-muted-foreground" data-magicpath-id="77" data-magicpath-path="InboxPage.tsx">{email.timestamp}</span>
                {email.hasAttachment && <div className="flex items-center space-x-1 text-sm text-muted-foreground" data-magicpath-id="78" data-magicpath-path="InboxPage.tsx">
                    <Paperclip size={14} data-magicpath-id="79" data-magicpath-path="InboxPage.tsx" />
                    <span data-magicpath-id="80" data-magicpath-path="InboxPage.tsx">Has attachment</span>
                  </div>}
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${email.priority === 'high' ? 'bg-red-100 text-red-700' : email.priority === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`} data-magicpath-id="81" data-magicpath-path="InboxPage.tsx">
                  {email.priority} priority
                </div>
              </div>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-2" data-magicpath-id="82" data-magicpath-path="InboxPage.tsx">
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="83" data-magicpath-path="InboxPage.tsx">
              <Reply size={16} data-magicpath-id="84" data-magicpath-path="InboxPage.tsx" />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="85" data-magicpath-path="InboxPage.tsx">
              <Forward size={16} data-magicpath-id="86" data-magicpath-path="InboxPage.tsx" />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="87" data-magicpath-path="InboxPage.tsx">
              <Archive size={16} data-magicpath-id="88" data-magicpath-path="InboxPage.tsx" />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="89" data-magicpath-path="InboxPage.tsx">
              <Trash2 size={16} data-magicpath-id="90" data-magicpath-path="InboxPage.tsx" />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="91" data-magicpath-path="InboxPage.tsx">
              <MoreHorizontal size={16} data-magicpath-id="92" data-magicpath-path="InboxPage.tsx" />
            </button>
          </div>
        </div>

        {/* Labels */}
        {email.labels.length > 0 && <div className="flex items-center space-x-2" data-magicpath-id="93" data-magicpath-path="InboxPage.tsx">
            {email.labels.map((label, index) => <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full" data-magicpath-id="94" data-magicpath-path="InboxPage.tsx">
                {label}
              </span>)}
          </div>}
      </div>

      {/* Email Content */}
      <div className="flex-1 p-6 overflow-y-auto" data-magicpath-id="95" data-magicpath-path="InboxPage.tsx">
        <div className="prose prose-sm max-w-none" data-magicpath-id="96" data-magicpath-path="InboxPage.tsx">
          <p className="text-foreground leading-relaxed" data-magicpath-id="97" data-magicpath-path="InboxPage.tsx">
            Hi Sam,
          </p>
          <p className="text-foreground leading-relaxed" data-magicpath-id="98" data-magicpath-path="InboxPage.tsx">
            I hope this email finds you well. I wanted to follow up on our conversation last week regarding the enterprise solution for our growing team.
          </p>
          <p className="text-foreground leading-relaxed" data-magicpath-id="99" data-magicpath-path="InboxPage.tsx">
            After discussing with our technical team, we're very interested in moving forward with the implementation. We have a few specific questions about:
          </p>
          <ul className="text-foreground" data-magicpath-id="100" data-magicpath-path="InboxPage.tsx">
            <li data-magicpath-id="101" data-magicpath-path="InboxPage.tsx">Integration capabilities with our existing CRM system</li>
            <li data-magicpath-id="102" data-magicpath-path="InboxPage.tsx">Data migration timeline and process</li>
            <li data-magicpath-id="103" data-magicpath-path="InboxPage.tsx">Training requirements for our sales team</li>
            <li data-magicpath-id="104" data-magicpath-path="InboxPage.tsx">Pricing for 50+ users with advanced features</li>
          </ul>
          <p className="text-foreground leading-relaxed" data-magicpath-id="105" data-magicpath-path="InboxPage.tsx">
            Would it be possible to schedule a technical deep-dive session next week? Our CTO would like to join the conversation to address any technical concerns.
          </p>
          <p className="text-foreground leading-relaxed" data-magicpath-id="106" data-magicpath-path="InboxPage.tsx">
            Looking forward to hearing from you soon.
          </p>
          <p className="text-foreground leading-relaxed" data-magicpath-id="107" data-magicpath-path="InboxPage.tsx">
            Best regards,<br data-magicpath-id="108" data-magicpath-path="InboxPage.tsx" />
            {email.from.name}<br data-magicpath-id="109" data-magicpath-path="InboxPage.tsx" />
            {email.from.company}
          </p>
        </div>
      </div>

      {/* Quick Reply */}
      <div className="border-t border-border p-4" data-magicpath-id="110" data-magicpath-path="InboxPage.tsx">
        <div className="flex items-center space-x-3" data-magicpath-id="111" data-magicpath-path="InboxPage.tsx">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center" data-magicpath-id="112" data-magicpath-path="InboxPage.tsx">
            <span className="text-primary-foreground text-xs font-semibold" data-magicpath-id="113" data-magicpath-path="InboxPage.tsx">SW</span>
          </div>
          <div className="flex-1" data-magicpath-id="114" data-magicpath-path="InboxPage.tsx">
            <input type="text" placeholder="Type a quick reply..." className="w-full px-4 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" data-magicpath-id="115" data-magicpath-path="InboxPage.tsx" />
          </div>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium" data-magicpath-id="116" data-magicpath-path="InboxPage.tsx">
            Send
          </button>
        </div>
      </div>
    </div>;
};
export const InboxPage: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'sender' | 'subject'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const stats: InboxStats = {
    total: 247,
    unread: 23,
    starred: 12,
    archived: 156
  };
  const emails: EmailItem[] = [{
    id: '1',
    from: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@techflow.com',
      company: 'TechFlow Solutions'
    },
    subject: 'Enterprise Solution Follow-up',
    preview: 'Hi Sam, I hope this email finds you well. I wanted to follow up on our conversation last week regarding the enterprise solution...',
    timestamp: '2 min ago',
    isRead: false,
    isStarred: true,
    hasAttachment: false,
    priority: 'high',
    labels: ['Hot Lead', 'Enterprise'],
    type: 'lead'
  }, {
    id: '2',
    from: {
      name: 'Michael Chen',
      email: 'mchen@datavault.io',
      company: 'DataVault Inc'
    },
    subject: 'Integration Questions',
    preview: 'Thanks for the demo yesterday. Our team has some technical questions about the API integration capabilities...',
    timestamp: '15 min ago',
    isRead: false,
    isStarred: false,
    hasAttachment: true,
    priority: 'medium',
    labels: ['Technical', 'Integration'],
    type: 'prospect'
  }, {
    id: '3',
    from: {
      name: 'Emily Rodriguez',
      email: 'emily@cloudsync.com',
      company: 'CloudSync Corp'
    },
    subject: 'Pricing Proposal Request',
    preview: 'Hello! We\'re ready to move forward with the implementation. Could you send us a detailed pricing proposal for 100 users?',
    timestamp: '1 hour ago',
    isRead: true,
    isStarred: true,
    hasAttachment: false,
    priority: 'high',
    labels: ['Pricing', 'Ready to Buy'],
    type: 'customer'
  }, {
    id: '4',
    from: {
      name: 'David Kim',
      email: 'david.kim@innovatelab.co',
      company: 'InnovateLab'
    },
    subject: 'Demo Feedback and Next Steps',
    preview: 'The demo was impressive! Our team is excited about the automation features. What are the next steps in the evaluation process?',
    timestamp: '2 hours ago',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
    priority: 'medium',
    labels: ['Demo', 'Evaluation'],
    type: 'prospect'
  }, {
    id: '5',
    from: {
      name: 'Lisa Thompson',
      email: 'lisa@nextgen.systems',
      company: 'NextGen Systems'
    },
    subject: 'Contract Renewal Discussion',
    preview: 'Our current contract expires next month. We\'d like to discuss renewal options and potential upgrades to our plan.',
    timestamp: '3 hours ago',
    isRead: false,
    isStarred: false,
    hasAttachment: true,
    priority: 'high',
    labels: ['Renewal', 'Existing Customer'],
    type: 'customer'
  }, {
    id: '6',
    from: {
      name: 'James Wilson',
      email: 'jwilson@futurescale.com',
      company: 'FutureScale'
    },
    subject: 'Initial Interest in Your Platform',
    preview: 'We came across your platform through a referral and are interested in learning more about your sales automation features...',
    timestamp: '5 hours ago',
    isRead: true,
    isStarred: false,
    hasAttachment: false,
    priority: 'low',
    labels: ['New Lead', 'Referral'],
    type: 'lead'
  }];
  const filteredEmails = emails.filter(email => {
    if (selectedFilter === 'unread') return !email.isRead;
    if (selectedFilter === 'starred') return email.isStarred;
    if (selectedFilter === 'leads') return email.type === 'lead';
    if (selectedFilter === 'customers') return email.type === 'customer';
    if (selectedFilter === 'prospects') return email.type === 'prospect';
    return true;
  });
  const selectedEmailData = emails.find(email => email.id === selectedEmail);
  const handleEmailSelect = (id: string) => {
    setSelectedEmail(id);
  };
  const handleStar = (id: string) => {
    // Toggle star logic would go here
    console.log('Toggle star for email:', id);
  };
  const handleRead = (id: string) => {
    // Toggle read status logic would go here
    console.log('Toggle read status for email:', id);
  };
  return <div className="h-full flex bg-gradient-to-br from-background via-background to-muted/20" data-magicpath-id="117" data-magicpath-path="InboxPage.tsx">
      {/* Sidebar */}
      <InboxSidebar stats={stats} selectedFilter={selectedFilter} onFilterChange={setSelectedFilter} data-magicpath-id="118" data-magicpath-path="InboxPage.tsx" />

      {/* Email List */}
      <div className="w-96 bg-card/50 backdrop-blur-sm border-r border-border flex flex-col" data-magicpath-id="119" data-magicpath-path="InboxPage.tsx">
        {/* List Header */}
        <div className="p-4 border-b border-border" data-magicpath-id="120" data-magicpath-path="InboxPage.tsx">
          <div className="flex items-center justify-between mb-4" data-magicpath-id="121" data-magicpath-path="InboxPage.tsx">
            <h2 className="text-lg font-semibold text-foreground" data-magicpath-id="122" data-magicpath-path="InboxPage.tsx">
              {selectedFilter === 'all' ? 'All Messages' : selectedFilter === 'unread' ? 'Unread' : selectedFilter === 'starred' ? 'Starred' : selectedFilter === 'leads' ? 'Leads' : selectedFilter === 'customers' ? 'Customers' : selectedFilter === 'prospects' ? 'Prospects' : 'Messages'}
            </h2>
            <div className="flex items-center space-x-2" data-magicpath-id="123" data-magicpath-path="InboxPage.tsx">
              <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="124" data-magicpath-path="InboxPage.tsx">
                <RefreshCw size={16} data-magicpath-id="125" data-magicpath-path="InboxPage.tsx" />
              </button>
              <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="126" data-magicpath-path="InboxPage.tsx">
                <Filter size={16} data-magicpath-id="127" data-magicpath-path="InboxPage.tsx" />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-3" data-magicpath-id="128" data-magicpath-path="InboxPage.tsx">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" data-magicpath-id="129" data-magicpath-path="InboxPage.tsx" />
            <input type="text" placeholder="Search emails..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" data-magicpath-id="130" data-magicpath-path="InboxPage.tsx" />
          </div>

          {/* Sort Options */}
          <div className="flex items-center space-x-2" data-magicpath-id="131" data-magicpath-path="InboxPage.tsx">
            <select value={sortBy} onChange={e => setSortBy(e.target.value as 'date' | 'sender' | 'subject')} className="text-xs bg-background border border-border rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary/20" data-magicpath-id="132" data-magicpath-path="InboxPage.tsx">
              <option value="date" data-magicpath-id="133" data-magicpath-path="InboxPage.tsx">Sort by Date</option>
              <option value="sender" data-magicpath-id="134" data-magicpath-path="InboxPage.tsx">Sort by Sender</option>
              <option value="subject" data-magicpath-id="135" data-magicpath-path="InboxPage.tsx">Sort by Subject</option>
            </select>
            <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')} className="p-1 text-muted-foreground hover:text-foreground transition-colors" data-magicpath-id="136" data-magicpath-path="InboxPage.tsx">
              {sortOrder === 'asc' ? <SortAsc size={14} data-magicpath-id="137" data-magicpath-path="InboxPage.tsx" /> : <SortDesc size={14} data-magicpath-id="138" data-magicpath-path="InboxPage.tsx" />}
            </button>
          </div>
        </div>

        {/* Email List */}
        <div className="flex-1 overflow-y-auto" data-magicpath-id="139" data-magicpath-path="InboxPage.tsx">
          <AnimatePresence data-magicpath-id="140" data-magicpath-path="InboxPage.tsx">
            {filteredEmails.map(email => <EmailListItem key={email.id} email={email} isSelected={selectedEmail === email.id} onSelect={handleEmailSelect} onStar={handleStar} onRead={handleRead} data-magicpath-id="141" data-magicpath-path="InboxPage.tsx" />)}
          </AnimatePresence>
        </div>
      </div>

      {/* Email Preview */}
      <EmailPreview email={selectedEmailData || null} onClose={() => setSelectedEmail(null)} data-magicpath-id="142" data-magicpath-path="InboxPage.tsx" />
    </div>;
};