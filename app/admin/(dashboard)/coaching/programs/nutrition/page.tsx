"use client";

import { useState } from "react";
import { Button, Input, Modal } from "@/components/ui";
import { Search, Plus, Filter, FileText, UploadCloud, Download, Lock, Unlock, Users, Trash2 } from "lucide-react";

const INITIAL_PLANS = [
  { id: 1, title: "Fat Loss Carb Cycling", type: "PDF Document", size: "2.4 MB", clients: 45, date: "Oct 1, 2026" },
  { id: 2, title: "Vegan Muscle Builder", type: "Excel Sheet", size: "1.1 MB", clients: 12, date: "Sep 28, 2026" },
  { id: 3, title: "PCOS Friendly Diet", type: "PDF Document", size: "3.5 MB", clients: 8, date: "Aug 15, 2026" },
  { id: 4, title: "Keto Quickstart Guide", type: "PDF Document", size: "1.8 MB", clients: 120, date: "Jul 10, 2026" },
];

export default function NutritionProgramsPage() {
  const [plans, setPlans] = useState(INITIAL_PLANS);
  const [searchQuery, setSearchQuery] = useState("");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newType, setNewType] = useState("PDF Document");

  const filteredPlans = plans.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()));

  const handleDelete = (id: number) => {
    setPlans(plans.filter(p => p.id !== id));
  };

  const handleUpload = () => {
    if (!newTitle) return;
    const newPlan = {
      id: Date.now(),
      title: newTitle,
      type: newType,
      size: "0 MB", // Simulated
      clients: 0,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };
    setPlans([newPlan, ...plans]);
    setIsUploadModalOpen(false);
    setNewTitle("");
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Nutrition Plans</h1>
          <p className="text-on-surface-variant text-sm mt-1">Upload diet files and manage which clients have access to them.</p>
        </div>
        <Button className="flex items-center gap-2 whitespace-nowrap" onClick={() => setIsUploadModalOpen(true)}>
          <UploadCloud className="w-4 h-4" />
          <span>Upload Diet Plan</span>
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-surface p-4 rounded-2xl border border-white/5">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
          <input
            type="text"
            placeholder="Search plans by name..."
            className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container transition-colors"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button variant="secondary" className="flex items-center gap-2">
          <Filter className="w-4 h-4" />
          <span>Filters</span>
        </Button>
      </div>

      {/* Plans List */}
      <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden">
        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">File Name</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Type & Size</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Granted Access</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Upload Date</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPlans.length > 0 ? filteredPlans.map((plan) => (
                <tr key={plan.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center text-primary-container">
                        <FileText className="w-5 h-5" />
                      </div>
                      <span className="text-on-surface font-medium">{plan.title}</span>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm text-on-surface">{plan.type}</div>
                    <div className="text-xs text-on-surface-variant">{plan.size}</div>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2 text-sm text-on-surface">
                      <Users className="w-4 h-4 text-on-surface-variant" />
                      {plan.clients} Clients
                    </div>
                  </td>
                  <td className="p-4 text-sm text-on-surface-variant">
                    {plan.date}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="secondary" className="px-3 py-1.5 h-auto text-xs" title="Manage Access">
                        <Lock className="w-3.5 h-3.5 mr-1.5" /> Access
                      </Button>
                      <button className="p-2 bg-surface-container-low rounded-lg text-on-surface-variant hover:text-primary-container hover:bg-white/5 transition-colors" title="Download">
                        <Download className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(plan.id)} className="p-2 bg-surface-container-low rounded-lg text-on-surface-variant hover:text-error hover:bg-white/5 transition-colors" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-on-surface-variant">
                    No nutrition plans found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Nutrition Plan"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsUploadModalOpen(false)}>Cancel</Button>
            <Button onClick={handleUpload} disabled={!newTitle}>Upload File</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input
            label="Plan Title"
            placeholder="e.g. Keto Quickstart Guide"
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
          />
          <div className="w-full">
            <label className="block text-sm font-label-caps uppercase tracking-widest text-on-surface-variant mb-2">File Type</label>
            <select
              className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 text-on-surface focus:outline-none"
              value={newType}
              onChange={e => setNewType(e.target.value)}
            >
              <option value="PDF Document">PDF Document</option>
              <option value="Excel Sheet">Excel Sheet</option>
              <option value="Word Document">Word Document</option>
            </select>
          </div>

          <div className="border-2 border-dashed border-white/10 rounded-xl p-8 flex flex-col items-center justify-center text-center text-on-surface-variant hover:border-primary-container hover:bg-white/5 transition-colors cursor-pointer mt-4">
            <UploadCloud className="w-8 h-8 mb-2" />
            <p>Click to browse or drag file here</p>
            <p className="text-xs mt-2 opacity-50">Supports PDF, XLSX, DOCX up to 10MB</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
