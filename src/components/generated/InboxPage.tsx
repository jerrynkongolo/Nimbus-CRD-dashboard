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
        return <Users size={14} className="text-blue-600" />;
      case 'customer':
        return <Building2 size={14} className="text-emerald-600" />;
      case 'prospect':
        return <User size={14} className="text-purple-600" />;
      case 'internal':
        return <MessageSquare size={14} className="text-gray-600" />;
      default:
        return <Mail size={14} className="text-muted-foreground" />;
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
      `}>
      <div className="flex items-start space-x-3">
        {/* Avatar */}
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center flex-shrink-0">
          {email.from.avatar ? <img src={email.from.avatar} alt={email.from.name} className="w-full h-full rounded-full object-cover" /> : <span className="text-primary-foreground text-sm font-semibold">
              {email.from.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </span>}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center space-x-2">
              <h4 className={`text-sm truncate ${!email.isRead ? 'font-semibold text-foreground' : 'font-medium text-foreground'}`}>
                {email.from.name}
              </h4>
              {getTypeIcon()}
              {email.from.company && <span className="text-xs text-muted-foreground">• {email.from.company}</span>}
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-xs text-muted-foreground">{email.timestamp}</span>
              {email.hasAttachment && <Paperclip size={12} className="text-muted-foreground" />}
            </div>
          </div>

          <div className="flex items-center justify-between mb-2">
            <h5 className={`text-sm truncate ${!email.isRead ? 'font-medium text-foreground' : 'text-foreground'}`}>
              {email.subject}
            </h5>
            <div className="flex items-center space-x-1">
              <button onClick={e => {
              e.stopPropagation();
              onStar(email.id);
            }} className="p-1 hover:bg-accent rounded transition-colors">
                {email.isStarred ? <Star size={14} className="text-amber-500 fill-current" /> : <StarOff size={14} className="text-muted-foreground" />}
              </button>
              <button onClick={e => {
              e.stopPropagation();
              onRead(email.id);
            }} className="p-1 hover:bg-accent rounded transition-colors">
                {email.isRead ? <MailOpen size={14} className="text-muted-foreground" /> : <Mail size={14} className="text-primary" />}
              </button>
            </div>
          </div>

          <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
            {email.preview}
          </p>

          {/* Labels */}
          {email.labels.length > 0 && <div className="flex items-center space-x-1">
              {email.labels.slice(0, 3).map((label, index) => <span key={index} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full">
                  {label}
                </span>)}
              {email.labels.length > 3 && <span className="text-xs text-muted-foreground">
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
    icon: <Inbox size={16} />
  }, {
    id: 'unread',
    label: 'Unread',
    count: stats.unread,
    icon: <Mail size={16} />
  }, {
    id: 'starred',
    label: 'Starred',
    count: stats.starred,
    icon: <Star size={16} />
  }, {
    id: 'leads',
    label: 'Leads',
    count: 45,
    icon: <Users size={16} />
  }, {
    id: 'customers',
    label: 'Customers',
    count: 23,
    icon: <Building2 size={16} />
  }, {
    id: 'prospects',
    label: 'Prospects',
    count: 67,
    icon: <User size={16} />
  }, {
    id: 'archived',
    label: 'Archived',
    count: stats.archived,
    icon: <Archive size={16} />
  }];
  return <div className="w-64 bg-card/30 backdrop-blur-sm border-r border-border p-4 space-y-2">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground mb-2">Inbox</h2>
        <button className="w-full flex items-center justify-center space-x-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors">
          <Plus size={16} />
          <span className="text-sm font-medium">Compose</span>
        </button>
      </div>

      <nav className="space-y-1">
        {filters.map(filter => <motion.button key={filter.id} whileHover={{
        x: 2
      }} onClick={() => onFilterChange(filter.id)} className={`
              w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-all duration-200
              ${selectedFilter === filter.id ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground hover:bg-accent/50'}
            `}>
            <div className="flex items-center space-x-3">
              {filter.icon}
              <span className="font-medium">{filter.label}</span>
            </div>
            {filter.count > 0 && <span className={`
                px-2 py-0.5 rounded-full text-xs font-medium
                ${selectedFilter === filter.id ? 'bg-primary-foreground/20 text-primary-foreground' : 'bg-muted text-muted-foreground'}
              `}>
                {filter.count}
              </span>}
          </motion.button>)}
      </nav>

      {/* Quick Actions */}
      <div className="pt-6 border-t border-border">
        <h3 className="text-sm font-medium text-foreground mb-3">Quick Actions</h3>
        <div className="space-y-2">
          {[{
          label: 'Schedule Follow-up',
          icon: <Calendar size={14} />
        }, {
          label: 'Create Task',
          icon: <CheckCircle size={14} />
        }, {
          label: 'Add to Sequence',
          icon: <Zap size={14} />
        }].map((action, index) => <button key={index} className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent/30 rounded-lg transition-colors">
              {action.icon}
              <span>{action.label}</span>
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
    return <div className="flex-1 flex items-center justify-center bg-muted/20">
        <div className="text-center">
          <Mail size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No email selected</h3>
          <p className="text-muted-foreground">Choose an email from the list to view its contents</p>
        </div>
      </div>;
  }
  return <div className="flex-1 flex flex-col bg-background">
      {/* Email Header */}
      <div className="border-b border-border p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center">
              {email.from.avatar ? <img src={email.from.avatar} alt={email.from.name} className="w-full h-full rounded-full object-cover" /> : <span className="text-primary-foreground font-semibold">
                  {email.from.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </span>}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">{email.subject}</h2>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-sm font-medium text-foreground">{email.from.name}</span>
                <span className="text-sm text-muted-foreground">&lt;{email.from.email}&gt;</span>
                {email.from.company && <>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{email.from.company}</span>
                  </>}
              </div>
              <div className="flex items-center space-x-4 mt-2">
                <span className="text-sm text-muted-foreground">{email.timestamp}</span>
                {email.hasAttachment && <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                    <Paperclip size={14} />
                    <span>Has attachment</span>
                  </div>}
                <div className={`px-2 py-1 rounded-full text-xs font-medium ${email.priority === 'high' ? 'bg-red-100 text-red-700' : email.priority === 'medium' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                  {email.priority} priority
                </div>
              </div>
            </div>
          </div>
          
          {/* Actions */}
          <div className="flex items-center space-x-2">
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
              <Reply size={16} />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
              <Forward size={16} />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
              <Archive size={16} />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
              <Trash2 size={16} />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
              <MoreHorizontal size={16} />
            </button>
          </div>
        </div>

        {/* Labels */}
        {email.labels.length > 0 && <div className="flex items-center space-x-2">
            {email.labels.map((label, index) => <span key={index} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                {label}
              </span>)}
          </div>}
      </div>

      {/* Email Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="prose prose-sm max-w-none">
          <p className="text-foreground leading-relaxed">
            Hi Sam,
          </p>
          <p className="text-foreground leading-relaxed">
            I hope this email finds you well. I wanted to follow up on our conversation last week regarding the enterprise solution for our growing team.
          </p>
          <p className="text-foreground leading-relaxed">
            After discussing with our technical team, we're very interested in moving forward with the implementation. We have a few specific questions about:
          </p>
          <ul className="text-foreground">
            <li>Integration capabilities with our existing CRM system</li>
            <li>Data migration timeline and process</li>
            <li>Training requirements for our sales team</li>
            <li>Pricing for 50+ users with advanced features</li>
          </ul>
          <p className="text-foreground leading-relaxed">
            Would it be possible to schedule a technical deep-dive session next week? Our CTO would like to join the conversation to address any technical concerns.
          </p>
          <p className="text-foreground leading-relaxed">
            Looking forward to hearing from you soon.
          </p>
          <p className="text-foreground leading-relaxed">
            Best regards,<br />
            {email.from.name}<br />
            {email.from.company}
          </p>
        </div>
      </div>

      {/* Quick Reply */}
      <div className="border-t border-border p-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center">
            <span className="text-primary-foreground text-xs font-semibold">SW</span>
          </div>
          <div className="flex-1">
            <input type="text" placeholder="Type a quick reply..." className="w-full px-4 py-2 bg-muted/50 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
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
  return <div className="h-full flex bg-gradient-to-br from-background via-background to-muted/20">
      {/* Sidebar */}
      <InboxSidebar stats={stats} selectedFilter={selectedFilter} onFilterChange={setSelectedFilter} />

      {/* Email List */}
      <div className="w-96 bg-card/50 backdrop-blur-sm border-r border-border flex flex-col">
        {/* List Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-foreground">
              {selectedFilter === 'all' ? 'All Messages' : selectedFilter === 'unread' ? 'Unread' : selectedFilter === 'starred' ? 'Starred' : selectedFilter === 'leads' ? 'Leads' : selectedFilter === 'customers' ? 'Customers' : selectedFilter === 'prospects' ? 'Prospects' : 'Messages'}
            </h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
                <RefreshCw size={16} />
              </button>
              <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
                <Filter size={16} />
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-3">
            <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input type="text" placeholder="Search emails..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
          </div>

          {/* Sort Options */}
          <div className="flex items-center space-x-2">
            <select value={sortBy} onChange={e => setSortBy(e.target.value as 'date' | 'sender' | 'subject')} className="text-xs bg-background border border-border rounded px-2 py-1 focus:outline-none focus:ring-1 focus:ring-primary/20">
              <option value="date">Sort by Date</option>
              <option value="sender">Sort by Sender</option>
              <option value="subject">Sort by Subject</option>
            </select>
            <button onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')} className="p-1 text-muted-foreground hover:text-foreground transition-colors">
              {sortOrder === 'asc' ? <SortAsc size={14} /> : <SortDesc size={14} />}
            </button>
          </div>
        </div>

        {/* Email List */}
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence>
            {filteredEmails.map(email => <EmailListItem key={email.id} email={email} isSelected={selectedEmail === email.id} onSelect={handleEmailSelect} onStar={handleStar} onRead={handleRead} />)}
          </AnimatePresence>
        </div>
      </div>

      {/* Email Preview */}
      <EmailPreview email={selectedEmailData || null} onClose={() => setSelectedEmail(null)} />
    </div>;
};