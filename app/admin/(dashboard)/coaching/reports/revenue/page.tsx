"use client";

import { Button, Input } from "@/components/ui";
import { Download, Calendar, DollarSign, TrendingUp, CreditCard, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function RevenueReportsPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Revenue Reports</h1>
          <p className="text-on-surface-variant text-sm mt-1">Financial analytics, subscription earnings, and transaction history.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          {/* Date Filter */}
          <div className="relative flex-1 sm:w-64">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <select className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container appearance-none transition-colors cursor-pointer">
              <option value="today">Today</option>
              <option value="7days">Last 7 Days</option>
              <option value="30days" selected>Last 30 Days</option>
              <option value="this_month">This Month</option>
              <option value="last_month">Last Month</option>
              <option value="year">This Year</option>
              <option value="custom">Custom Date Range...</option>
            </select>
          </div>
          <Button variant="secondary" className="flex items-center gap-2 whitespace-nowrap">
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Revenue", value: "$12,450", trend: "+15.2%", isPositive: true, icon: DollarSign },
          { label: "New Subscriptions", value: "42", trend: "+5.4%", isPositive: true, icon: TrendingUp },
          { label: "Renewals", value: "89", trend: "-2.1%", isPositive: false, icon: CreditCard },
          { label: "Avg. Revenue / User", value: "$145", trend: "+1.2%", isPositive: true, icon: DollarSign }
        ].map((stat, i) => (
          <div key={i} className="bg-surface p-6 rounded-2xl border border-white/5 flex flex-col gap-4 relative overflow-hidden group">
            <div className="flex justify-between items-start">
              <span className="text-sm text-on-surface-variant font-label-caps tracking-widest uppercase">{stat.label}</span>
              <div className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${stat.isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                {stat.isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.trend}
              </div>
            </div>
            <div className="flex items-end gap-3 z-10">
              <span className="text-4xl font-display text-on-surface">{stat.value}</span>
            </div>
            {/* Background Icon */}
            <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-10 transition-opacity">
              <stat.icon className="w-24 h-24 text-white" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Placeholder */}
      <div className="bg-surface rounded-2xl border border-white/5 p-6 flex flex-col min-h-[350px]">
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-display text-xl uppercase tracking-wider text-on-surface">Revenue Over Time</h2>
        </div>
        <div className="flex-1 border border-white/5 border-dashed rounded-xl flex items-center justify-center bg-white/[0.01]">
          <div className="text-center">
            <TrendingUp className="w-12 h-12 text-on-surface-variant/30 mx-auto mb-3" />
            <p className="text-on-surface-variant font-label-caps tracking-widest text-sm uppercase">Interactive Chart Area</p>
          </div>
        </div>
      </div>

      {/* Recent Transactions Table */}
      <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden">
        <div className="p-6 border-b border-white/5">
          <h2 className="font-display text-xl uppercase tracking-wider text-on-surface">Recent Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Transaction ID</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Client</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Plan</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Date</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Status</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase text-right">Amount</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "TXN-8921", name: "Ahmed Hassan", plan: "12-Week Transformation", date: "Oct 24, 2026", status: "Completed", amount: "$300" },
                { id: "TXN-8920", name: "Sarah Ali", plan: "Monthly Nutrition", date: "Oct 23, 2026", status: "Completed", amount: "$85" },
                { id: "TXN-8919", name: "Omar Kamal", plan: "1-on-1 Coaching (Monthly)", date: "Oct 23, 2026", status: "Pending", amount: "$250" },
                { id: "TXN-8918", name: "Laila Youssef", plan: "Workout PDF Program", date: "Oct 22, 2026", status: "Completed", amount: "$45" },
              ].map((item, idx) => (
                <tr key={idx} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="p-4 text-sm text-on-surface-variant font-mono">{item.id}</td>
                  <td className="p-4">
                    <div className="text-on-surface font-medium">{item.name}</div>
                  </td>
                  <td className="p-4 text-sm text-on-surface-variant">{item.plan}</td>
                  <td className="p-4 text-sm text-on-surface-variant">{item.date}</td>
                  <td className="p-4">
                    <span className={`px-3 py-1 rounded-full text-xs tracking-wider uppercase font-medium ${
                      item.status === 'Completed' ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="p-4 text-right font-display text-lg text-on-surface">{item.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
