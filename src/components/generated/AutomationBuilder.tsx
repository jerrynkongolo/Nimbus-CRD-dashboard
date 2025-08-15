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
    icon: <Zap size={16} />,
    borderColor: 'border-emerald-500'
  },
  condition: {
    color: 'from-amber-500 to-orange-600',
    icon: <Filter size={16} />,
    borderColor: 'border-amber-500'
  },
  action: {
    color: 'from-blue-500 to-indigo-600',
    icon: <Play size={16} />,
    borderColor: 'border-blue-500'
  },
  delay: {
    color: 'from-purple-500 to-violet-600',
    icon: <Timer size={16} />,
    borderColor: 'border-purple-500'
  },
  branch: {
    color: 'from-pink-500 to-rose-600',
    icon: <GitBranch size={16} />,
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
  }} className={`w-48 bg-card border-2 rounded-xl shadow-lg cursor-move transition-all duration-200 ${isSelected ? nodeConfig.borderColor : 'border-border'} ${isDragging ? 'shadow-2xl' : ''}`}>
      {/* Node Header */}
      <div className={`bg-gradient-to-r ${nodeConfig.color} p-3 rounded-t-xl`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-white">
            {nodeConfig.icon}
            <span className="font-medium text-sm">{node.type.charAt(0).toUpperCase() + node.type.slice(1)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <button onClick={e => {
            e.stopPropagation();
            // Handle edit
          }} className="p-1 text-white/80 hover:text-white hover:bg-white/20 rounded transition-colors">
              <Edit3 size={12} />
            </button>
            <button onClick={e => {
            e.stopPropagation();
            onDelete(node.id);
          }} className="p-1 text-white/80 hover:text-white hover:bg-white/20 rounded transition-colors">
              <X size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* Node Content */}
      <div className="p-4">
        <h4 className="font-semibold text-foreground text-sm mb-1">{node.title}</h4>
        <p className="text-xs text-muted-foreground mb-3">{node.description}</p>
        
        {/* Node-specific content */}
        {node.type === 'trigger' && <div className="flex items-center space-x-2 text-xs">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-muted-foreground">Active</span>
          </div>}
        
        {node.type === 'condition' && <div className="text-xs text-muted-foreground">
            <div className="flex items-center space-x-1 mb-1">
              <span>If:</span>
              <span className="font-medium text-foreground">Lead Score {'>'} 80</span>
            </div>
            <div className="flex items-center space-x-1">
              <span>Then:</span>
              <ArrowRight size={10} />
            </div>
          </div>}
        
        {node.type === 'delay' && <div className="flex items-center space-x-2 text-xs">
            <Clock size={12} className="text-purple-500" />
            <span className="text-muted-foreground">Wait 2 days</span>
          </div>}
      </div>

      {/* Connection Points */}
      <div className="absolute -right-2 top-1/2 transform -translate-y-1/2">
        <div className="w-4 h-4 bg-background border-2 border-primary rounded-full shadow-sm"></div>
      </div>
      <div className="absolute -left-2 top-1/2 transform -translate-y-1/2">
        <div className="w-4 h-4 bg-background border-2 border-muted rounded-full shadow-sm"></div>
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
    icon: <Zap size={16} />
  }, {
    type: 'condition',
    title: 'Condition',
    description: 'If/then logic',
    icon: <Filter size={16} />
  }, {
    type: 'action',
    title: 'Action',
    description: 'Perform task',
    icon: <Play size={16} />
  }, {
    type: 'delay',
    title: 'Delay',
    description: 'Wait period',
    icon: <Timer size={16} />
  }, {
    type: 'branch',
    title: 'Branch',
    description: 'Split flow',
    icon: <GitBranch size={16} />
  }];
  return <div className="w-64 bg-card/50 backdrop-blur-sm border-r border-border p-4 overflow-y-auto">
      <div className="mb-6">
        <h3 className="font-semibold text-foreground mb-2">Node Types</h3>
        <p className="text-xs text-muted-foreground">Drag to add to canvas</p>
      </div>

      <div className="space-y-3">
        {nodeTypes.map(nodeType => {
        const config = NodeTypeConfig[nodeType.type];
        return <motion.div key={nodeType.type} whileHover={{
          scale: 1.02,
          x: 4
        }} whileTap={{
          scale: 0.98
        }} onClick={() => onAddNode(nodeType.type)} className="p-3 bg-background border border-border rounded-lg cursor-pointer hover:border-primary/50 transition-all duration-200">
              <div className="flex items-center space-x-3">
                <div className={`p-2 bg-gradient-to-r ${config.color} rounded-lg text-white`}>
                  {nodeType.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground text-sm">{nodeType.title}</h4>
                  <p className="text-xs text-muted-foreground">{nodeType.description}</p>
                </div>
              </div>
            </motion.div>;
      })}
      </div>

      <div className="mt-8">
        <h4 className="font-medium text-foreground mb-3 text-sm">Templates</h4>
        <div className="space-y-2">
          {['Lead Nurturing', 'Deal Follow-up', 'Onboarding', 'Re-engagement'].map(template => <button key={template} className="w-full text-left p-2 text-xs text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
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
  return <div className="absolute top-4 right-4 flex items-center space-x-2 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-2 shadow-lg">
      <button onClick={onZoomOut} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" title="Zoom Out">
        <ZoomOut size={16} />
      </button>
      
      <div className="px-2 py-1 text-xs font-medium text-foreground bg-background rounded border">
        {Math.round(scale * 100)}%
      </div>
      
      <button onClick={onZoomIn} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" title="Zoom In">
        <ZoomIn size={16} />
      </button>
      
      <button onClick={onFitToScreen} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" title="Fit to Screen">
        <Maximize size={16} />
      </button>
      
      <div className="w-px h-6 bg-border"></div>
      
      <button onClick={onToggleGrid} className={`p-2 rounded-lg transition-colors ${showGrid ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-accent'}`} title="Toggle Grid">
        <Grid size={16} />
      </button>
      
      <div className="w-px h-6 bg-border"></div>
      
      <button onClick={onTest} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors" title="Test Automation">
        <Play size={16} />
      </button>
      
      <button onClick={onSave} className="px-3 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">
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
    return <div className="w-80 bg-card/50 backdrop-blur-sm border-l border-border p-4">
        <div className="text-center py-8">
          <Settings size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium text-foreground mb-2">No Node Selected</h3>
          <p className="text-sm text-muted-foreground">Select a node to edit its properties</p>
        </div>
      </div>;
  }
  const nodeConfig = NodeTypeConfig[selectedNode.type];
  return <div className="w-80 bg-card/50 backdrop-blur-sm border-l border-border p-4 overflow-y-auto">
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className={`p-2 bg-gradient-to-r ${nodeConfig.color} rounded-lg text-white`}>
            {nodeConfig.icon}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{selectedNode.title}</h3>
            <p className="text-xs text-muted-foreground capitalize">{selectedNode.type} Node</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Basic Properties */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Node Name</label>
          <input type="text" value={selectedNode.title} onChange={e => onUpdateNode(selectedNode.id, {
          title: e.target.value
        })} className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Description</label>
          <textarea value={selectedNode.description} onChange={e => onUpdateNode(selectedNode.id, {
          description: e.target.value
        })} rows={3} className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm resize-none" />
        </div>

        {/* Type-specific Properties */}
        {selectedNode.type === 'trigger' && <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Trigger Type</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm">
                <option>New Lead Created</option>
                <option>Deal Stage Changed</option>
                <option>Email Opened</option>
                <option>Form Submitted</option>
                <option>Score Threshold</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Conditions</label>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-foreground">Lead source is website</span>
                </div>
                <div className="flex items-center space-x-2">
                  <input type="checkbox" className="rounded" />
                  <span className="text-sm text-foreground">Score {'>'} 50</span>
                </div>
              </div>
            </div>
          </div>}

        {selectedNode.type === 'action' && <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Action Type</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm">
                <option>Send Email</option>
                <option>Create Task</option>
                <option>Update Field</option>
                <option>Add to Sequence</option>
                <option>Assign Owner</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Email Template</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm">
                <option>Welcome Email</option>
                <option>Follow-up #1</option>
                <option>Product Demo Invite</option>
                <option>Pricing Information</option>
              </select>
            </div>
          </div>}

        {selectedNode.type === 'delay' && <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Delay Duration</label>
              <div className="flex items-center space-x-2">
                <input type="number" defaultValue="2" className="flex-1 px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" />
                <select className="px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm">
                  <option>Minutes</option>
                  <option>Hours</option>
                  <option>Days</option>
                  <option>Weeks</option>
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Business Hours Only</label>
              <div className="flex items-center space-x-2">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-foreground">Only during business hours</span>
              </div>
            </div>
          </div>}

        {selectedNode.type === 'condition' && <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Condition Field</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm">
                <option>Lead Score</option>
                <option>Company Size</option>
                <option>Industry</option>
                <option>Email Engagement</option>
                <option>Deal Value</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Operator</label>
              <select className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm">
                <option>Greater than</option>
                <option>Less than</option>
                <option>Equals</option>
                <option>Contains</option>
                <option>Is empty</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Value</label>
              <input type="text" placeholder="Enter value..." className="w-full px-3 py-2 bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm" />
            </div>
          </div>}

        {/* Advanced Settings */}
        <div className="pt-4 border-t border-border">
          <h4 className="font-medium text-foreground mb-3">Advanced Settings</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Enable logging</span>
              <input type="checkbox" className="rounded" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Continue on error</span>
              <input type="checkbox" className="rounded" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-foreground">Rate limiting</span>
              <input type="checkbox" className="rounded" />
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
  return <AnimatePresence>
      {isOpen && <motion.div initial={{
      opacity: 0
    }} animate={{
      opacity: 1
    }} exit={{
      opacity: 0
    }} className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50">
          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border bg-card/50 backdrop-blur-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Zap size={20} className="text-primary" />
                  </div>
                  <div>
                    <h1 className="text-lg font-semibold text-foreground">Automation Builder</h1>
                    <p className="text-sm text-muted-foreground">Lead Nurturing Workflow</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-medium">
                    Active
                  </div>
                  <div className="px-2 py-1 bg-muted text-muted-foreground rounded-full text-xs">
                    4 nodes
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <button className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
                  Templates
                </button>
                <button className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
                  History
                </button>
                <button onClick={onClose} className="p-2 text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg transition-colors">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex overflow-hidden">
              {/* Node Palette */}
              <NodePalette onAddNode={addNode} />

              {/* Canvas */}
              <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-muted/20 to-muted/40">
                {/* Grid Background */}
                {showGrid && <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: `
                        linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px),
                        linear-gradient(to bottom, hsl(var(--border)) 1px, transparent 1px)
                      `,
              backgroundSize: `${20 * scale}px ${20 * scale}px`,
              transform: `translate(${canvasOffset.x}px, ${canvasOffset.y}px)`
            }} />}

                {/* Canvas Content */}
                <div ref={canvasRef} className="relative w-full h-full overflow-hidden" style={{
              transform: `translate(${canvasOffset.x}px, ${canvasOffset.y}px)`
            }}>
                  {/* Nodes */}
                  {nodes.map(node => <FlowNode key={node.id} node={node} isSelected={selectedNodeId === node.id} onSelect={setSelectedNodeId} onMove={moveNode} onDelete={deleteNode} scale={scale} />)}

                  {/* Connection Lines */}
                  <svg className="absolute inset-0 pointer-events-none" style={{
                zIndex: 1
              }}>
                    {/* Example connections */}
                    <defs>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--primary))" />
                      </marker>
                    </defs>
                    
                    <motion.path initial={{
                  pathLength: 0
                }} animate={{
                  pathLength: 1
                }} transition={{
                  duration: 0.5
                }} d={`M ${(100 + 192) * scale} ${(100 + 48) * scale} Q ${250 * scale} ${(100 + 48) * scale} ${400 * scale} ${(100 + 48) * scale}`} stroke="hsl(var(--primary))" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                    
                    <motion.path initial={{
                  pathLength: 0
                }} animate={{
                  pathLength: 1
                }} transition={{
                  duration: 0.5,
                  delay: 0.2
                }} d={`M ${(400 + 192) * scale} ${(100 + 24) * scale} Q ${650 * scale} ${(100 + 24) * scale} ${700 * scale} ${(50 + 48) * scale}`} stroke="hsl(var(--primary))" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                    
                    <motion.path initial={{
                  pathLength: 0
                }} animate={{
                  pathLength: 1
                }} transition={{
                  duration: 0.5,
                  delay: 0.4
                }} d={`M ${(400 + 192) * scale} ${(100 + 72) * scale} Q ${650 * scale} ${(100 + 72) * scale} ${700 * scale} ${(200 + 48) * scale}`} stroke="hsl(var(--muted-foreground))" strokeWidth="2" fill="none" strokeDasharray="5,5" markerEnd="url(#arrowhead)" />
                  </svg>
                </div>

                {/* Canvas Toolbar */}
                <CanvasToolbar scale={scale} onZoomIn={handleZoomIn} onZoomOut={handleZoomOut} onFitToScreen={handleFitToScreen} onToggleGrid={() => setShowGrid(!showGrid)} showGrid={showGrid} onSave={handleSave} onTest={handleTest} />

                {/* Mini Map */}
                <div className="absolute bottom-4 left-4 w-48 h-32 bg-card/80 backdrop-blur-sm border border-border rounded-lg p-2">
                  <div className="text-xs text-muted-foreground mb-2">Mini Map</div>
                  <div className="relative w-full h-full bg-muted/20 rounded">
                    {nodes.map(node => <div key={node.id} className={`absolute w-3 h-2 rounded-sm ${selectedNodeId === node.id ? 'bg-primary' : 'bg-muted-foreground'}`} style={{
                  left: `${node.position.x / 1000 * 100}%`,
                  top: `${node.position.y / 600 * 100}%`
                }} />)}
                  </div>
                </div>
              </div>

              {/* Property Panel */}
              <PropertyPanel selectedNode={selectedNode} onUpdateNode={updateNode} />
            </div>
          </div>
        </motion.div>}
    </AnimatePresence>;
};