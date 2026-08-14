"use client";

import { useState } from "react";
import { Button } from "@/components/ui";
import { Download, Calendar, Users, Activity, Target, TrendingUp } from "lucide-react";

export default function ClientAnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30days");

  // Simulated data based on time range
  const getStats = () => {
    switch (timeRange) {
      case "today": return { active: "125", ret: "8.5 Mo", comp: "81%", check: "98%" };
      case "7days": return { active: "128", ret: "8.6 Mo", comp: "83%", check: "96%" };
      case "this_month": return { active: "135", ret: "8.9 Mo", comp: "85%", check: "92%" };
      case "year": return { active: "250", ret: "11.2 Mo", comp: "78%", check: "88%" };
      default: return { active: "124", ret: "8.5 Mo", comp: "82%", check: "94%" }; // 30days
    }
  };
  
  const stats = getStats();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Client Analytics</h1>
          <p className="text-on-surface-variant text-sm mt-1">Track client retention, engagement, and overall progress.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <select 
              className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container appearance-none transition-colors cursor-pointer"
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
            >
              <option value="today">Today</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="this_month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
          <Button variant="secondary" className="flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Active Clients", value: stats.active, trend: "+12", icon: Users },
          { label: "Avg. Retention", value: stats.ret, trend: "+1.2", icon: Calendar },
          { label: "Completion Rate", value: stats.comp, trend: "+5%", icon: Target },
          { label: "Check-in Rate", value: stats.check, trend: "Top 10%", icon: Activity }
        ].map((stat, i) => (
          <div key={i} className="bg-surface p-6 rounded-2xl border border-white/5 flex flex-col gap-4 relative overflow-hidden group transition-all hover:bg-white/[0.02]">
            <div className="flex justify-between items-start">
              <span className="text-sm text-on-surface-variant font-label-caps tracking-widest uppercase">{stat.label}</span>
              <stat.icon className="w-5 h-5 text-primary-container/70" />
            </div>
            <div className="flex items-end gap-3 z-10">
              <span className="text-4xl font-display text-on-surface">{stat.value}</span>
              <span className="text-sm mb-1 text-green-400">
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface rounded-2xl border border-white/5 p-6 flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-display text-xl uppercase tracking-wider text-on-surface">Client Growth</h2>
            <select className="bg-transparent text-sm text-on-surface-variant border-none focus:outline-none cursor-pointer">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="flex-1 border border-white/5 border-dashed rounded-xl flex items-center justify-center relative overflow-hidden bg-white/[0.01]">
            <TrendingUp className="w-16 h-16 text-primary-container/20 absolute" />
            <span className="text-on-surface-variant text-sm font-label-caps tracking-widest uppercase z-10">Chart Placeholder</span>
          </div>
        </div>

        <div className="bg-surface rounded-2xl border border-white/5 p-6 flex flex-col h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h2 className="font-display text-xl uppercase tracking-wider text-on-surface">Program Distribution</h2>
          </div>
          <div className="flex-1 border border-white/5 border-dashed rounded-xl flex flex-col items-center justify-center relative overflow-hidden bg-white/[0.01]">
            <div className="w-32 h-32 rounded-full border-[16px] border-surface-container-high relative mb-6">
              <div className="absolute inset-0 rounded-full border-[16px] border-primary-container border-t-transparent border-r-transparent rotate-45 transition-transform hover:rotate-90"></div>
              <div className="absolute inset-0 rounded-full border-[16px] border-amber-400 border-l-transparent border-b-transparent -rotate-12 transition-transform hover:rotate-0"></div>
            </div>
            
            <div className="flex gap-6 mt-4">
              <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                <span className="w-3 h-3 rounded-full bg-primary-container"></span> Pro Coaching
              </div>
              <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                <span className="w-3 h-3 rounded-full bg-amber-400"></span> Basic
              </div>
              <div className="flex items-center gap-2 text-sm text-on-surface-variant">
                <span className="w-3 h-3 rounded-full bg-surface-container-high"></span> VIP
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </div>
  );
}
