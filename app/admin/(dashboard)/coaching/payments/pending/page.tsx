"use client";

import { useState } from "react";
import { Button, Input, Modal } from "@/components/ui";
import { Search, Check, X, FileText, ExternalLink } from "lucide-react";
import { toast } from "sonner";

const INITIAL_PAYMENTS = [
  { id: "PAY-9381", client: "Ahmed Hassan", amount: "$199", date: "Oct 1, 2026", method: "Bank Transfer", status: "pending" },
  { id: "PAY-9382", client: "Omar Kamal", amount: "$99", date: "Oct 2, 2026", method: "Vodafone Cash", status: "pending" },
  { id: "PAY-9383", client: "Laila Youssef", amount: "$499", date: "Oct 2, 2026", method: "Western Union", status: "pending" },
];

export default function PendingPaymentsPage() {
  const [payments, setPayments] = useState(INITIAL_PAYMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedReceipt, setSelectedReceipt] = useState<any>(null);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);

  const filteredPayments = payments.filter(p => 
    p.client.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAction = (id: string, action: 'approve' | 'reject') => {
    setPayments(payments.filter(p => p.id !== id));
    if (action === 'approve') {
      toast.success(`Payment ${id} approved successfully!`);
    } else {
      toast.info(`Payment ${id} has been rejected.`);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Pending Payments</h1>
          <p className="text-on-surface-variant text-sm mt-1">Review and approve manual payment transfers.</p>
        </div>
        <div className="bg-amber-500/10 text-amber-400 px-4 py-2 rounded-lg font-medium text-sm border border-amber-500/20">
          {payments.length} Pending Reviews
        </div>
      </div>

      <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-white/5 bg-white/[0.01]">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input 
              type="text"
              placeholder="Search by client or receipt ID..."
              className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container transition-colors"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="overflow-x-auto min-h-[300px]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Receipt ID</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Client</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Amount</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Method</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Date</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-on-surface-variant" />
                      <span className="font-mono text-sm text-on-surface">{payment.id}</span>
                    </div>
                  </td>
                  <td className="p-4 text-on-surface font-medium">{payment.client}</td>
                  <td className="p-4 text-primary-container font-medium">{payment.amount}</td>
                  <td className="p-4 text-sm text-on-surface-variant">{payment.method}</td>
                  <td className="p-4 text-sm text-on-surface-variant">{payment.date}</td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button 
                        onClick={() => {
                          setSelectedReceipt(payment);
                          setIsReceiptModalOpen(true);
                        }}
                        className="p-2 bg-surface-container-low rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-white/5 transition-colors" 
                        title="View Receipt"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleAction(payment.id, 'approve')}
                        className="p-2 bg-green-500/10 rounded-lg text-green-400 hover:bg-green-500/20 transition-colors" 
                        title="Approve"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleAction(payment.id, 'reject')}
                        className="p-2 bg-error/10 rounded-lg text-error hover:bg-error/20 transition-colors" 
                        title="Reject"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredPayments.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-on-surface-variant">
                    No pending payments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Screenshot Modal */}
      <Modal
        isOpen={isReceiptModalOpen}
        onClose={() => setIsReceiptModalOpen(false)}
        title={`Payment Receipt: ${selectedReceipt?.id || ''}`}
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsReceiptModalOpen(false)}>Close</Button>
            <Button 
              onClick={() => {
                if (selectedReceipt) handleAction(selectedReceipt.id, 'approve');
                setIsReceiptModalOpen(false);
              }}
              className="bg-green-500 hover:bg-green-600 text-black border-none"
            >
              Approve Payment
            </Button>
          </div>
        }
      >
        <div className="space-y-4">
          <div className="flex justify-between items-center text-sm text-on-surface-variant mb-4">
            <span>Client: <strong className="text-on-surface">{selectedReceipt?.client}</strong></span>
            <span>Amount: <strong className="text-primary-container">{selectedReceipt?.amount}</strong></span>
            <span>Method: <strong className="text-on-surface">{selectedReceipt?.method}</strong></span>
          </div>
          
          <div className="w-full aspect-[3/4] bg-surface-container-low border border-white/10 rounded-xl overflow-hidden flex flex-col items-center justify-center relative group">
            {/* Dummy image representation */}
            <div className="absolute inset-0 bg-gradient-to-br from-surface-container-low to-surface-container-high opacity-50"></div>
            <FileText className="w-16 h-16 text-on-surface-variant mb-4 opacity-50" />
            <p className="text-on-surface-variant font-medium text-sm">Receipt Image Preview</p>
            <p className="text-on-surface-variant/50 text-xs mt-1">Uploaded on {selectedReceipt?.date}</p>
            
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
              <Button variant="secondary" className="gap-2">
                <ExternalLink className="w-4 h-4" /> Open Full Image
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
