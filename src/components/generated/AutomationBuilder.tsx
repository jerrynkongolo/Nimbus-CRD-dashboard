import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { Zap, Plus, X, Play, Pause, Save, Settings, Clock, Mail, Phone, MessageSquare, Tag, Filter, GitBranch, Timer, Bell, Database, Users, Building2, Target, ArrowRight, MoreHorizontal, Copy, Trash2, Edit3, ZoomIn, ZoomOut, Maximize, Grid, Eye, EyeOff } from 'lucide-react';
interface AutomationBuilderProps {
  isOpen: boolean;
  onClose: () => void;
}
type NodeType = 'trigger' | 'condition' | 'action' | 'delay' | 'branch';
interface FlowNode {
  id: string;
  type: NodeType;
  title: string;
  description: string;
  position: {
    x: number;
    y: number;
  };
  config?: Record<string, any>;
  connections?: string[];
}
interface Connection {
  from: string;
  to: string;
  fromPort?: string;
  toPort?: string;
}
const NodeTypeConfig = {
  trigger: {
    color: 'from-emerald-500 to-green-600',
    icon: <Zap size={16} data-magicpath-id="0" data-magicpath-path="AutomationBuilder.tsx" />,
    borderColor: 'border-emerald-500'
  },
  condition: {
    color: 'from-amber-500 to-orange-600',
    icon: <Filter size={16} data-magicpath-id="1" data-magicpath-path="AutomationBuilder.tsx" />,
    borderColor: 'border-amber-500'
  },
  action: {
    color: 'from-blue-500 to-indigo-600',
    icon: <Play size={16} data-magicpath-id="2" data-magicpath-path="AutomationBuilder.tsx" />,
    borderColor: 'border-blue-500'
  },
  delay: {
    color: 'from-purple-500 to-violet-600',
    icon: <Timer size={16} data-magicpath-id="3" data-magicpath-path="AutomationBuilder.tsx" />,
    borderColor: 'border-purple-500'
  },
  branch: {
    color: 'from-pink-500 to-rose-600',
    icon: <GitBranch size={16} data-magicpath-id="4" data-magicpath-path="AutomationBuilder.tsx" />,
    borderColor: 'border-pink-500'
  }
};
const FlowNode: React.FC<{
  node: FlowNode;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onMove: (id: string, position: {
    x: number;
    y: number;
  }) => void;
  onDelete: (id: string) => void;
  scale: number;
}> = ({
  node,
  isSelected,
  onSelect,
  onMove,
  onDelete,
  scale
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const nodeConfig = NodeTypeConfig[node.type];
  const handleDragEnd = useCallback((event: any, info: PanInfo) => {
    setIsDragging(false);
    const newPosition = {
      x: node.position.x + info.offset.x / scale,
      y: node.position.y + info.offset.y / scale
    };
    onMove(node.id, newPosition);
  }, [node.id, node.position, onMove, scale]);
  return <motion.div drag dragMomentum={false} onDragStart={() => setIsDragging(true)} onDragEnd={handleDragEnd} onClick={() => onSelect(node.id)} initial={{
    scale: 0,
    opacity: 0
  }} animate={{
    scale: 1,
    opacity: 1
  }} whileHover={{
    scale: 1.05
  }} whileDrag={{
    scale: 1.1,
    zIndex: 1000
  }} style={{
    position: 'absolute',
    left: node.position.x,
    top: node.position.y,
    transform: `scale(${scale})`
  }} className={`w-48 bg-card border-2 rounded-xl shadow-lg cursor-move transition-all duration-200 ${isSelected ? nodeConfig.borderColor : 'border-border'} ${isDragging ? 'shadow-2xl' : ''}`} data-magicpath-id="5" data-magicpath-path="AutomationBuilder.tsx">
      {/* Node Header */}
      <div className={`bg-gradient-to-r ${nodeConfig.color} p-3 rounded-t-xl`} data-magicpath-id="6" data-magicpath-path="AutomationBuilder.tsx">
        <div className="flex items-center justify-between" data-magicpath-id="7" data-magicpath-path="AutomationBuilder.tsx">
          <div className="flex items-center space-x-2 text-white" data-magicpath-id="8" data-magicpath-path="AutomationBuilder.tsx">
            {nodeConfig.icon}
            <span className="font-medium text-sm" data-magicpath-id="9" data-magicpath-path="AutomationBuilder.tsx">{node.type.charAt(0).toUpperCase() + node.type.slice(1)}</span>
          </div>
          <div className="flex items-center space-x-1" data-magicpath-id="10" data-magicpath-path="AutomationBuilder.tsx">
            <button onClick={e => {
            e.stopPropagation();
            // Handle edit
          }} className="p-1 text-white/80 hover:text-white hover:bg-white/20 rounded transition-colors" data-magicpath-id="11" data-magicpath-path="AutomationBuilder.tsx">
              <Edit3 size={12} data-magicpath-id="12" data-magicpath-path="AutomationBuilder.tsx" />
            </button>
            <button onClick={e => {
            e.stopPropagation();
            onDelete(node.id);
          }} className="p-1 text-white/80 hover:text-white hover:bg-white/20 rounded transition-colors" data-magicpath-id="13" data-magicpath-path="AutomationBuilder.tsx">
              <X size={12} data-magicpath-id="14" data-magicpath-path="AutomationBuilder.tsx" />
            </button>
          </div>
        </div>
      </div>

      {/* Node Content */}
      <div className="p-4" data-magicpath-id="15" data-magicpath-path="AutomationBuilder.tsx">
        <h4 className="font-semibold text-foreground text-sm mb-1" data-magicpath-id="16" data-magicpath-path="AutomationBuilder.tsx">{node.title}</h4>
        <p className="text-xs text-muted-foreground mb-3" data-magicpath-id="17" data-magicpath-path="AutomationBuilder.tsx">{node.description}</p>
        
        {/* Node-specific content */}
        {node.type === 'trigger' && <div className="flex items-center space-x-2 text-xs" data-magicpath-id="18" data-magicpath-path="AutomationBuilder.tsx">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" data-magicpath-id="19" data-magicpath-path="AutomationBuilder.tsx"></div>
            <span className="text-muted-foreground" data-magicpath-id="20" data-magicpath-path="AutomationBuilder.tsx">Active</span>
          </div>}
        
        {node.type === 'condition' && <div className="text-xs text-muted-foreground" data-magicpath-id="21" data-magicpath-path="AutomationBuilder.tsx">
            <div className="flex items-center space-x-1 mb-1" data-magicpath-id="22" data-magicpath-path="AutomationBuilder.tsx">
              <span data-magicpath-id="23" data-magicpath-path="AutomationBuilder.tsx">If:</span>
              <span className="font-medium text-foreground" data-magicpath-id="24" data-magicpath-path="AutomationBuilder.tsx">Lead Score {'>'} 80</span>
            </div>
            <div className="flex items-center space-x-1" data-magicpath-id="25" data-magicpath-path="AutomationBuilder.tsx">
              <span data-magicpath-id="26" data-magicpath-path="AutomationBuilder.tsx">Then:</span>
              <ArrowRight size={10} data-magicpath-id="27" data-magicpath-path="AutomationBuilder.tsx" />
            </div>
          </div>}
        
        {node.type === 'delay' && <div className="flex items-center space-x-2 text-xs" data-magicpath-id="28" data-magicpath-path="AutomationBuilder.tsx">
            <Clock size={12} className="text-purple-500" data-magicpath-id="29" data-magicpath-path="AutomationBuilder.tsx" />
            <span className="text-muted-foreground" data-magicpath-id="30" data-magicpath-path="AutomationBuilder.tsx">Wait 2 days</span>
          </div>}
      </div>

      {/* Connection Points */}
      <div className="absolute -right-2 top-1/2 transform -translate-y-1/2" data-magicpath-id="31" data-magicpath-path="AutomationBuilder.tsx">
        <div className="w-4 h-4 bg-background border-2 border-primary rounded-full shadow-sm" data-magicpath-id="32" data-magicpath-path="AutomationBuilder.tsx"></div>
      </div>
      <div className="absolute -left-2 top-1/2 transform -translate-y-1/2" data-magicpath-id="33" data-magicpath-path="AutomationBuilder.tsx">
        <div className="w-4 h-4 bg-background border-2 border-muted rounded-full shadow-sm" data-magicpath-id="34" data-magicpath-path="AutomationBuilder.tsx"></div>
      </div>
    </motion.div>;
};
const NodePalette: React.FC<{
  onAddNode: (type: NodeType) => void;
}> = ({
  onAddNode
}) => {
  const nodeTypes: Array<{
    type: NodeType;
    title: string;
    description: string;
    icon: React.ReactNode;
  }> = [{
    type: 'trigger',
    title: 'Trigger',
    description: 'Start automation',
    icon: <Zap size={16} data-magicpath-id="35" data-magicpath-path="AutomationBuilder.tsx" />
  }, {
    type: 'condition',
    title: 'Condition',
    description: 'If/then logic',
    icon: <Filter size={16} data-magicpath-id="36" data-magicpath-path="AutomationBuilder.tsx" />
  }, {
    type: 'action',
    title: 'Action',
    description: 'Perform task',
    icon: <Play size={16} data-magicpath-id="37" data-magicpath-path="AutomationBuilder.tsx" />
  }, {
    type: 'delay',
    title: 'Delay',
    description: 'Wait period',
    icon: <Timer size={16} data-magicpath-id="38" data-magicpath-path="AutomationBuilder.tsx" />
  }, {
    type: 'branch',
    title: 'Branch',
    description: 'Split flow',
    icon: <GitBranch size={16} data-magicpath-id="39" data-magicpath-path="AutomationBuilder.tsx" />
  }];
  return <div className="w-64 bg-card/50 backdrop-blur-sm border-r border-border p-4 overflow-y-auto" data-magicpath-id="40" data-magicpath-path="AutomationBuilder.tsx">
      <div className="mb-6" data-magicpath-id="41" data-magicpath-path="AutomationBuilder.tsx">
        <h3 className="font-semibold text-foreground mb-2" data-magicpath-id="42" data-magicpath-path="AutomationBuilder.tsx">Node Types</h3>
        <p className="text-xs text-muted-foreground" data-magicpath-id="43" data-magicpath-path="AutomationBuilder.tsx">Drag to add to canvas</p>
      </div>

      <div className="space-y-3" data-magicpath-id="44" data-magicpath-path="AutomationBuilder.tsx">
        {nodeTypes.map(nodeType => {
        const config = NodeTypeConfig[nodeType.type];
        return <motion.div key={nodeType.type} whileHover={{
          scale: 1.02,
          x: 4
        }} whileTap={{
          scale: 0.98
        }} onClick={() => onAddNode(nodeType.type)} className="p-3 bg-background border border-border rounded-lg cursor-pointer hover:border-primary/50 transition-all duration-200" data-magicpath-id="45" data-magicpath-path="AutomationBuilder.tsx">
              <div className="flex items-center space-x-3" data-magicpath-id="46" data-magicpath-path="AutomationBuilder.tsx">
                <div className={`p-2 bg-gradient-to-r ${config.color} rounded-lg text-white`} data-magicpath-id="47" data-magicpath-path="AutomationBuilder.tsx">
                  {nodeType.icon}
                </div>
                <div className="flex-1" data-magicpath-id="48" data-magicpath-path="AutomationBuilder.tsx">
                  <h4 className="font-medium text-foreground text-sm" data-magicpath-id="49" data-magicpath-path="AutomationBuilder.tsx">{nodeType.title}</h4>
                  <p className="text-xs text-muted-foreground" data-magicpath-id="50" data-magicpath-path="AutomationBuilder.tsx">{nodeType.description}</p>
                </div>
              </div>
            </motion.div>;
      })}
      </div>

      <div className="mt-8" data-magicpath-id="51" data-magicpath-path="AutomationBuilder.tsx">
        <h4 className="font-medium text-foreground mb-3 text-sm" data-magicpath-id="52" data-magicpath-path="AutomationBuilder.tsx">Templates</h4>
        <div className="space-y-2" data-magicpath-id="53" data-magicpath-path="AutomationBuilder.tsx">
          {['Lead Nurturing', 'Deal Follow-up', 'Onboarding', 'Re-engagement'].map(template => <button key={template} className="w-full text-left p-2 text-xs text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="54" data-magicpath-path="AutomationBuilder.tsx">
              {template}
            </button>)}
        </div>
      </div>
    </div>;
};
const CanvasToolbar: React.FC<{
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitToScreen: () => void;
  onToggleGrid: () => void;
  showGrid: boolean;
  onSave: () => void;
  onTest: () => void;
}> = ({
  scale,
  onZoomIn,
  onZoomOut,
  onFitToScreen,
  onToggleGrid,
  showGrid,
  onSave,
  onTest
}) => {
  return <div className="absolute top-4 right-4 flex items-center space-x-2 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-2 shadow-lg" data-magicpath-id="55" data-magicpath-path="AutomationBuilder.tsx">
      <button onClick={onZoomOut} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" title="Zoom Out" data-magicpath-id="56" data-magicpath-path="AutomationBuilder.tsx">
        <ZoomOut size={16} data-magicpath-id="57" data-magicpath-path="AutomationBuilder.tsx" />
      </button>
      
      <div className="px-2 py-1 text-xs font-medium text-foreground bg-background rounded border" data-magicpath-id="58" data-magicpath-path="AutomationBuilder.tsx">
        {Math.round(scale * 100)}%
      </div>
      
      <button onClick={onZoomIn} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" title="Zoom In" data-magicpath-id="59" data-magicpath-path="AutomationBuilder.tsx">
        <ZoomIn size={16} data-magicpath-id="60" data-magicpath-path="AutomationBuilder.tsx" />
      </button>
      
      <button onClick={onFitToScreen} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" title="Fit to Screen" data-magicpath-id="61" data-magicpath-path="AutomationBuilder.tsx">
        <Maximize size={16} data-magicpath-id="62" data-magicpath-path="AutomationBuilder.tsx" />
      </button>
      
      <div className="w-px h-6 bg-border" data-magicpath-id="63" data-magicpath-path="AutomationBuilder.tsx"></div>
      
      <button onClick={onToggleGrid} className={`p-2 rounded-lg transition-colors ${showGrid ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`} title="Toggle Grid" data-magicpath-id="64" data-magicpath-path="AutomationBuilder.tsx">
        <Grid size={16} />
      </button>
      
      <div className="w-px h-6 bg-border" data-magicpath-id="65" data-magicpath-path="AutomationBuilder.tsx"></div>
      
      <button onClick={onTest} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" title="Test Automation" data-magicpath-id="66" data-magicpath-path="AutomationBuilder.tsx">
        <Play size={16} data-magicpath-id="67" data-magicpath-path="AutomationBuilder.tsx" />
      </button>
      
      <button onClick={onSave} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium" data-magicpath-id="68" data-magicpath-path="AutomationBuilder.tsx">
        Save
      </button>
    </div>;
};
const PropertyPanel: React.FC<{
  selectedNode: FlowNode | null;
  onUpdateNode: (id: string, updates: Partial<FlowNode>) => void;
}> = ({
  selectedNode,
  onUpdateNode
}) => {
  if (!selectedNode) {
    return <div className="w-80 bg-card/50 backdrop-blur-sm border-l border-border p-4" data-magicpath-id="69" data-magicpath-path="AutomationBuilder.tsx">
        <div className="text-center py-8" data-magicpath-id="70" data-magicpath-path="AutomationBuilder.tsx">
          <Settings size={48} className="text-muted-foreground mx-auto mb-4" data-magicpath-id="71" data-magicpath-path="AutomationBuilder.tsx" />
          <h3 className="font-medium text-foreground mb-2" data-magicpath-id="72" data-magicpath-path="AutomationBuilder.tsx">No Node Selected</h3>
          <p className="text-sm text-muted-foreground" data-magicpath-id="73" data-magicpath-path="AutomationBuilder.tsx">Select a node to edit its properties</p>
        </div>
      </div>;
  }
  const nodeConfig = NodeTypeConfig[selectedNode.type];
  return <div className="w-80 bg-card/50 backdrop-blur-sm border-l border-border p-4 overflow-y-auto" data-magicpath-id="74" data-magicpath-path="AutomationBuilder.tsx">
      <div className="mb-6" data-magicpath-id="75" data-magicpath-path="AutomationBuilder.tsx">
        <div className="flex items-center space-x-3 mb-4" data-magicpath-id="76" data-magicpath-path="AutomationBuilder.tsx">
          <div className={`p-2 bg-gradient-to-r ${nodeConfig.color} rounded-lg text-white`} data-magicpath-id="77" data-magicpath-path="AutomationBuilder.tsx">
            {nodeConfig.icon}
          </div>
          <div data-magicpath-id="78" data-magicpath-path="AutomationBuilder.tsx">
            <h3 className="font-semibold text-foreground" data-magicpath-id="79" data-magicpath-path="AutomationBuilder.tsx">{selectedNode.title}</h3>
            <p className="text-xs text-muted-foreground capitalize" data-magicpath-id="80" data-magicpath-path="AutomationBuilder.tsx">{selectedNode.type} Node</p>
          </div>
        </div>
      </div>

      <div className="space-y-6" data-magicpath-id="81" data-magicpath-path="AutomationBuilder.tsx">
        {/* Basic Properties */}
        <div data-magicpath-id="82" data-magicpath-path="AutomationBuilder.tsx">
          <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="83" data-magicpath-path="AutomationBuilder.tsx">Node Name</label>
          <input type="text" value={selectedNode.title} onChange={e => onUpdateNode(selectedNode.id, {
          title: e.target.value
        })} className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" data-magicpath-id="84" data-magicpath-path="AutomationBuilder.tsx" />
        </div>

        <div data-magicpath-id="85" data-magicpath-path="AutomationBuilder.tsx">
          <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="86" data-magicpath-path="AutomationBuilder.tsx">Description</label>
          <textarea value={selectedNode.description} onChange={e => onUpdateNode(selectedNode.id, {
          description: e.target.value
        })} rows={3} className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm resize-none" data-magicpath-id="87" data-magicpath-path="AutomationBuilder.tsx" />
        </div>

        {/* Type-specific Properties */}
        {selectedNode.type === 'trigger' && <div className="space-y-4" data-magicpath-id="88" data-magicpath-path="AutomationBuilder.tsx">
            <div data-magicpath-id="89" data-magicpath-path="AutomationBuilder.tsx">
              <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="90" data-magicpath-path="AutomationBuilder.tsx">Trigger Type</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" data-magicpath-id="91" data-magicpath-path="AutomationBuilder.tsx">
                <option data-magicpath-id="92" data-magicpath-path="AutomationBuilder.tsx">New Lead Created</option>
                <option data-magicpath-id="93" data-magicpath-path="AutomationBuilder.tsx">Deal Stage Changed</option>
                <option data-magicpath-id="94" data-magicpath-path="AutomationBuilder.tsx">Email Opened</option>
                <option data-magicpath-id="95" data-magicpath-path="AutomationBuilder.tsx">Form Submitted</option>
                <option data-magicpath-id="96" data-magicpath-path="AutomationBuilder.tsx">Score Threshold</option>
              </select>
            </div>
            
            <div data-magicpath-id="97" data-magicpath-path="AutomationBuilder.tsx">
              <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="98" data-magicpath-path="AutomationBuilder.tsx">Conditions</label>
              <div className="space-y-2" data-magicpath-id="99" data-magicpath-path="AutomationBuilder.tsx">
                <div className="flex items-center space-x-2" data-magicpath-id="100" data-magicpath-path="AutomationBuilder.tsx">
                  <input type="checkbox" className="rounded" data-magicpath-id="101" data-magicpath-path="AutomationBuilder.tsx" />
                  <span className="text-sm text-foreground" data-magicpath-id="102" data-magicpath-path="AutomationBuilder.tsx">Lead source is website</span>
                </div>
                <div className="flex items-center space-x-2" data-magicpath-id="103" data-magicpath-path="AutomationBuilder.tsx">
                  <input type="checkbox" className="rounded" data-magicpath-id="104" data-magicpath-path="AutomationBuilder.tsx" />
                  <span className="text-sm text-foreground" data-magicpath-id="105" data-magicpath-path="AutomationBuilder.tsx">Score {'>'} 50</span>
                </div>
              </div>
            </div>
          </div>}

        {selectedNode.type === 'action' && <div className="space-y-4" data-magicpath-id="106" data-magicpath-path="AutomationBuilder.tsx">
            <div data-magicpath-id="107" data-magicpath-path="AutomationBuilder.tsx">
              <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="108" data-magicpath-path="AutomationBuilder.tsx">Action Type</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" data-magicpath-id="109" data-magicpath-path="AutomationBuilder.tsx">
                <option data-magicpath-id="110" data-magicpath-path="AutomationBuilder.tsx">Send Email</option>
                <option data-magicpath-id="111" data-magicpath-path="AutomationBuilder.tsx">Create Task</option>
                <option data-magicpath-id="112" data-magicpath-path="AutomationBuilder.tsx">Update Field</option>
                <option data-magicpath-id="113" data-magicpath-path="AutomationBuilder.tsx">Add to Sequence</option>
                <option data-magicpath-id="114" data-magicpath-path="AutomationBuilder.tsx">Assign Owner</option>
              </select>
            </div>
            
            <div data-magicpath-id="115" data-magicpath-path="AutomationBuilder.tsx">
              <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="116" data-magicpath-path="AutomationBuilder.tsx">Email Template</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" data-magicpath-id="117" data-magicpath-path="AutomationBuilder.tsx">
                <option data-magicpath-id="118" data-magicpath-path="AutomationBuilder.tsx">Welcome Email</option>
                <option data-magicpath-id="119" data-magicpath-path="AutomationBuilder.tsx">Follow-up #1</option>
                <option data-magicpath-id="120" data-magicpath-path="AutomationBuilder.tsx">Product Demo Invite</option>
                <option data-magicpath-id="121" data-magicpath-path="AutomationBuilder.tsx">Pricing Information</option>
              </select>
            </div>
          </div>}

        {selectedNode.type === 'delay' && <div className="space-y-4" data-magicpath-id="122" data-magicpath-path="AutomationBuilder.tsx">
            <div data-magicpath-id="123" data-magicpath-path="AutomationBuilder.tsx">
              <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="124" data-magicpath-path="AutomationBuilder.tsx">Delay Duration</label>
              <div className="flex items-center space-x-2" data-magicpath-id="125" data-magicpath-path="AutomationBuilder.tsx">
                <input type="number" defaultValue="2" className="flex-1 px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" data-magicpath-id="126" data-magicpath-path="AutomationBuilder.tsx" />
                <select className="px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" data-magicpath-id="127" data-magicpath-path="AutomationBuilder.tsx">
                  <option data-magicpath-id="128" data-magicpath-path="AutomationBuilder.tsx">Minutes</option>
                  <option data-magicpath-id="129" data-magicpath-path="AutomationBuilder.tsx">Hours</option>
                  <option data-magicpath-id="130" data-magicpath-path="AutomationBuilder.tsx">Days</option>
                  <option data-magicpath-id="131" data-magicpath-path="AutomationBuilder.tsx">Weeks</option>
                </select>
              </div>
            </div>
            
            <div data-magicpath-id="132" data-magicpath-path="AutomationBuilder.tsx">
              <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="133" data-magicpath-path="AutomationBuilder.tsx">Business Hours Only</label>
              <div className="flex items-center space-x-2" data-magicpath-id="134" data-magicpath-path="AutomationBuilder.tsx">
                <input type="checkbox" className="rounded" data-magicpath-id="135" data-magicpath-path="AutomationBuilder.tsx" />
                <span className="text-sm text-foreground" data-magicpath-id="136" data-magicpath-path="AutomationBuilder.tsx">Only during business hours</span>
              </div>
            </div>
          </div>}

        {selectedNode.type === 'condition' && <div className="space-y-4" data-magicpath-id="137" data-magicpath-path="AutomationBuilder.tsx">
            <div data-magicpath-id="138" data-magicpath-path="AutomationBuilder.tsx">
              <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="139" data-magicpath-path="AutomationBuilder.tsx">Condition Field</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" data-magicpath-id="140" data-magicpath-path="AutomationBuilder.tsx">
                <option data-magicpath-id="141" data-magicpath-path="AutomationBuilder.tsx">Lead Score</option>
                <option data-magicpath-id="142" data-magicpath-path="AutomationBuilder.tsx">Company Size</option>
                <option data-magicpath-id="143" data-magicpath-path="AutomationBuilder.tsx">Industry</option>
                <option data-magicpath-id="144" data-magicpath-path="AutomationBuilder.tsx">Email Engagement</option>
                <option data-magicpath-id="145" data-magicpath-path="AutomationBuilder.tsx">Deal Value</option>
              </select>
            </div>
            
            <div data-magicpath-id="146" data-magicpath-path="AutomationBuilder.tsx">
              <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="147" data-magicpath-path="AutomationBuilder.tsx">Operator</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" data-magicpath-id="148" data-magicpath-path="AutomationBuilder.tsx">
                <option data-magicpath-id="149" data-magicpath-path="AutomationBuilder.tsx">Greater than</option>
                <option data-magicpath-id="150" data-magicpath-path="AutomationBuilder.tsx">Less than</option>
                <option data-magicpath-id="151" data-magicpath-path="AutomationBuilder.tsx">Equals</option>
                <option data-magicpath-id="152" data-magicpath-path="AutomationBuilder.tsx">Contains</option>
                <option data-magicpath-id="153" data-magicpath-path="AutomationBuilder.tsx">Is empty</option>
              </select>
            </div>
            
            <div data-magicpath-id="154" data-magicpath-path="AutomationBuilder.tsx">
              <label className="block text-sm font-medium text-foreground mb-2" data-magicpath-id="155" data-magicpath-path="AutomationBuilder.tsx">Value</label>
              <input type="text" placeholder="Enter value..." className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" data-magicpath-id="156" data-magicpath-path="AutomationBuilder.tsx" />
            </div>
          </div>}

        {/* Advanced Settings */}
        <div className="pt-4 border-t border-border" data-magicpath-id="157" data-magicpath-path="AutomationBuilder.tsx">
          <h4 className="font-medium text-foreground mb-3" data-magicpath-id="158" data-magicpath-path="AutomationBuilder.tsx">Advanced Settings</h4>
          <div className="space-y-3" data-magicpath-id="159" data-magicpath-path="AutomationBuilder.tsx">
            <div className="flex items-center justify-between" data-magicpath-id="160" data-magicpath-path="AutomationBuilder.tsx">
              <span className="text-sm text-foreground" data-magicpath-id="161" data-magicpath-path="AutomationBuilder.tsx">Enable logging</span>
              <input type="checkbox" className="rounded" defaultChecked data-magicpath-id="162" data-magicpath-path="AutomationBuilder.tsx" />
            </div>
            <div className="flex items-center justify-between" data-magicpath-id="163" data-magicpath-path="AutomationBuilder.tsx">
              <span className="text-sm text-foreground" data-magicpath-id="164" data-magicpath-path="AutomationBuilder.tsx">Continue on error</span>
              <input type="checkbox" className="rounded" data-magicpath-id="165" data-magicpath-path="AutomationBuilder.tsx" />
            </div>
            <div className="flex items-center justify-between" data-magicpath-id="166" data-magicpath-path="AutomationBuilder.tsx">
              <span className="text-sm text-foreground" data-magicpath-id="167" data-magicpath-path="AutomationBuilder.tsx">Rate limiting</span>
              <input type="checkbox" className="rounded" data-magicpath-id="168" data-magicpath-path="AutomationBuilder.tsx" />
            </div>
          </div>
        </div>
      </div>
    </div>;
};
export const AutomationBuilder: React.FC<AutomationBuilderProps> = ({
  isOpen,
  onClose
}) => {
  const [nodes, setNodes] = useState<FlowNode[]>([{
    id: '1',
    type: 'trigger',
    title: 'New Lead Created',
    description: 'Triggers when a new lead is added to the system',
    position: {
      x: 100,
      y: 100
    }
  }, {
    id: '2',
    type: 'condition',
    title: 'Check Lead Score',
    description: 'Evaluate if lead score is above threshold',
    position: {
      x: 400,
      y: 100
    }
  }, {
    id: '3',
    type: 'action',
    title: 'Send Welcome Email',
    description: 'Send personalized welcome email to lead',
    position: {
      x: 700,
      y: 50
    }
  }, {
    id: '4',
    type: 'delay',
    title: 'Wait 2 Days',
    description: 'Pause automation for 2 business days',
    position: {
      x: 700,
      y: 200
    }
  }]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [scale, setScale] = useState(1);
  const [showGrid, setShowGrid] = useState(true);
  const [canvasOffset, setCanvasOffset] = useState({
    x: 0,
    y: 0
  });
  const canvasRef = useRef<HTMLDivElement>(null);
  const selectedNode = nodes.find(node => node.id === selectedNodeId) || null;
  const addNode = useCallback((type: NodeType) => {
    const newNode: FlowNode = {
      id: Date.now().toString(),
      type,
      title: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
      description: `Configure this ${type} node`,
      position: {
        x: 200 + Math.random() * 300,
        y: 200 + Math.random() * 200
      }
    };
    setNodes(prev => [...prev, newNode]);
    setSelectedNodeId(newNode.id);
  }, []);
  const moveNode = useCallback((id: string, position: {
    x: number;
    y: number;
  }) => {
    setNodes(prev => prev.map(node => node.id === id ? {
      ...node,
      position
    } : node));
  }, []);
  const deleteNode = useCallback((id: string) => {
    setNodes(prev => prev.filter(node => node.id !== id));
    if (selectedNodeId === id) {
      setSelectedNodeId(null);
    }
  }, [selectedNodeId]);
  const updateNode = useCallback((id: string, updates: Partial<FlowNode>) => {
    setNodes(prev => prev.map(node => node.id === id ? {
      ...node,
      ...updates
    } : node));
  }, []);
  const handleZoomIn = () => setScale(prev => Math.min(prev * 1.2, 3));
  const handleZoomOut = () => setScale(prev => Math.max(prev / 1.2, 0.3));
  const handleFitToScreen = () => setScale(1);
  const handleSave = () => {
    // Simulate save
    console.log('Saving automation...', nodes);
  };
  const handleTest = () => {
    // Simulate test
    console.log('Testing automation...', nodes);
  };
  return <AnimatePresence data-magicpath-id="169" data-magicpath-path="AutomationBuilder.tsx">
      {isOpen && <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} exit={{
      opacity: 0
    }} className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50" data-magicpath-id="170" data-magicpath-path="AutomationBuilder.tsx">
          <div className="h-full flex flex-col" data-magicpath-id="171" data-magicpath-path="AutomationBuilder.tsx">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border bg-card/50 backdrop-blur-sm" data-magicpath-id="172" data-magicpath-path="AutomationBuilder.tsx">
              <div className="flex items-center space-x-4" data-magicpath-id="173" data-magicpath-path="AutomationBuilder.tsx">
                <div className="flex items-center space-x-2" data-magicpath-id="174" data-magicpath-path="AutomationBuilder.tsx">
                  <div className="p-2 bg-primary/10 rounded-lg" data-magicpath-id="175" data-magicpath-path="AutomationBuilder.tsx">
                    <Zap size={20} className="text-primary" data-magicpath-id="176" data-magicpath-path="AutomationBuilder.tsx" />
                  </div>
                  <div data-magicpath-id="177" data-magicpath-path="AutomationBuilder.tsx">
                    <h1 className="text-lg font-semibold text-foreground" data-magicpath-id="178" data-magicpath-path="AutomationBuilder.tsx">Automation Builder</h1>
                    <p className="text-sm text-muted-foreground" data-magicpath-id="179" data-magicpath-path="AutomationBuilder.tsx">Lead Nurturing Workflow</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2" data-magicpath-id="180" data-magicpath-path="AutomationBuilder.tsx">
                  <div className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium" data-magicpath-id="181" data-magicpath-path="AutomationBuilder.tsx">
                    Active
                  </div>
                  <div className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs" data-magicpath-id="182" data-magicpath-path="AutomationBuilder.tsx">
                    4 nodes
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3" data-magicpath-id="183" data-magicpath-path="AutomationBuilder.tsx">
                <button className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="184" data-magicpath-path="AutomationBuilder.tsx">
                  Templates
                </button>
                <button className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="185" data-magicpath-path="AutomationBuilder.tsx">
                  History
                </button>
                <button onClick={onClose} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" data-magicpath-id="186" data-magicpath-path="AutomationBuilder.tsx">
                  <X size={20} data-magicpath-id="187" data-magicpath-path="AutomationBuilder.tsx" />
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden" data-magicpath-id="188" data-magicpath-path="AutomationBuilder.tsx">
              {/* Node Palette */}
              <NodePalette onAddNode={addNode} data-magicpath-id="189" data-magicpath-path="AutomationBuilder.tsx" />

              {/* Canvas */}
              <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-muted/20 to-muted/40" data-magicpath-id="190" data-magicpath-path="AutomationBuilder.tsx">
                {/* Grid Background */}
                {showGrid && <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: `
                        linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                        linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
                      `,
              backgroundSize: `${20 * scale}px ${20 * scale}px`,
              transform: `translate(${canvasOffset.x}px, ${canvasOffset.y}px)`
            }} data-magicpath-id="191" data-magicpath-path="AutomationBuilder.tsx" />}

                {/* Canvas Content */}
                <div ref={canvasRef} className="relative w-full h-full overflow-hidden" style={{
              transform: `translate(${canvasOffset.x}px, ${canvasOffset.y}px)`
            }} data-magicpath-id="192" data-magicpath-path="AutomationBuilder.tsx">
                  {/* Nodes */}
                  {nodes.map(node => <FlowNode key={node.id} node={node} isSelected={selectedNodeId === node.id} onSelect={setSelectedNodeId} onMove={moveNode} onDelete={deleteNode} scale={scale} data-magicpath-id="193" data-magicpath-path="AutomationBuilder.tsx" />)}

                  {/* Connection Lines */}
                  <svg className="absolute inset-0 pointer-events-none" style={{
                zIndex: 1
              }} data-magicpath-id="194" data-magicpath-path="AutomationBuilder.tsx">
                    {/* Example connections */}
                    <defs data-magicpath-id="195" data-magicpath-path="AutomationBuilder.tsx">
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto" data-magicpath-id="196" data-magicpath-path="AutomationBuilder.tsx">
                        <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--primary))" data-magicpath-id="197" data-magicpath-path="AutomationBuilder.tsx" />
                      </marker>
                    </defs>
                    
                    <motion.path initial={{
                  pathLength: 0
                }} animate={{
                  pathLength: 1
                }} transition={{
                  duration: 0.5
                }} d={`M ${(100 + 192) * scale} ${(100 + 48) * scale} Q ${250 * scale} ${(100 + 48) * scale} ${400 * scale} ${(100 + 48) * scale}`} stroke="hsl(var(--primary))" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" data-magicpath-id="198" data-magicpath-path="AutomationBuilder.tsx" />
                    
                    <motion.path initial={{
                  pathLength: 0
                }} animate={{
                  pathLength: 1
                }} transition={{
                  duration: 0.5,
                  delay: 0.2
                }} d={`M ${(400 + 192) * scale} ${(100 + 24) * scale} Q ${650 * scale} ${(100 + 24) * scale} ${700 * scale} ${(50 + 48) * scale}`} stroke="hsl(var(--primary))" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" data-magicpath-id="199" data-magicpath-path="AutomationBuilder.tsx" />
                    
                    <motion.path initial={{
                  pathLength: 0
                }} animate={{
                  pathLength: 1
                }} transition={{
                  duration: 0.5,
                  delay: 0.4
                }} d={`M ${(400 + 192) * scale} ${(100 + 72) * scale} Q ${650 * scale} ${(100 + 72) * scale} ${700 * scale} ${(200 + 48) * scale}`} stroke="hsl(var(--muted-foreground))" strokeWidth="2" fill="none" strokeDasharray="5,5" markerEnd="url(#arrowhead)" data-magicpath-id="200" data-magicpath-path="AutomationBuilder.tsx" />
                  </svg>
                </div>

                {/* Canvas Toolbar */}
                <CanvasToolbar scale={scale} onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} onFitToScreen={handleFitToScreen} onToggleGrid={() => setShowGrid(!showGrid)} showGrid={showGrid} onSave={handleSave} onTest={handleTest} data-magicpath-id="201" data-magicpath-path="AutomationBuilder.tsx" />

                {/* Mini Map */}
                <div className="absolute bottom-4 left-4 w-48 h-32 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-2" data-magicpath-id="202" data-magicpath-path="AutomationBuilder.tsx">
                  <div className="text-xs text-muted-foreground mb-2" data-magicpath-id="203" data-magicpath-path="AutomationBuilder.tsx">Mini Map</div>
                  <div className="relative w-full h-full bg-muted/20 rounded" data-magicpath-id="204" data-magicpath-path="AutomationBuilder.tsx">
                    {nodes.map(node => <div key={node.id} className={`absolute w-3 h-2 rounded-sm ${selectedNodeId === node.id ? 'bg-primary' : 'bg-muted-foreground'}`} style={{
                  left: `${node.position.x / 1000 * 100}%`,
                  top: `${node.position.y / 600 * 100}%`
                }} data-magicpath-id="205" data-magicpath-path="AutomationBuilder.tsx" />)}
                  </div>
                </div>
              </div>

              {/* Property Panel */}
              <PropertyPanel selectedNode={selectedNode} onUpdateNode={updateNode} data-magicpath-id="206" data-magicpath-path="AutomationBuilder.tsx" />
            </div>
          </div>
        </motion.div>}
    </AnimatePresence>;
};