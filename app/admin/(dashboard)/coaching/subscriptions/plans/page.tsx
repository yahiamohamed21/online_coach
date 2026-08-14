"use client";

import { useState } from "react";
import { Button, Input, Modal } from "@/components/ui";
import { Plus, Check, Star, Settings, Users, CreditCard, Shield } from "lucide-react";
import { toast } from "sonner";

export default function SubscriptionsPlansPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [plans, setPlans] = useState([
    { id: 1, name: "Basic Coaching", price: "99", duration: "month", subs: 45, icon: Shield, color: "text-green-400", bg: "bg-green-500/20", popular: false, features: ["Custom Workout Plan", "Weekly Check-ins", "Email Support"] },
    { id: 2, name: "Pro Coaching", price: "199", duration: "month", subs: 82, icon: CreditCard, color: "text-primary-container", bg: "bg-primary-container/20", popular: true, features: ["Everything in Basic", "Custom Nutrition Plan", "24/7 WhatsApp Support", "Monthly Video Call"] },
    { id: 3, name: "Elite Mentorship", price: "499", duration: "3 months", subs: 12, icon: Settings, color: "text-amber-400", bg: "bg-amber-500/20", popular: false, features: ["Everything in Pro", "Weekly Video Calls", "Priority Support", "Supplement Guidance"] }
  ]);
  
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newDuration, setNewDuration] = useState("month");
  const [newFeatures, setNewFeatures] = useState("");
  const [editingPlanId, setEditingPlanId] = useState<number | null>(null);

  const openAddModal = () => {
    setEditingPlanId(null);
    setNewName("");
    setNewPrice("");
    setNewDuration("month");
    setNewFeatures("");
    setIsAddModalOpen(true);
  };

  const handleEditClick = (plan: any) => {
    setEditingPlanId(plan.id);
    setNewName(plan.name);
    setNewPrice(plan.price);
    setNewDuration(plan.duration);
    setNewFeatures(plan.features.join('\n'));
    setIsAddModalOpen(true);
  };

  const handleSave = () => {
    if (!newName || !newPrice) return;
    
    // Parse features from multiline string
    const featuresList = newFeatures.split('\n').filter(f => f.trim() !== '');
    
    if (editingPlanId) {
      setPlans(plans.map(p => p.id === editingPlanId ? {
        ...p,
        name: newName,
        price: newPrice,
        duration: newDuration,
        features: featuresList.length > 0 ? featuresList : ["Standard Features"]
      } : p));
    } else {
      const newPlan = {
        id: Date.now(),
        name: newName,
        price: newPrice,
        duration: newDuration,
        subs: 0,
        icon: CreditCard,
        color: "text-on-surface",
        bg: "bg-white/10",
        popular: false,
        features: featuresList.length > 0 ? featuresList : ["Standard Features"]
      };
      setPlans([...plans, newPlan]);
    }
    
    setIsAddModalOpen(false);
    toast.success(editingPlanId ? "Plan updated successfully!" : "Plan created successfully!");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Subscription Plans</h1>
          <p className="text-on-surface-variant text-sm mt-1">Manage your coaching tiers, pricing, and included features.</p>
        </div>
        <Button className="flex items-center gap-2 whitespace-nowrap" onClick={openAddModal}>
          <Plus className="w-4 h-4" />
          <span>Create New Plan</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <div key={plan.id} className={`bg-surface rounded-3xl overflow-hidden flex flex-col transition-colors ${plan.popular ? 'border-2 border-primary-container transform lg:-translate-y-4 shadow-2xl shadow-primary-container/10' : 'border border-white/5 hover:border-white/10 group'}`}>
            {plan.popular && (
              <>
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-primary-container to-transparent"></div>
                <div className="absolute top-4 right-4 bg-primary-container text-on-primary-fixed px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase flex items-center gap-1 z-10">
                  <Star className="w-3 h-3" /> Most Popular
                </div>
              </>
            )}
            
            <div className="p-8 border-b border-white/5 flex flex-col items-center text-center relative overflow-hidden">
              <plan.icon className={`w-12 h-12 ${plan.color} opacity-50 mb-4`} />
              <h3 className="font-display text-xl md:text-2xl uppercase tracking-wider text-on-surface mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className={`text-4xl md:text-5xl font-display ${plan.popular ? 'text-primary-container' : 'text-on-surface'}`}>${plan.price}</span>
                <span className="text-sm text-on-surface-variant">/{plan.duration}</span>
              </div>
            </div>
            
            <div className="p-8 flex-1 flex flex-col bg-surface-container-low/30">
              <div className={`mb-8 flex items-center justify-between px-4 py-2 rounded-lg ${plan.popular ? 'bg-primary-container/5 border border-primary-container/10' : 'bg-surface-container-low'}`}>
                <div className={`flex items-center gap-2 text-sm ${plan.popular ? 'text-primary-container' : 'text-on-surface-variant'}`}>
                  <Users className="w-4 h-4" />
                  <span>Active Subs:</span>
                </div>
                <span className={`font-semibold ${plan.popular ? 'text-primary-container' : 'text-on-surface'}`}>{plan.subs}</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-on-surface">
                    <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${plan.bg}`}>
                      <Check className={`w-2.5 h-2.5 ${plan.color}`} />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={plan.popular ? 'primary' : 'secondary'} 
                className="w-full"
                onClick={() => handleEditClick(plan)}
              >
                Edit Plan
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title={editingPlanId ? "Edit Plan" : "Create New Plan"}
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button onClick={handleSave}>Save Plan</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input 
            label="Plan Name" 
            placeholder="e.g. Group Coaching" 
            value={newName}
            onChange={e => setNewName(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input 
              label="Price ($)" 
              type="number"
              placeholder="e.g. 49" 
              value={newPrice}
              onChange={e => setNewPrice(e.target.value)}
            />
            <div className="w-full">
              <label className="block text-sm font-label-caps uppercase tracking-widest text-on-surface-variant mb-2">Duration</label>
              <select 
                className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-2 text-on-surface focus:outline-none"
                style={{ height: "42px" }}
                value={newDuration}
                onChange={e => setNewDuration(e.target.value)}
              >
                <option value="week">Per Week</option>
                <option value="month">Per Month</option>
                <option value="3 months">Per 3 Months</option>
                <option value="6 months">Per 6 Months</option>
                <option value="year">Per Year</option>
              </select>
            </div>
          </div>
          <div className="w-full">
            <label className="block text-sm font-label-caps uppercase tracking-widest text-on-surface-variant mb-2">
              Features (One per line)
            </label>
            <textarea
              className="w-full bg-surface-container-low border border-white/10 rounded-lg p-4 text-on-surface focus:outline-none min-h-[120px] custom-scrollbar"
              placeholder="Custom Workout Plan&#10;Weekly Check-ins&#10;Email Support"
              value={newFeatures}
              onChange={e => setNewFeatures(e.target.value)}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
}
