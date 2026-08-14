"use client";

import { useState } from "react";
import { Button, Input, Modal } from "@/components/ui";
import { Search, Plus, Filter, Play, MoreVertical, Eye } from "lucide-react";

const INITIAL_VIDEOS = [
  { id: 1, title: "Barbell Squat Form Breakdown", category: "Legs", views: "1.2K", time: "05:24" },
  { id: 2, title: "Bench Press Setup", category: "Chest", views: "856", time: "03:15" },
  { id: 3, title: "Lat Pulldown Mistakes", category: "Back", views: "2.1K", time: "04:42" },
  { id: 4, title: "Dynamic Warmup Routine", category: "Mobility", views: "432", time: "08:10" },
];

export default function VideoLibraryPage() {
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Chest");

  const categories = ["All", "Chest", "Back", "Legs", "Mobility", "Nutrition"];

  const filteredVideos = videos.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = activeCategory === "All" || v.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  const handleUpload = () => {
    if (!newTitle) return;
    const newVid = {
      id: Date.now(),
      title: newTitle,
      category: newCategory,
      views: "0",
      time: "00:00"
    };
    setVideos([newVid, ...videos]);
    setIsUploadModalOpen(false);
    setNewTitle("");
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Video Library</h1>
          <p className="text-on-surface-variant text-sm mt-1">Manage exercise demonstrations and educational content.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button className="flex items-center gap-2 whitespace-nowrap" onClick={() => setIsUploadModalOpen(true)}>
            <Plus className="w-4 h-4" />
            <span>Upload Video</span>
          </Button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-surface p-4 rounded-2xl border border-white/5">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
          <input 
            type="text"
            placeholder="Search videos..."
            className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container transition-colors"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat, idx) => (
            <button 
              key={idx} 
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-label-caps tracking-widest uppercase transition-colors ${activeCategory === cat ? 'bg-primary-container text-on-primary-container' : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface border border-white/5 hover:border-white/20'}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredVideos.map((video, idx) => (
          <div key={video.id} className="group cursor-pointer flex flex-col gap-3">
            <div className="relative aspect-video rounded-xl bg-surface border border-white/5 overflow-hidden flex flex-col items-center justify-center">
              <div className="absolute inset-0 bg-surface-container-low group-hover:scale-105 transition-transform duration-500 ease-out">
                <div className={`w-full h-full opacity-20 bg-gradient-to-br ${['from-red-500 to-orange-500', 'from-blue-500 to-purple-500', 'from-green-500 to-emerald-500', 'from-pink-500 to-rose-500'][idx % 4]}`}></div>
              </div>
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center">
                  <Play className="w-5 h-5 text-white ml-1" />
                </div>
              </div>
              <div className="absolute bottom-2 right-2 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded text-xs text-white font-medium flex items-center gap-1">
                {video.time}
              </div>
            </div>
            
            <div>
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-on-surface font-medium leading-snug group-hover:text-primary-container transition-colors line-clamp-2">
                  {video.title}
                </h3>
                <button className="text-on-surface-variant hover:text-on-surface shrink-0 mt-0.5">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-on-surface-variant">
                <span className="font-label-caps tracking-widest uppercase">{video.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {video.views}</span>
              </div>
            </div>
          </div>
        ))}
        {filteredVideos.length === 0 && (
           <div className="col-span-full p-8 text-center text-on-surface-variant bg-surface rounded-2xl border border-white/5">
             No videos found.
           </div>
        )}
      </div>

      <Modal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        title="Upload Video"
        footer={
          <div className="flex justify-end gap-3">
            <Button variant="ghost" onClick={() => setIsUploadModalOpen(false)}>Cancel</Button>
            <Button onClick={handleUpload}>Save Video</Button>
          </div>
        }
      >
        <div className="space-y-4">
          <Input 
            label="Video Title" 
            placeholder="e.g. Squat Tutorial" 
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
          />
          <div className="w-full">
            <label className="block text-sm font-label-caps uppercase tracking-widest text-on-surface-variant mb-2">Category</label>
            <select 
              className="w-full bg-surface-container-low border border-white/10 rounded-lg px-4 py-3 text-on-surface focus:outline-none"
              value={newCategory}
              onChange={e => setNewCategory(e.target.value)}
            >
              {categories.slice(1).map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="border-2 border-dashed border-white/10 rounded-xl p-8 flex flex-col items-center justify-center text-center text-on-surface-variant hover:border-primary-container hover:bg-white/5 transition-colors cursor-pointer">
            <Play className="w-8 h-8 mb-2" />
            <p>Click to browse or drag video file here</p>
          </div>
        </div>
      </Modal>
    </div>
  );
}
