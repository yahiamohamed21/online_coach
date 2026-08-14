"use client";

import { Button, Input } from "@/components/ui";
import { Search, Plus, Filter, MoreVertical, TrendingUp, Users, DollarSign, Calendar } from "lucide-react";

export default function CoachingOverviewPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Platform Overview</h1>
          <p className="text-on-surface-variant text-sm mt-1">High-level metrics and recent activity for your coaching business.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Active Clients", value: "98", trend: "+12%", icon: Users },
          { label: "Monthly Revenue", value: "$4,250", trend: "+8%", icon: DollarSign },
          { label: "Active Programs", value: "45", trend: "+2%", icon: TrendingUp },
          { label: "Upcoming Sessions", value: "12", trend: "This Week", icon: Calendar }
        ].map((stat, i) => (
          <div key={i} className="bg-surface p-6 rounded-2xl border border-white/5 flex flex-col gap-4 relative overflow-hidden group">
            <div className="flex justify-between items-start">
              <span className="text-sm text-on-surface-variant font-label-caps tracking-widest uppercase">{stat.label}</span>
              <stat.icon className="w-5 h-5 text-on-surface-variant/50 group-hover:text-primary-container transition-colors" />
            </div>
            <div className="flex items-end gap-3">
              <span className="text-4xl font-display text-on-surface">{stat.value}</span>
              <span className={`text-sm mb-1 ${stat.trend.startsWith('+') ? 'text-green-400' : 'text-on-surface-variant'}`}>
                {stat.trend}
              </span>
            </div>
            {/* Decorative background element */}
            <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <stat.icon className="w-24 h-24 text-white" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/5">
            <h2 className="font-display text-xl uppercase tracking-wider text-on-surface">Recent Activity</h2>
          </div>
          <div className="p-6 flex-1 flex items-center justify-center min-h-[300px]">
            <p className="text-on-surface-variant">Activity feed will appear here.</p>
          </div>
        </div>

        {/* Revenue Chart Placeholder */}
        <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden flex flex-col">
          <div className="p-6 border-b border-white/5">
            <h2 className="font-display text-xl uppercase tracking-wider text-on-surface">Revenue Overview</h2>
          </div>
          <div className="p-6 flex-1 flex items-center justify-center min-h-[300px]">
            <p className="text-on-surface-variant">Revenue charts will appear here.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
