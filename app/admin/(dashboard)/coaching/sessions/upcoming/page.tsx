"use client";

import { useState } from "react";
import { Button, Input, Modal } from "@/components/ui";
import { Plus, ChevronLeft, ChevronRight, Video, User, Clock } from "lucide-react";
import { toast } from "sonner";

export default function SessionsPage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeView, setActiveView] = useState("Week");
  const timeSlots = ["08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"];
  
  const [events, setEvents] = useState([
    { id: 1, type: "Zoom Check-in", client: "Ahmed Hassan", time: "08:30 - 09:30 AM", col: 1, top: 48, height: 96, color: "primary-container" },
    { id: 2, type: "Onboarding Call", client: "New Client", time: "10:00 - 10:30 AM", col: 3, top: 240, height: 48, color: "amber-500" }
  ]);
  
  const [newClient, setNewClient] = useState("");
  const [newType, setNewType] = useState("Zoom Check-in");

  const handleCreate = () => {
    if (!newClient) return;
    const newEvt = {
      id: Date.now(),
      type: newType,
      client: newClient,
      time: "12:00 - 01:00 PM", // Dummy time
      col: 2, // Dummy day (Wednesday)
      top: 432,
      height: 96,
      color: newType.includes("Onboarding") ? "amber-500" : "primary-container"
    };
    setEvents([...events, newEvt]);
    setIsAddModalOpen(false);
    setNewClient("");
    toast.success("Session scheduled successfully!");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Sessions & Calendar</h1>
          <p className="text-on-surface-variant text-sm mt-1">Manage your 1-on-1 calls, check-ins, and schedule.</p>
        </div>
        <Button className="flex items-center gap-2 whitespace-nowrap" onClick={() => setIsAddModalOpen(true)}>
          <Plus className="w-4 h-4" />
          <span>New Session</span>
        </Button>
      </div>

      <div className="bg-surface rounded-3xl border border-white/5 overflow-hidden flex flex-col h-[calc(100vh-14rem)] min-h-[600px]">
        <div className="p-4 border-b border-white/5 bg-surface-container-low flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h2 className="font-display text-xl text-on-surface w-48">October 2026</h2>
            <div className="flex items-center gap-1">
              <button className="p-1.5 rounded-lg border border-white/10 text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-colors">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button className="px-3 py-1.5 rounded-lg border border-white/10 text-sm font-medium text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-colors">
                Today
              </button>
              <button className="p-1.5 rounded-lg border border-white/10 text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-colors">
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="flex bg-surface-container-high rounded-lg p-1">
            {['Day', 'Week', 'Month'].map((view) => (
              <button 
                key={view} 
                onClick={() => setActiveView(view)}
                className={`px-4 py-1.5 text-sm font-label-caps tracking-widest uppercase rounded-md transition-colors ${activeView === view ? 'bg-primary-container text-on-primary-container shadow-sm' : 'text-on-surface-variant hover:text-on-surface'}`}
              >
                {view}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          <div className="w-24 shrink-0 border-r border-white/5 bg-surface-container-low/30 overflow-y-auto custom-scrollbar pt-12 pb-12">
            {timeSlots.map((time, i) => (
              <div key={i} className="h-24 relative pr-3">
                <span className="absolute -top-2.5 right-3 text-xs font-label-caps tracking-widest text-on-surface-variant">{time}</span>
              </div>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto overflow-x-hidden relative custom-scrollbar bg-surface/30">
            <div className={`grid absolute top-0 inset-x-0 h-12 bg-surface/80 backdrop-blur-md z-10 border-b border-white/5 ${activeView === 'Day' ? 'grid-cols-1' : 'grid-cols-5'}`}>
              {[
                { day: "Mon", date: "24", active: false },
                { day: "Tue", date: "25", active: true },
                { day: "Wed", date: "26", active: false },
                { day: "Thu", date: "27", active: false },
                { day: "Fri", date: "28", active: false },
              ].filter((_, i) => activeView === 'Day' ? i === 1 : true).map((d, i) => (
                <div key={i} className={`flex flex-col items-center justify-center border-l border-white/5 first:border-0 ${d.active ? 'text-primary-container' : 'text-on-surface-variant'}`}>
                  <span className="text-xs uppercase font-label-caps tracking-widest">{d.day}</span>
                  <span className={`text-lg font-display ${d.active ? 'font-bold' : ''}`}>{d.date}</span>
                </div>
              ))}
            </div>

            <div className={`grid mt-12 relative ${activeView === 'Day' ? 'grid-cols-1' : 'grid-cols-5'}`}>
              {(activeView === 'Day' ? [1] : [0, 1, 2, 3, 4]).map(col => (
                <div key={col} className="relative border-l border-white/5 first:border-0 min-h-[960px]">
                  {timeSlots.map((_, i) => (
                    <div 
                      key={i} 
                      className="h-24 border-b border-white/5 border-dashed w-full hover:bg-white/[0.02] cursor-pointer transition-colors"
                      onClick={() => setIsAddModalOpen(true)}
                      title="Click to add session here"
                    ></div>
                  ))}
                  
                  {events.filter(e => e.col === col).map(e => (
                    <div 
                      key={e.id}
                      className={`absolute left-2 right-2 rounded-xl p-3 flex flex-col gap-1 transition-colors cursor-pointer group shadow-lg`}
                      style={{ 
                        top: `${e.top}px`, 
                        height: `${e.height}px`,
                        backgroundColor: `var(--color-${e.color}-translucent, rgba(200,200,200,0.1))`,
                        borderColor: `var(--color-${e.color}-border, rgba(200,200,200,0.3))`,
                        borderWidth: '1px'
                      }}
                      onClick={(evt) => {
                        evt.stopPropagation();
                        // Open edit modal or something, but we'll just alert for now
                        alert(`Session with ${e.client} at ${e.time}`);
                      }}
                    >
                      <div className={`flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider mb-1 text-${e.color}`}>
                        <Video className="w-3.5 h-3.5" />
                        {e.type}
                      </div>
                      <div className="font-medium text-on-surface text-sm flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-on-surface-variant" />
                        {e.client}
                      </div>
                      <div className="text-xs text-on-surface-variant flex items-center gap-1.5 mt-auto">
                        <Clock className="w-3 h-3" />
                        {e.time}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
              
              <div className="absolute top-[160px] left-0 right-0 z-0 pointer-events-none flex items-center">
                <div className="w-full h-px bg-red-500/50 relative">
                  <div className="absolute -left-1.5 -top-1.5 w-3 h-3 rounded-full bg-red-500"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Schedule Session"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button onClick={handleCreate}>Save Session</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input 
            label="Client Name" 
            placeholder="e.g. John Doe" 
            value={newClient}
            onChange={e => setNewClient(e.target.value)}
          />
          <div className="w-full">
            <label className="block text-sm font-label-caps uppercase tracking-widest text-on-surface-variant mb-2">Session Type</label>
            <select 
              className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 text-on-surface focus:outline-none"
              value={newType}
              onChange={e => setNewType(e.target.value)}
            >
              <option value="Zoom Check-in">Zoom Check-in</option>
              <option value="Onboarding Call">Onboarding Call</option>
              <option value="Consultation">Consultation</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
