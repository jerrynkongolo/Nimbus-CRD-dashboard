import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Building2, Handshake, ChevronRight, ChevronLeft, User, Mail, Phone, MapPin, DollarSign, Calendar, Tag, FileText, Link, Check, AlertCircle, Plus, Search } from 'lucide-react';
interface QuickAddModalProps {
  isOpen: boolean;
  onClose: () => void;
}
type EntityType = 'lead' | 'account' | 'deal';
type Step = 'select' | 'form' | 'link' | 'confirm';
interface FormData {
  // Lead fields
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  company?: string;
  title?: string;
  source?: string;

  // Account fields
  accountName?: string;
  website?: string;
  industry?: string;
  employees?: string;
  revenue?: string;
  address?: string;

  // Deal fields
  dealName?: string;
  value?: string;
  stage?: string;
  closeDate?: string;
  probability?: string;
  description?: string;

  // Linking
  linkedAccount?: string;
  linkedContact?: string;
}
const EntityCard: React.FC<{
  type: EntityType;
  title: string;
  description: string;
  icon: React.ReactNode;
  selected: boolean;
  onClick: () => void;
}> = ({
  type,
  title,
  description,
  icon,
  selected,
  onClick
}) => {
  return <motion.div whileHover={{
    scale: 1.02,
    y: -2
  }} whileTap={{
    scale: 0.98
  }} onClick={onClick} className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${selected ? 'border-primary bg-primary/5 shadow-lg' : 'border-border bg-card/50 hover:border-primary/50 hover:bg-card/70'}`}>
      <div className="flex flex-col items-center text-center space-y-4">
        <div className={`p-4 rounded-full ${selected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
          {icon}
        </div>
        <div>
          <h3 className="font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        {selected && <motion.div initial={{
        scale: 0
      }} animate={{
        scale: 1
      }} className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
            <Check size={14} className="text-primary-foreground" />
          </motion.div>}
      </div>
    </motion.div>;
};
const FormField: React.FC<{
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  options?: string[];
  icon?: React.ReactNode;
}> = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  required,
  options,
  icon
}) => {
  if (options) {
    return <div className="space-y-2">
        <label className="text-sm font-medium text-foreground flex items-center">
          {icon && <span className="mr-2">{icon}</span>}
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <select value={value} onChange={e => onChange(e.target.value)} className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200">
          <option value="">Select {label.toLowerCase()}</option>
          {options.map(option => <option key={option} value={option}>{option}</option>)}
        </select>
      </div>;
  }
  return <div className="space-y-2">
      <label className="text-sm font-medium text-foreground flex items-center">
        {icon && <span className="mr-2">{icon}</span>}
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        {icon && <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground">
            {icon}
          </div>}
        <input type={type} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} className={`w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 ${icon ? 'pl-10' : ''}`} />
      </div>
    </div>;
};
const LinkingStep: React.FC<{
  entityType: EntityType;
  formData: FormData;
  onUpdate: (data: Partial<FormData>) => void;
}> = ({
  entityType,
  formData,
  onUpdate
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const mockAccounts = [{
    id: '1',
    name: 'Acme Corporation',
    industry: 'Technology'
  }, {
    id: '2',
    name: 'Global Systems Inc',
    industry: 'Manufacturing'
  }, {
    id: '3',
    name: 'TechStart Solutions',
    industry: 'Software'
  }];
  const mockContacts = [{
    id: '1',
    name: 'John Smith',
    email: 'john@acme.com',
    company: 'Acme Corporation'
  }, {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah@global.com',
    company: 'Global Systems Inc'
  }, {
    id: '3',
    name: 'Mike Chen',
    email: 'mike@techstart.com',
    company: 'TechStart Solutions'
  }];
  const getTitle = () => {
    switch (entityType) {
      case 'lead':
        return 'Link to Account (Optional)';
      case 'deal':
        return 'Link to Account & Contact';
      default:
        return 'Link Related Records';
    }
  };
  const getDescription = () => {
    switch (entityType) {
      case 'lead':
        return 'Associate this lead with an existing account';
      case 'deal':
        return 'Every deal needs an account and primary contact';
      default:
        return 'Connect with existing records';
    }
  };
  return <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">{getTitle()}</h3>
        <p className="text-sm text-muted-foreground">{getDescription()}</p>
      </div>

      {(entityType === 'deal' || entityType === 'lead') && <div className="space-y-4">
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Select Account {entityType === 'deal' && <span className="text-red-500">*</span>}
            </label>
            <div className="relative mb-3">
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
              <input type="text" placeholder="Search accounts..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" />
            </div>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {mockAccounts.filter(account => account.name.toLowerCase().includes(searchTerm.toLowerCase())).map(account => <motion.div key={account.id} whileHover={{
            x: 2
          }} onClick={() => onUpdate({
            linkedAccount: account.name
          })} className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${formData.linkedAccount === account.name ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-accent/30'}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-foreground">{account.name}</div>
                      <div className="text-xs text-muted-foreground">{account.industry}</div>
                    </div>
                    {formData.linkedAccount === account.name && <Check size={16} className="text-primary" />}
                  </div>
                </motion.div>)}
            </div>
          </div>

          {entityType === 'deal' && <div>
              <label className="text-sm font-medium text-foreground mb-2 block">
                Primary Contact <span className="text-red-500">*</span>
              </label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {mockContacts.map(contact => <motion.div key={contact.id} whileHover={{
            x: 2
          }} onClick={() => onUpdate({
            linkedContact: contact.name
          })} className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${formData.linkedContact === contact.name ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-accent/30'}`}>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-foreground">{contact.name}</div>
                        <div className="text-xs text-muted-foreground">{contact.email}</div>
                        <div className="text-xs text-muted-foreground">{contact.company}</div>
                      </div>
                      {formData.linkedContact === contact.name && <Check size={16} className="text-primary" />}
                    </div>
                  </motion.div>)}
              </div>
            </div>}
        </div>}

      <div className="flex items-center justify-center">
        <button onClick={() => onUpdate({
        linkedAccount: '',
        linkedContact: ''
      })} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
          Skip linking for now
        </button>
      </div>
    </div>;
};
export const QuickAddModal: React.FC<QuickAddModalProps> = ({
  isOpen,
  onClose
}) => {
  const [currentStep, setCurrentStep] = useState<Step>('select');
  const [selectedEntity, setSelectedEntity] = useState<EntityType>('lead');
  const [formData, setFormData] = useState<FormData>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const resetModal = () => {
    setCurrentStep('select');
    setSelectedEntity('lead');
    setFormData({});
    setIsSubmitting(false);
  };
  const handleClose = () => {
    resetModal();
    onClose();
  };
  const updateFormData = (data: Partial<FormData>) => {
    setFormData(prev => ({
      ...prev,
      ...data
    }));
  };
  const handleNext = () => {
    switch (currentStep) {
      case 'select':
        setCurrentStep('form');
        break;
      case 'form':
        if (selectedEntity === 'account') {
          setCurrentStep('confirm');
        } else {
          setCurrentStep('link');
        }
        break;
      case 'link':
        setCurrentStep('confirm');
        break;
    }
  };
  const handleBack = () => {
    switch (currentStep) {
      case 'form':
        setCurrentStep('select');
        break;
      case 'link':
        setCurrentStep('form');
        break;
      case 'confirm':
        if (selectedEntity === 'account') {
          setCurrentStep('form');
        } else {
          setCurrentStep('link');
        }
        break;
    }
  };
  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    handleClose();
  };
  const canProceed = () => {
    switch (currentStep) {
      case 'select':
        return true;
      case 'form':
        if (selectedEntity === 'lead') {
          return formData.firstName && formData.lastName && formData.email;
        } else if (selectedEntity === 'account') {
          return formData.accountName;
        } else if (selectedEntity === 'deal') {
          return formData.dealName && formData.value;
        }
        return false;
      case 'link':
        if (selectedEntity === 'deal') {
          return formData.linkedAccount && formData.linkedContact;
        }
        return true;
      default:
        return true;
    }
  };
  const renderStepContent = () => {
    switch (currentStep) {
      case 'select':
        return <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">Quick Add</h2>
              <p className="text-muted-foreground">What would you like to create?</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <EntityCard type="lead" title="Lead" description="New potential customer" icon={<Users size={24} />} selected={selectedEntity === 'lead'} onClick={() => setSelectedEntity('lead')} />
              <EntityCard type="account" title="Account" description="Company or organization" icon={<Building2 size={24} />} selected={selectedEntity === 'account'} onClick={() => setSelectedEntity('account')} />
              <EntityCard type="deal" title="Deal" description="Sales opportunity" icon={<Handshake size={24} />} selected={selectedEntity === 'deal'} onClick={() => setSelectedEntity('deal')} />
            </div>
          </div>;
      case 'form':
        return <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Create New {selectedEntity.charAt(0).toUpperCase() + selectedEntity.slice(1)}
              </h3>
              <p className="text-sm text-muted-foreground">Fill in the required information</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {selectedEntity === 'lead' && <>
                  <FormField label="First Name" placeholder="John" value={formData.firstName || ''} onChange={value => updateFormData({
                firstName: value
              })} required icon={<User size={16} />} />
                  <FormField label="Last Name" placeholder="Smith" value={formData.lastName || ''} onChange={value => updateFormData({
                lastName: value
              })} required icon={<User size={16} />} />
                  <FormField label="Email" type="email" placeholder="john@company.com" value={formData.email || ''} onChange={value => updateFormData({
                email: value
              })} required icon={<Mail size={16} />} />
                  <FormField label="Phone" type="tel" placeholder="+1 (555) 123-4567" value={formData.phone || ''} onChange={value => updateFormData({
                phone: value
              })} icon={<Phone size={16} />} />
                  <FormField label="Company" placeholder="Acme Corporation" value={formData.company || ''} onChange={value => updateFormData({
                company: value
              })} icon={<Building2 size={16} />} />
                  <FormField label="Job Title" placeholder="VP of Sales" value={formData.title || ''} onChange={value => updateFormData({
                title: value
              })} icon={<Tag size={16} />} />
                </>}

              {selectedEntity === 'account' && <>
                  <FormField label="Account Name" placeholder="Acme Corporation" value={formData.accountName || ''} onChange={value => updateFormData({
                accountName: value
              })} required icon={<Building2 size={16} />} />
                  <FormField label="Website" placeholder="https://acme.com" value={formData.website || ''} onChange={value => updateFormData({
                website: value
              })} icon={<Link size={16} />} />
                  <FormField label="Industry" value={formData.industry || ''} onChange={value => updateFormData({
                industry: value
              })} options={['Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail', 'Other']} icon={<Tag size={16} />} />
                  <FormField label="Employees" value={formData.employees || ''} onChange={value => updateFormData({
                employees: value
              })} options={['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']} icon={<Users size={16} />} />
                  <div className="md:col-span-2">
                    <FormField label="Address" placeholder="123 Main St, City, State 12345" value={formData.address || ''} onChange={value => updateFormData({
                  address: value
                })} icon={<MapPin size={16} />} />
                  </div>
                </>}

              {selectedEntity === 'deal' && <>
                  <FormField label="Deal Name" placeholder="Q4 Enterprise Deal" value={formData.dealName || ''} onChange={value => updateFormData({
                dealName: value
              })} required icon={<Handshake size={16} />} />
                  <FormField label="Deal Value" placeholder="50000" value={formData.value || ''} onChange={value => updateFormData({
                value: value
              })} required icon={<DollarSign size={16} />} />
                  <FormField label="Stage" value={formData.stage || ''} onChange={value => updateFormData({
                stage: value
              })} options={['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost']} icon={<Tag size={16} />} />
                  <FormField label="Close Date" type="date" value={formData.closeDate || ''} onChange={value => updateFormData({
                closeDate: value
              })} icon={<Calendar size={16} />} />
                  <div className="md:col-span-2">
                    <FormField label="Description" placeholder="Brief description of the opportunity..." value={formData.description || ''} onChange={value => updateFormData({
                  description: value
                })} icon={<FileText size={16} />} />
                  </div>
                </>}
            </div>
          </div>;
      case 'link':
        return <LinkingStep entityType={selectedEntity} formData={formData} onUpdate={updateFormData} />;
      case 'confirm':
        return <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={24} className="text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">Review & Confirm</h3>
              <p className="text-sm text-muted-foreground">Please review the information before creating</p>
            </div>

            <div className="bg-muted/30 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Type:</span>
                <span className="text-sm text-foreground capitalize">{selectedEntity}</span>
              </div>
              
              {selectedEntity === 'lead' && <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Name:</span>
                    <span className="text-sm text-foreground">{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Email:</span>
                    <span className="text-sm text-foreground">{formData.email}</span>
                  </div>
                  {formData.company && <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Company:</span>
                      <span className="text-sm text-foreground">{formData.company}</span>
                    </div>}
                </>}

              {selectedEntity === 'account' && <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Name:</span>
                    <span className="text-sm text-foreground">{formData.accountName}</span>
                  </div>
                  {formData.industry && <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Industry:</span>
                      <span className="text-sm text-foreground">{formData.industry}</span>
                    </div>}
                </>}

              {selectedEntity === 'deal' && <>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Name:</span>
                    <span className="text-sm text-foreground">{formData.dealName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-muted-foreground">Value:</span>
                    <span className="text-sm text-foreground">${formData.value}</span>
                  </div>
                  {formData.linkedAccount && <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Account:</span>
                      <span className="text-sm text-foreground">{formData.linkedAccount}</span>
                    </div>}
                  {formData.linkedContact && <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-muted-foreground">Contact:</span>
                      <span className="text-sm text-foreground">{formData.linkedContact}</span>
                    </div>}
                </>}
            </div>
          </div>;
      default:
        return null;
    }
  };
  const getStepTitle = () => {
    switch (currentStep) {
      case 'select':
        return 'Step 1 of 3';
      case 'form':
        return 'Step 2 of 3';
      case 'link':
        return 'Step 3 of 3';
      case 'confirm':
        return 'Final Step';
      default:
        return '';
    }
  };
  return <AnimatePresence>
      {isOpen && <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} exit={{
      opacity: 0
    }} className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={handleClose}>
          <motion.div initial={{
        scale: 0.95,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} exit={{
        scale: 0.95,
        opacity: 0
      }} onClick={e => e.stopPropagation()} className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div>
                <h2 className="text-xl font-semibold text-foreground">Quick Add</h2>
                <p className="text-sm text-muted-foreground">{getStepTitle()}</p>
              </div>
              <button onClick={handleClose} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="px-6 py-3 bg-muted/20">
              <div className="flex items-center space-x-2">
                {['select', 'form', currentStep === 'link' ? 'link' : 'confirm'].map((step, index) => <React.Fragment key={step}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${currentStep === step || step === 'confirm' && currentStep === 'link' && selectedEntity === 'account' ? 'bg-primary text-primary-foreground' : index < ['select', 'form', 'link', 'confirm'].indexOf(currentStep) ? 'bg-emerald-500 text-white' : 'bg-muted text-muted-foreground'}`}>
                      {index < ['select', 'form', 'link', 'confirm'].indexOf(currentStep) ? <Check size={14} /> : index + 1}
                    </div>
                    {index < 2 && <div className={`flex-1 h-1 rounded-full ${index < ['select', 'form', 'link', 'confirm'].indexOf(currentStep) - 1 ? 'bg-emerald-500' : 'bg-muted'}`} />}
                  </React.Fragment>)}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <AnimatePresence mode="wait">
                <motion.div key={currentStep} initial={{
              opacity: 0,
              x: 20
            }} animate={{
              opacity: 1,
              x: 0
            }} exit={{
              opacity: 0,
              x: -20
            }} transition={{
              duration: 0.2
            }}>
                  {renderStepContent()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-border bg-muted/10">
              <button onClick={handleBack} disabled={currentStep === 'select'} className="flex items-center space-x-2 px-4 py-2 text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                <ChevronLeft size={16} />
                <span>Back</span>
              </button>

              <div className="flex items-center space-x-3">
                {currentStep === 'confirm' ? <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} onClick={handleSubmit} disabled={isSubmitting} className="flex items-center space-x-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    {isSubmitting ? <>
                        <motion.div animate={{
                  rotate: 360
                }} transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "linear"
                }} className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" />
                        <span>Creating...</span>
                      </> : <>
                        <Plus size={16} />
                        <span>Create {selectedEntity.charAt(0).toUpperCase() + selectedEntity.slice(1)}</span>
                      </>}
                  </motion.button> : <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} onClick={handleNext} disabled={!canProceed()} className="flex items-center space-x-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors">
                    <span>Continue</span>
                    <ChevronRight size={16} />
                  </motion.button>}
              </div>
            </div>
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
};