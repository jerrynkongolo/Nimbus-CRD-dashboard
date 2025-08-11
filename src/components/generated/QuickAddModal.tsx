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
  }} onClick={onClick} className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${selected ? 'border-primary bg-primary/5 shadow-lg' : 'border-border bg-card/50 hover:border-primary/50 hover:bg-card/70'}`} data-magicpath-id="0" data-magicpath-path="QuickAddModal.tsx">
      <div className="flex flex-col items-center text-center space-y-4" data-magicpath-id="1" data-magicpath-path="QuickAddModal.tsx">
        <div className={`p-4 rounded-full ${selected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`} data-magicpath-id="2" data-magicpath-path="QuickAddModal.tsx">
          {icon}
        </div>
        <div data-magicpath-id="3" data-magicpath-path="QuickAddModal.tsx">
          <h3 className="font-semibold text-foreground mb-1" data-magicpath-id="4" data-magicpath-path="QuickAddModal.tsx">{title}</h3>
          <p className="text-sm text-muted-foreground" data-magicpath-id="5" data-magicpath-path="QuickAddModal.tsx">{description}</p>
        </div>
        {selected && <motion.div initial={{
        scale: 0
      }} animate={{
        scale: 1
      }} className="w-6 h-6 bg-primary rounded-full flex items-center justify-center" data-magicpath-id="6" data-magicpath-path="QuickAddModal.tsx">
            <Check size={14} className="text-primary-foreground" data-magicpath-id="7" data-magicpath-path="QuickAddModal.tsx" />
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
    return <div className="space-y-2" data-magicpath-id="8" data-magicpath-path="QuickAddModal.tsx">
        <label className="text-sm font-medium text-foreground flex items-center" data-magicpath-id="9" data-magicpath-path="QuickAddModal.tsx">
          {icon && <span className="mr-2" data-magicpath-id="10" data-magicpath-path="QuickAddModal.tsx">{icon}</span>}
          {label}
          {required && <span className="text-red-500 ml-1" data-magicpath-id="11" data-magicpath-path="QuickAddModal.tsx">*</span>}
        </label>
        <select value={value} onChange={e => onChange(e.target.value)} className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200" data-magicpath-id="12" data-magicpath-path="QuickAddModal.tsx">
          <option value="" data-magicpath-id="13" data-magicpath-path="QuickAddModal.tsx">Select {label.toLowerCase()}</option>
          {options.map(option => <option key={option} value={option} data-magicpath-id="14" data-magicpath-path="QuickAddModal.tsx">{option}</option>)}
        </select>
      </div>;
  }
  return <div className="space-y-2" data-magicpath-id="15" data-magicpath-path="QuickAddModal.tsx">
      <label className="text-sm font-medium text-foreground flex items-center" data-magicpath-id="16" data-magicpath-path="QuickAddModal.tsx">
        {icon && <span className="mr-2" data-magicpath-id="17" data-magicpath-path="QuickAddModal.tsx">{icon}</span>}
        {label}
        {required && <span className="text-red-500 ml-1" data-magicpath-id="18" data-magicpath-path="QuickAddModal.tsx">*</span>}
      </label>
      <div className="relative" data-magicpath-id="19" data-magicpath-path="QuickAddModal.tsx">
        {icon && <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" data-magicpath-id="20" data-magicpath-path="QuickAddModal.tsx">
            {icon}
          </div>}
        <input type={type} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} className={`w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all duration-200 ${icon ? 'pl-10' : ''}`} data-magicpath-id="21" data-magicpath-path="QuickAddModal.tsx" />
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
  return <div className="space-y-6" data-magicpath-id="22" data-magicpath-path="QuickAddModal.tsx">
      <div className="text-center" data-magicpath-id="23" data-magicpath-path="QuickAddModal.tsx">
        <h3 className="text-lg font-semibold text-foreground mb-2" data-magicpath-id="24" data-magicpath-path="QuickAddModal.tsx">{getTitle()}</h3>
        <p className="text-sm text-muted-foreground" data-magicpath-id="25" data-magicpath-path="QuickAddModal.tsx">{getDescription()}</p>
      </div>

      {(entityType === 'deal' || entityType === 'lead') && <div className="space-y-4" data-magicpath-id="26" data-magicpath-path="QuickAddModal.tsx">
          <div data-magicpath-id="27" data-magicpath-path="QuickAddModal.tsx">
            <label className="text-sm font-medium text-foreground mb-2 block" data-magicpath-id="28" data-magicpath-path="QuickAddModal.tsx">
              Select Account {entityType === 'deal' && <span className="text-red-500" data-magicpath-id="29" data-magicpath-path="QuickAddModal.tsx">*</span>}
            </label>
            <div className="relative mb-3" data-magicpath-id="30" data-magicpath-path="QuickAddModal.tsx">
              <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" data-magicpath-id="31" data-magicpath-path="QuickAddModal.tsx" />
              <input type="text" placeholder="Search accounts..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary" data-magicpath-id="32" data-magicpath-path="QuickAddModal.tsx" />
            </div>
            <div className="space-y-2 max-h-40 overflow-y-auto" data-magicpath-id="33" data-magicpath-path="QuickAddModal.tsx">
              {mockAccounts.filter(account => account.name.toLowerCase().includes(searchTerm.toLowerCase())).map(account => <motion.div key={account.id} whileHover={{
            x: 2
          }} onClick={() => onUpdate({
            linkedAccount: account.name
          })} className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${formData.linkedAccount === account.name ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-accent/30'}`} data-magicpath-id="34" data-magicpath-path="QuickAddModal.tsx">
                  <div className="flex items-center justify-between" data-magicpath-id="35" data-magicpath-path="QuickAddModal.tsx">
                    <div data-magicpath-id="36" data-magicpath-path="QuickAddModal.tsx">
                      <div className="font-medium text-foreground" data-magicpath-id="37" data-magicpath-path="QuickAddModal.tsx">{account.name}</div>
                      <div className="text-xs text-muted-foreground" data-magicpath-id="38" data-magicpath-path="QuickAddModal.tsx">{account.industry}</div>
                    </div>
                    {formData.linkedAccount === account.name && <Check size={16} className="text-primary" data-magicpath-id="39" data-magicpath-path="QuickAddModal.tsx" />}
                  </div>
                </motion.div>)}
            </div>
          </div>

          {entityType === 'deal' && <div data-magicpath-id="40" data-magicpath-path="QuickAddModal.tsx">
              <label className="text-sm font-medium text-foreground mb-2 block" data-magicpath-id="41" data-magicpath-path="QuickAddModal.tsx">
                Primary Contact <span className="text-red-500" data-magicpath-id="42" data-magicpath-path="QuickAddModal.tsx">*</span>
              </label>
              <div className="space-y-2 max-h-40 overflow-y-auto" data-magicpath-id="43" data-magicpath-path="QuickAddModal.tsx">
                {mockContacts.map(contact => <motion.div key={contact.id} whileHover={{
            x: 2
          }} onClick={() => onUpdate({
            linkedContact: contact.name
          })} className={`p-3 rounded-lg border cursor-pointer transition-all duration-200 ${formData.linkedContact === contact.name ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-accent/30'}`} data-magicpath-id="44" data-magicpath-path="QuickAddModal.tsx">
                    <div className="flex items-center justify-between" data-magicpath-id="45" data-magicpath-path="QuickAddModal.tsx">
                      <div data-magicpath-id="46" data-magicpath-path="QuickAddModal.tsx">
                        <div className="font-medium text-foreground" data-magicpath-id="47" data-magicpath-path="QuickAddModal.tsx">{contact.name}</div>
                        <div className="text-xs text-muted-foreground" data-magicpath-id="48" data-magicpath-path="QuickAddModal.tsx">{contact.email}</div>
                        <div className="text-xs text-muted-foreground" data-magicpath-id="49" data-magicpath-path="QuickAddModal.tsx">{contact.company}</div>
                      </div>
                      {formData.linkedContact === contact.name && <Check size={16} className="text-primary" data-magicpath-id="50" data-magicpath-path="QuickAddModal.tsx" />}
                    </div>
                  </motion.div>)}
              </div>
            </div>}
        </div>}

      <div className="flex items-center justify-center" data-magicpath-id="51" data-magicpath-path="QuickAddModal.tsx">
        <button onClick={() => onUpdate({
        linkedAccount: '',
        linkedContact: ''
      })} className="text-sm text-muted-foreground hover:text-foreground transition-colors" data-magicpath-id="52" data-magicpath-path="QuickAddModal.tsx">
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
        return <div className="space-y-6" data-magicpath-id="53" data-magicpath-path="QuickAddModal.tsx">
            <div className="text-center" data-magicpath-id="54" data-magicpath-path="QuickAddModal.tsx">
              <h2 className="text-2xl font-bold text-foreground mb-2" data-magicpath-id="55" data-magicpath-path="QuickAddModal.tsx">Quick Add</h2>
              <p className="text-muted-foreground" data-magicpath-id="56" data-magicpath-path="QuickAddModal.tsx">What would you like to create?</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-magicpath-id="57" data-magicpath-path="QuickAddModal.tsx">
              <EntityCard type="lead" title="Lead" description="New potential customer" icon={<Users size={24} data-magicpath-id="59" data-magicpath-path="QuickAddModal.tsx" />} selected={selectedEntity === 'lead'} onClick={() => setSelectedEntity('lead')} data-magicpath-id="58" data-magicpath-path="QuickAddModal.tsx" />
              <EntityCard type="account" title="Account" description="Company or organization" icon={<Building2 size={24} data-magicpath-id="61" data-magicpath-path="QuickAddModal.tsx" />} selected={selectedEntity === 'account'} onClick={() => setSelectedEntity('account')} data-magicpath-id="60" data-magicpath-path="QuickAddModal.tsx" />
              <EntityCard type="deal" title="Deal" description="Sales opportunity" icon={<Handshake size={24} data-magicpath-id="63" data-magicpath-path="QuickAddModal.tsx" />} selected={selectedEntity === 'deal'} onClick={() => setSelectedEntity('deal')} data-magicpath-id="62" data-magicpath-path="QuickAddModal.tsx" />
            </div>
          </div>;
      case 'form':
        return <div className="space-y-6" data-magicpath-id="64" data-magicpath-path="QuickAddModal.tsx">
            <div className="text-center" data-magicpath-id="65" data-magicpath-path="QuickAddModal.tsx">
              <h3 className="text-lg font-semibold text-foreground mb-2" data-magicpath-id="66" data-magicpath-path="QuickAddModal.tsx">
                Create New {selectedEntity.charAt(0).toUpperCase() + selectedEntity.slice(1)}
              </h3>
              <p className="text-sm text-muted-foreground" data-magicpath-id="67" data-magicpath-path="QuickAddModal.tsx">Fill in the required information</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" data-magicpath-id="68" data-magicpath-path="QuickAddModal.tsx">
              {selectedEntity === 'lead' && <>
                  <FormField label="First Name" placeholder="John" value={formData.firstName || ''} onChange={value => updateFormData({
                firstName: value
              })} required icon={<User size={16} data-magicpath-id="70" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="69" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Last Name" placeholder="Smith" value={formData.lastName || ''} onChange={value => updateFormData({
                lastName: value
              })} required icon={<User size={16} data-magicpath-id="72" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="71" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Email" type="email" placeholder="john@company.com" value={formData.email || ''} onChange={value => updateFormData({
                email: value
              })} required icon={<Mail size={16} data-magicpath-id="74" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="73" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Phone" type="tel" placeholder="+1 (555) 123-4567" value={formData.phone || ''} onChange={value => updateFormData({
                phone: value
              })} icon={<Phone size={16} data-magicpath-id="76" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="75" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Company" placeholder="Acme Corporation" value={formData.company || ''} onChange={value => updateFormData({
                company: value
              })} icon={<Building2 size={16} data-magicpath-id="78" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="77" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Job Title" placeholder="VP of Sales" value={formData.title || ''} onChange={value => updateFormData({
                title: value
              })} icon={<Tag size={16} data-magicpath-id="80" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="79" data-magicpath-path="QuickAddModal.tsx" />
                </>}

              {selectedEntity === 'account' && <>
                  <FormField label="Account Name" placeholder="Acme Corporation" value={formData.accountName || ''} onChange={value => updateFormData({
                accountName: value
              })} required icon={<Building2 size={16} data-magicpath-id="82" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="81" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Website" placeholder="https://acme.com" value={formData.website || ''} onChange={value => updateFormData({
                website: value
              })} icon={<Link size={16} data-magicpath-id="84" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="83" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Industry" value={formData.industry || ''} onChange={value => updateFormData({
                industry: value
              })} options={['Technology', 'Healthcare', 'Finance', 'Manufacturing', 'Retail', 'Other']} icon={<Tag size={16} data-magicpath-id="86" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="85" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Employees" value={formData.employees || ''} onChange={value => updateFormData({
                employees: value
              })} options={['1-10', '11-50', '51-200', '201-500', '501-1000', '1000+']} icon={<Users size={16} data-magicpath-id="88" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="87" data-magicpath-path="QuickAddModal.tsx" />
                  <div className="md:col-span-2" data-magicpath-id="89" data-magicpath-path="QuickAddModal.tsx">
                    <FormField label="Address" placeholder="123 Main St, City, State 12345" value={formData.address || ''} onChange={value => updateFormData({
                  address: value
                })} icon={<MapPin size={16} data-magicpath-id="91" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="90" data-magicpath-path="QuickAddModal.tsx" />
                  </div>
                </>}

              {selectedEntity === 'deal' && <>
                  <FormField label="Deal Name" placeholder="Q4 Enterprise Deal" value={formData.dealName || ''} onChange={value => updateFormData({
                dealName: value
              })} required icon={<Handshake size={16} data-magicpath-id="93" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="92" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Deal Value" placeholder="50000" value={formData.value || ''} onChange={value => updateFormData({
                value: value
              })} required icon={<DollarSign size={16} data-magicpath-id="95" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="94" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Stage" value={formData.stage || ''} onChange={value => updateFormData({
                stage: value
              })} options={['Prospecting', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost']} icon={<Tag size={16} data-magicpath-id="97" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="96" data-magicpath-path="QuickAddModal.tsx" />
                  <FormField label="Close Date" type="date" value={formData.closeDate || ''} onChange={value => updateFormData({
                closeDate: value
              })} icon={<Calendar size={16} data-magicpath-id="99" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="98" data-magicpath-path="QuickAddModal.tsx" />
                  <div className="md:col-span-2" data-magicpath-id="100" data-magicpath-path="QuickAddModal.tsx">
                    <FormField label="Description" placeholder="Brief description of the opportunity..." value={formData.description || ''} onChange={value => updateFormData({
                  description: value
                })} icon={<FileText size={16} data-magicpath-id="102" data-magicpath-path="QuickAddModal.tsx" />} data-magicpath-id="101" data-magicpath-path="QuickAddModal.tsx" />
                  </div>
                </>}
            </div>
          </div>;
      case 'link':
        return <LinkingStep entityType={selectedEntity} formData={formData} onUpdate={updateFormData} data-magicpath-id="103" data-magicpath-path="QuickAddModal.tsx" />;
      case 'confirm':
        return <div className="space-y-6" data-magicpath-id="104" data-magicpath-path="QuickAddModal.tsx">
            <div className="text-center" data-magicpath-id="105" data-magicpath-path="QuickAddModal.tsx">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4" data-magicpath-id="106" data-magicpath-path="QuickAddModal.tsx">
                <Check size={24} className="text-emerald-600" data-magicpath-id="107" data-magicpath-path="QuickAddModal.tsx" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2" data-magicpath-id="108" data-magicpath-path="QuickAddModal.tsx">Review & Confirm</h3>
              <p className="text-sm text-muted-foreground" data-magicpath-id="109" data-magicpath-path="QuickAddModal.tsx">Please review the information before creating</p>
            </div>

            <div className="bg-muted/30 rounded-lg p-4 space-y-3" data-magicpath-id="110" data-magicpath-path="QuickAddModal.tsx">
              <div className="flex items-center justify-between" data-magicpath-id="111" data-magicpath-path="QuickAddModal.tsx">
                <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="112" data-magicpath-path="QuickAddModal.tsx">Type:</span>
                <span className="text-sm text-foreground capitalize" data-magicpath-id="113" data-magicpath-path="QuickAddModal.tsx">{selectedEntity}</span>
              </div>
              
              {selectedEntity === 'lead' && <>
                  <div className="flex items-center justify-between" data-magicpath-id="114" data-magicpath-path="QuickAddModal.tsx">
                    <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="115" data-magicpath-path="QuickAddModal.tsx">Name:</span>
                    <span className="text-sm text-foreground" data-magicpath-id="116" data-magicpath-path="QuickAddModal.tsx">{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="flex items-center justify-between" data-magicpath-id="117" data-magicpath-path="QuickAddModal.tsx">
                    <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="118" data-magicpath-path="QuickAddModal.tsx">Email:</span>
                    <span className="text-sm text-foreground" data-magicpath-id="119" data-magicpath-path="QuickAddModal.tsx">{formData.email}</span>
                  </div>
                  {formData.company && <div className="flex items-center justify-between" data-magicpath-id="120" data-magicpath-path="QuickAddModal.tsx">
                      <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="121" data-magicpath-path="QuickAddModal.tsx">Company:</span>
                      <span className="text-sm text-foreground" data-magicpath-id="122" data-magicpath-path="QuickAddModal.tsx">{formData.company}</span>
                    </div>}
                </>}

              {selectedEntity === 'account' && <>
                  <div className="flex items-center justify-between" data-magicpath-id="123" data-magicpath-path="QuickAddModal.tsx">
                    <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="124" data-magicpath-path="QuickAddModal.tsx">Name:</span>
                    <span className="text-sm text-foreground" data-magicpath-id="125" data-magicpath-path="QuickAddModal.tsx">{formData.accountName}</span>
                  </div>
                  {formData.industry && <div className="flex items-center justify-between" data-magicpath-id="126" data-magicpath-path="QuickAddModal.tsx">
                      <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="127" data-magicpath-path="QuickAddModal.tsx">Industry:</span>
                      <span className="text-sm text-foreground" data-magicpath-id="128" data-magicpath-path="QuickAddModal.tsx">{formData.industry}</span>
                    </div>}
                </>}

              {selectedEntity === 'deal' && <>
                  <div className="flex items-center justify-between" data-magicpath-id="129" data-magicpath-path="QuickAddModal.tsx">
                    <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="130" data-magicpath-path="QuickAddModal.tsx">Name:</span>
                    <span className="text-sm text-foreground" data-magicpath-id="131" data-magicpath-path="QuickAddModal.tsx">{formData.dealName}</span>
                  </div>
                  <div className="flex items-center justify-between" data-magicpath-id="132" data-magicpath-path="QuickAddModal.tsx">
                    <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="133" data-magicpath-path="QuickAddModal.tsx">Value:</span>
                    <span className="text-sm text-foreground" data-magicpath-id="134" data-magicpath-path="QuickAddModal.tsx">${formData.value}</span>
                  </div>
                  {formData.linkedAccount && <div className="flex items-center justify-between" data-magicpath-id="135" data-magicpath-path="QuickAddModal.tsx">
                      <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="136" data-magicpath-path="QuickAddModal.tsx">Account:</span>
                      <span className="text-sm text-foreground" data-magicpath-id="137" data-magicpath-path="QuickAddModal.tsx">{formData.linkedAccount}</span>
                    </div>}
                  {formData.linkedContact && <div className="flex items-center justify-between" data-magicpath-id="138" data-magicpath-path="QuickAddModal.tsx">
                      <span className="text-sm font-medium text-muted-foreground" data-magicpath-id="139" data-magicpath-path="QuickAddModal.tsx">Contact:</span>
                      <span className="text-sm text-foreground" data-magicpath-id="140" data-magicpath-path="QuickAddModal.tsx">{formData.linkedContact}</span>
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
  return <AnimatePresence data-magicpath-id="141" data-magicpath-path="QuickAddModal.tsx">
      {isOpen && <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} exit={{
      opacity: 0
    }} className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={handleClose} data-magicpath-id="142" data-magicpath-path="QuickAddModal.tsx">
          <motion.div initial={{
        scale: 0.95,
        opacity: 0
      }} animate={{
        scale: 1,
        opacity: 1
      }} exit={{
        scale: 0.95,
        opacity: 0
      }} onClick={e => e.stopPropagation()} className="bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden" data-magicpath-id="143" data-magicpath-path="QuickAddModal.tsx">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border" data-magicpath-id="144" data-magicpath-path="QuickAddModal.tsx">
              <div data-magicpath-id="145" data-magicpath-path="QuickAddModal.tsx">
                <h2 className="text-xl font-semibold text-foreground" data-magicpath-id="146" data-magicpath-path="QuickAddModal.tsx">Quick Add</h2>
                <p className="text-sm text-muted-foreground" data-magicpath-id="147" data-magicpath-path="QuickAddModal.tsx">{getStepTitle()}</p>
              </div>
              <button onClick={handleClose} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="148" data-magicpath-path="QuickAddModal.tsx">
                <X size={20} data-magicpath-id="149" data-magicpath-path="QuickAddModal.tsx" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="px-6 py-3 bg-muted/20" data-magicpath-id="150" data-magicpath-path="QuickAddModal.tsx">
              <div className="flex items-center space-x-2" data-magicpath-id="151" data-magicpath-path="QuickAddModal.tsx">
                {['select', 'form', currentStep === 'link' ? 'link' : 'confirm'].map((step, index) => <React.Fragment key={step} data-magicpath-id="152" data-magicpath-path="QuickAddModal.tsx">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${currentStep === step || step === 'confirm' && currentStep === 'link' && selectedEntity === 'account' ? 'bg-primary text-primary-foreground' : index < ['select', 'form', 'link', 'confirm'].indexOf(currentStep) ? 'bg-emerald-500 text-white' : 'bg-muted text-muted-foreground'}`} data-magicpath-id="153" data-magicpath-path="QuickAddModal.tsx">
                      {index < ['select', 'form', 'link', 'confirm'].indexOf(currentStep) ? <Check size={14} data-magicpath-id="154" data-magicpath-path="QuickAddModal.tsx" /> : index + 1}
                    </div>
                    {index < 2 && <div className={`flex-1 h-1 rounded-full ${index < ['select', 'form', 'link', 'confirm'].indexOf(currentStep) - 1 ? 'bg-emerald-500' : 'bg-muted'}`} data-magicpath-id="155" data-magicpath-path="QuickAddModal.tsx" />}
                  </React.Fragment>)}
              </div>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto max-h-[60vh]" data-magicpath-id="156" data-magicpath-path="QuickAddModal.tsx">
              <AnimatePresence mode="wait" data-magicpath-id="157" data-magicpath-path="QuickAddModal.tsx">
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
            }} data-magicpath-id="158" data-magicpath-path="QuickAddModal.tsx">
                  {renderStepContent()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between p-6 border-t border-border bg-muted/10" data-magicpath-id="159" data-magicpath-path="QuickAddModal.tsx">
              <button onClick={handleBack} disabled={currentStep === 'select'} className="flex items-center space-x-2 px-4 py-2 text-muted-foreground hover:text-foreground disabled:opacity-50 disabled:cursor-not-allowed transition-colors" data-magicpath-id="160" data-magicpath-path="QuickAddModal.tsx">
                <ChevronLeft size={16} data-magicpath-id="161" data-magicpath-path="QuickAddModal.tsx" />
                <span data-magicpath-id="162" data-magicpath-path="QuickAddModal.tsx">Back</span>
              </button>

              <div className="flex items-center space-x-3" data-magicpath-id="163" data-magicpath-path="QuickAddModal.tsx">
                {currentStep === 'confirm' ? <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} onClick={handleSubmit} disabled={isSubmitting} className="flex items-center space-x-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" data-magicpath-id="164" data-magicpath-path="QuickAddModal.tsx">
                    {isSubmitting ? <>
                        <motion.div animate={{
                  rotate: 360
                }} transition={{
                  duration: 1,
                  repeat: Infinity,
                  ease: "linear"
                }} className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" data-magicpath-id="165" data-magicpath-path="QuickAddModal.tsx" />
                        <span data-magicpath-id="166" data-magicpath-path="QuickAddModal.tsx">Creating...</span>
                      </> : <>
                        <Plus size={16} data-magicpath-id="167" data-magicpath-path="QuickAddModal.tsx" />
                        <span data-magicpath-id="168" data-magicpath-path="QuickAddModal.tsx">Create {selectedEntity.charAt(0).toUpperCase() + selectedEntity.slice(1)}</span>
                      </>}
                  </motion.button> : <motion.button whileHover={{
              scale: 1.02
            }} whileTap={{
              scale: 0.98
            }} onClick={handleNext} disabled={!canProceed()} className="flex items-center space-x-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors" data-magicpath-id="169" data-magicpath-path="QuickAddModal.tsx">
                    <span data-magicpath-id="170" data-magicpath-path="QuickAddModal.tsx">Continue</span>
                    <ChevronRight size={16} data-magicpath-id="171" data-magicpath-path="QuickAddModal.tsx" />
                  </motion.button>}
              </div>
            </div>
          </motion.div>
        </motion.div>}
    </AnimatePresence>;
};