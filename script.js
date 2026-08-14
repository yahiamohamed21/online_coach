const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = dir + '/' + file;
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else if (file.endsWith('page.tsx')) {
            results.push(file);
        }
    });
    return results;
}

const files = walk('e:/projects/online coach/front-end/app/admin/(dashboard)/coaching');

files.forEach(file => {
    // Determine title from path
    const parts = file.split('/');
    let folder = parts[parts.length - 2];
    if (folder === 'coaching') return; // skip root if it has a page
    if (folder === '[id]') folder = 'Client Details';
    const title = folder.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const componentName = title.replace(/ /g, '');

    const content = "use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Search, Plus, Filter, MoreVertical } from "lucide-react";

export default function +componentName+Page() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">+title+</h1>
          <p className="text-on-surface-variant text-sm mt-1">Manage and view +title.toLowerCase()+ information and analytics.</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          <span>Add New</span>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Total +title+", value: "124", trend: "+12%" },
          { label: "Active", value: "98", trend: "+5%" },
          { label: "Pending", value: "26", trend: "-2%" }
        ].map((stat, i) => (
          <div key={i} className="bg-surface p-6 rounded-2xl border border-white/5 flex flex-col gap-2">
            <span className="text-sm text-on-surface-variant font-label-caps tracking-widest uppercase">{stat.label}</span>
            <div className="flex items-end gap-3">
              <span className="text-4xl font-display text-on-surface">{stat.value}</span>
              <span className={\	ext-sm mb-1 \\}>
                {stat.trend}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input 
              type="text"
              placeholder="Search..."
              className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container transition-colors"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4" />
            <span>Filters</span>
          </Button>
        </div>

        {/* Table Placeholder */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Name / Title</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Status</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Date</th>
                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((item) => (
                <tr key={item} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-surface-container-low border border-white/10"></div>
                      <div>
                        <div className="text-on-surface font-medium">Sample Item {item}</div>
                        <div className="text-on-surface-variant text-xs">Description for item {item}</div>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs tracking-wider uppercase font-medium">Active</span>
                  </td>
                  <td className="p-4 text-sm text-on-surface-variant">
                    Oct {item + 10}, 2026
                  </td>
                  <td className="p-4 text-right">
                    <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">
                      <MoreVertical className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination Placeholder */}
        <div className="p-4 border-t border-white/5 flex items-center justify-between text-sm text-on-surface-variant">
          <span>Showing 1 to 5 of 24 entries</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 rounded border border-white/10 hover:bg-white/5">Prev</button>
            <button className="px-3 py-1 rounded bg-primary-container text-on-primary-container">1</button>
            <button className="px-3 py-1 rounded border border-white/10 hover:bg-white/5">Next</button>
          </div>
        </div>
      </div>
    </div>
  );
}
;

    fs.writeFileSync(file, content, 'utf8');
});
console.log('Done designing coaching pages!');
