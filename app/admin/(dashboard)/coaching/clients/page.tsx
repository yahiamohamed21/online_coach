"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Modal } from "@/components/ui";
import { Search, Plus, Filter, Mail, Activity, Eye } from "lucide-react";
import { toast } from "sonner";

const INITIAL_CLIENTS = [
  { id: 1, name: "Ahmed Hassan", email: "ahmed@example.com", program: "12-Week Transformation", date: "Oct 1, 2026", status: "Active" },
  { id: 2, name: "Sarah Ali", email: "sarah@example.com", program: "Monthly Nutrition", date: "Sep 15, 2026", status: "Active" },
  { id: 3, name: "Omar Kamal", email: "omar@example.com", program: "None", date: "N/A", status: "Pending" },
  { id: 4, name: "Laila Youssef", email: "laila@example.com", program: "Hypertrophy Phase 1", date: "Aug 10, 2026", status: "Inactive" },
];

export default function ClientsPage() {
  const router = useRouter();
  const [clients, setClients] = useState(INITIAL_CLIENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // New Client Form State
  const [newClientName, setNewClientName] = useState("");
  const [newClientEmail, setNewClientEmail] = useState("");
  const [newClientPassword, setNewClientPassword] = useState("");
  const [newClientGoal, setNewClientGoal] = useState("Muscle Gain");
  const [newClientProgram, setNewClientProgram] = useState("None");

  const filteredClients = clients.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.program.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || c.status.toLowerCase() === statusFilter.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const handleAddClient = () => {
    if (!newClientName || !newClientEmail || !newClientPassword) return;
    
    const newClient = {
      id: clients.length + 1,
      name: newClientName,
      email: newClientEmail,
      program: newClientProgram,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: "Active"
    };
    
    setClients([newClient, ...clients]);
    setIsAddModalOpen(false);
    setNewClientName("");
    setNewClientEmail("");
    setNewClientPassword("");
    setNewClientGoal("Muscle Gain");
    setNewClientProgram("None");
    toast.success("Client account created successfully!");
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Clients Directory</h1>
          <p className="text-on-surface-variant text-sm mt-1">Manage all your active and past clients, track their progress, and view profiles.</p>
        </div>
        <Button 
          className="flex items-center gap-2 whitespace-nowrap"
          onClick={() => setIsAddModalOpen(true)}
        >
          <Plus className="w-4 h-4" />
          <span>Add New Client</span>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total Clients", value: clients.length.toString(), trend: "+12 this month", isPositive: true },
          { label: "Active Programs", value: clients.filter(c => c.status === 'Active').length.toString(), trend: "80% engagement", isPositive: true },
          { label: "Pending Invites", value: clients.filter(c => c.status === 'Pending').length.toString(), trend: "Needs attention", isPositive: false }
        ].map((stat, i) => (
          <div key={i} className="bg-surface p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
            <span className="text-sm text-on-surface-variant font-label-caps tracking-widest uppercase">{stat.label}</span>
            <div className="flex items-end gap-3">
              <span className="text-4xl font-display text-on-surface">{stat.value}</span>
              <span className={`text-sm mb-1 ${stat.isPositive ? 'text-green-400' : 'text-amber-400'}`}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/[0.01]">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input 
              type="text"
              placeholder="Search clients by name, email, or program..."
              className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <select 
              className="bg-surface-container-low border border-white/10 rounded-lg px-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container appearance-none transition-colors cursor-pointer w-full sm:w-auto"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
            <Button variant="secondary" className="flex items-center gap-2">
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">More Filters</span>
            </Button>
          </div>
        </div>

        {/* Clients Table */}
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Client Info</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Active Program</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Start Date</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Status</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredClients.length > 0 ? filteredClients.map((client) => (
                <tr key={client.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-container font-display text-lg">
                        {client.name.charAt(0)}
                      </div>
                      <div>
                        <div className="text-on-surface font-medium">{client.name}</div>
                        <div className="text-on-surface-variant text-xs">{client.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-on-surface">{client.program}</span>
                  </td>
                  <td className="p-4 text-sm text-on-surface-variant">
                    {client.date}
                  </td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs tracking-wider uppercase font-medium ${
                      client.status === 'Active' ? 'bg-green-500/10 text-green-400' :
                      client.status === 'Pending' ? 'bg-amber-500/10 text-amber-400' :
                      'bg-white/5 text-on-surface-variant'
                    }`}>
                      {client.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => router.push(`/admin/coaching/clients/${client.id}`)}
                        className="p-2 bg-surface-container-low rounded-lg text-on-surface-variant hover:text-primary-container hover:bg-white/5 transition-colors" 
                        title="View Profile"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => router.push(`/admin/coaching/messages/clients?user=${client.id}`)}
                        className="p-2 bg-surface-container-low rounded-lg text-on-surface-variant hover:text-primary-container hover:bg-white/5 transition-colors" 
                        title="Message Client"
                      >
                        <Mail className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => router.push(`/admin/coaching/clients/${client.id}?tab=progress`)}
                        className="p-2 bg-surface-container-low rounded-lg text-on-surface-variant hover:text-primary-container hover:bg-white/5 transition-colors" 
                        title="View Progress"
                      >
                        <Activity className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-on-surface-variant">
                    No clients found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 flex items-center justify-between text-sm text-on-surface-variant bg-white/[0.01]">
          <span>Showing {filteredClients.length > 0 ? 1 : 0} to {filteredClients.length} of {clients.length} clients</span>
          <div className="flex gap-2">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1 rounded border border-white/10 hover:bg-white/5 transition-colors disabled:opacity-50"
            >
              Prev
            </button>
            <button className="px-3 py-1 rounded bg-primary-container text-on-primary-container font-medium">{currentPage}</button>
            <button 
              onClick={() => setCurrentPage(p => p + 1)}
              disabled={filteredClients.length < 10}
              className="px-3 py-1 rounded border border-white/10 hover:bg-white/5 transition-colors disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Add Client Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Client"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button onClick={handleAddClient} disabled={!newClientName || !newClientEmail || !newClientPassword}>Save & Create Account</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input 
            label="Full Name" 
            placeholder="John Doe" 
            value={newClientName}
            onChange={(e) => setNewClientName(e.target.value)}
          />
          <Input 
            label="Email Address" 
            type="email" 
            placeholder="john@example.com" 
            value={newClientEmail}
            onChange={(e) => setNewClientEmail(e.target.value)}
          />
          <Input 
            label="Client Login Password" 
            type="password" 
            placeholder="Create a temporary password" 
            value={newClientPassword}
            onChange={(e) => setNewClientPassword(e.target.value)}
          />
          
          <div className="w-full">
            <label className="block text-sm font-label-caps uppercase tracking-widest text-on-surface-variant mb-2">
              Subscription Goal
            </label>
            <select 
              className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 text-sm text-on-surface focus:outline-none focus:border-primary-container appearance-none transition-colors"
              value={newClientGoal}
              onChange={(e) => setNewClientGoal(e.target.value)}
            >
              <option value="Muscle Gain">Muscle Gain (Hypertrophy)</option>
              <option value="Fat Loss">Fat Loss & Toning</option>
              <option value="Strength">Strength & Powerlifting</option>
              <option value="General Health">General Health & Longevity</option>
              <option value="Rehab">Injury Rehabilitation</option>
            </select>
          </div>

          <div className="w-full">
            <label className="block text-sm font-label-caps uppercase tracking-widest text-on-surface-variant mb-2">
              Initial Program
            </label>
            <select 
              className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 text-sm text-on-surface focus:outline-none focus:border-primary-container appearance-none transition-colors"
              value={newClientProgram}
              onChange={(e) => setNewClientProgram(e.target.value)}
            >
              <option value="None">None (Assign Later)</option>
              <option value="12-Week Transformation">12-Week Transformation</option>
              <option value="Monthly Nutrition">Monthly Nutrition</option>
              <option value="Hypertrophy Phase 1">Hypertrophy Phase 1</option>
            </select>
          </div>
        </div>
      </Modal>
    </div>
  );
}
