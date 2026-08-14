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
    if (folder === 'coaching' || folder === 'coaching') return; // skip root if it has a page
    if (folder === '[id]') folder = 'Client Details';
    const title = folder.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const componentName = title.replace(/ /g, '');

    const content = "use client";\n\nimport { Button } from "@/components/ui/Button";\nimport { Input } from "@/components/ui/Input";\nimport { Search, Plus, Filter, MoreVertical } from "lucide-react";\n\nexport default function  + componentName + Page() {\n  return (\n    <div className="space-y-8">\n      {/* Page Header */}\n      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">\n        <div>\n          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface"> + title + </h1>\n          <p className="text-on-surface-variant text-sm mt-1">Manage and view  + title.toLowerCase() +  information and analytics.</p>\n        </div>\n        <Button className="flex items-center gap-2">\n          <Plus className="w-4 h-4" />\n          <span>Add New</span>\n        </Button>\n      </div>\n\n      {/* Stats Cards */}\n      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">\n        {[\n          { label: "Total  + title + ", value: "124", trend: "+12%" },\n          { label: "Active", value: "98", trend: "+5%" },\n          { label: "Pending", value: "26", trend: "-2%" }\n        ].map((stat, i) => (\n          <div key={i} className="bg-surface p-6 rounded-2xl border border-white/5 flex flex-col gap-2">\n            <span className="text-sm text-on-surface-variant font-label-caps tracking-widest uppercase">{stat.label}</span>\n            <div className="flex items-end gap-3">\n              <span className="text-4xl font-display text-on-surface">{stat.value}</span>\n              <span className={\	ext-sm mb-1 \\}>\n                {stat.trend}\n              </span>\n            </div>\n          </div>\n        ))}\n      </div>\n\n      {/* Main Content Area */}\n      <div className="bg-surface rounded-2xl border border-white/5 overflow-hidden">\n        {/* Toolbar */}\n        <div className="p-4 border-b border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center">\n          <div className="relative w-full sm:w-96">\n            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />\n            <input \n              type="text"\n              placeholder="Search..."\n              className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container transition-colors"\n            />\n          </div>\n          <Button variant="outline" className="flex items-center gap-2 w-full sm:w-auto">\n            <Filter className="w-4 h-4" />\n            <span>Filters</span>\n          </Button>\n        </div>\n\n        {/* Table Placeholder */}\n        <div className="overflow-x-auto">\n          <table className="w-full text-left border-collapse">\n            <thead>\n              <tr className="border-b border-white/5 bg-white/[0.02]">\n                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Name / Title</th>\n                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Status</th>\n                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase">Date</th>\n                <th className="p-4 text-sm font-label-caps tracking-widest text-on-surface-variant uppercase text-right">Actions</th>\n              </tr>\n            </thead>\n            <tbody>\n              {[1, 2, 3, 4, 5].map((item) => (\n                <tr key={item} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">\n                  <td className="p-4">\n                    <div className="flex items-center gap-3">\n                      <div className="w-10 h-10 rounded-full bg-surface-container-low border border-white/10"></div>\n                      <div>\n                        <div className="text-on-surface font-medium">Sample Item {item}</div>\n                        <div className="text-on-surface-variant text-xs">Description for item {item}</div>\n                      </div>\n                    </div>\n                  </td>\n                  <td className="p-4">\n                    <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs tracking-wider uppercase font-medium">Active</span>\n                  </td>\n                  <td className="p-4 text-sm text-on-surface-variant">\n                    Oct {item + 10}, 2026\n                  </td>\n                  <td className="p-4 text-right">\n                    <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors">\n                      <MoreVertical className="w-5 h-5" />\n                    </button>\n                  </td>\n                </tr>\n              ))}\n            </tbody>\n          </table>\n        </div>\n        \n        {/* Pagination Placeholder */}\n        <div className="p-4 border-t border-white/5 flex items-center justify-between text-sm text-on-surface-variant">\n          <span>Showing 1 to 5 of 24 entries</span>\n          <div className="flex gap-2">\n            <button className="px-3 py-1 rounded border border-white/10 hover:bg-white/5">Prev</button>\n            <button className="px-3 py-1 rounded bg-primary-container text-on-primary-container">1</button>\n            <button className="px-3 py-1 rounded border border-white/10 hover:bg-white/5">Next</button>\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n}\n;

    fs.writeFileSync(file, content, 'utf8');
});
console.log('Done designing coaching pages!');
