"use client";

import { Button } from "@/components/ui";
import { ArrowLeft, User, Mail, Activity, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ClientProfilePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  
  return (
    <div className="space-y-8">
      {/* Back & Header */}
      <div>
        <button 
          onClick={() => router.push('/admin/coaching/clients')}
          className="flex items-center gap-2 text-sm text-on-surface-variant hover:text-primary-container transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Directory
        </button>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-container font-display text-2xl">
              C
            </div>
            <div>
              <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Client #{params.id}</h1>
              <p className="text-on-surface-variant mt-1 flex items-center gap-2">
                <span className="bg-green-500/10 text-green-400 px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider">Active</span>
                <span>client@example.com</span>
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" className="flex items-center gap-2" onClick={() => router.push(`/admin/coaching/messages/clients?user=${params.id}`)}>
              <Mail className="w-4 h-4" /> Message
            </Button>
            <Button className="flex items-center gap-2">
              <Activity className="w-4 h-4" /> Log Session
            </Button>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Col - Details */}
        <div className="space-y-6">
          <div className="bg-surface p-6 rounded-2xl border border-white/5">
            <h3 className="font-label-caps tracking-widest uppercase text-on-surface-variant text-sm mb-4">Program Details</h3>
            <div className="space-y-4">
              <div>
                <span className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1">Current Plan</span>
                <span className="text-on-surface font-medium">12-Week Transformation</span>
              </div>
              <div>
                <span className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1">Start Date</span>
                <span className="text-on-surface flex items-center gap-2"><Calendar className="w-4 h-4 text-on-surface-variant" /> Oct 1, 2026</span>
              </div>
              <div>
                <span className="block text-xs text-on-surface-variant uppercase tracking-wider mb-1">Check-in Day</span>
                <span className="text-on-surface">Friday</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Col - Progress */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-surface p-6 rounded-2xl border border-white/5 min-h-[400px] flex flex-col">
            <h3 className="font-label-caps tracking-widest uppercase text-on-surface-variant text-sm mb-6 flex items-center gap-2">
              <Activity className="w-4 h-4" /> Recent Progress
            </h3>
            
            <div className="flex-1 flex items-center justify-center border border-white/5 border-dashed rounded-xl bg-white/[0.01]">
              <div className="text-center">
                <p className="text-on-surface-variant">Progress charts will appear here.</p>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
}
