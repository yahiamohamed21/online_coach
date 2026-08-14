"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard, Image as ImageIcon, BarChart3,
  Info, Briefcase, GraduationCap, Images,
  Award, Target, MessageSquare, Settings, LayoutTemplate, Link as LinkIcon,
  Activity, LogOut, ChevronDown, ChevronRight, Globe, Dumbbell,
  Users, CreditCard, DollarSign, ClipboardList, Calendar,
  MessageCircle, Video
} from "lucide-react";
import clsx from "clsx";
import { useAuthStore } from "@/lib/store/auth";
import React, { useState } from "react";

// Website Management Items
const websiteItems = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Hero", href: "/admin/website/hero", icon: LayoutTemplate },
  { name: "About", href: "/admin/website/about", icon: Info },
  { name: "Services", href: "/admin/website/services", icon: Briefcase },
  { name: "Transformations", href: "/admin/website/transformations", icon: Images },
  { name: "Qualifications", href: "/admin/website/qualifications", icon: GraduationCap },
  { name: "Accreditations", href: "/admin/website/accreditations", icon: Award },
  { name: "Media", href: "/admin/website/media", icon: ImageIcon },
  { name: "Settings", href: "/admin/website/site-settings", icon: Settings },
];

// Coaching Platform Items
const coachingItems = [
  { name: "Dashboard", href: "/admin/coaching", icon: LayoutDashboard },
  { name: "Clients", href: "/admin/coaching/clients", icon: Users },
  { name: "Programs", href: "/admin/coaching/programs/workouts", icon: Dumbbell },
  { name: "Subscriptions", href: "/admin/coaching/subscriptions/plans", icon: CreditCard },
  { name: "Payments", href: "/admin/coaching/payments/pending", icon: DollarSign },
  { name: "Video Library", href: "/admin/coaching/videos/categories", icon: Video },
  { name: "Questionnaire", href: "/admin/coaching/questionnaire/manage", icon: ClipboardList },
  { name: "Messages", href: "/admin/coaching/messages/clients", icon: MessageCircle },
  { name: "Sessions", href: "/admin/coaching/sessions/upcoming", icon: Calendar },
  { name: "Reports", href: "/admin/coaching/reports/revenue", icon: BarChart3 },
];

function CollapsibleSection({
  title,
  icon: Icon,
  children,
  defaultOpen = false
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState<boolean>(!!defaultOpen);

  return (
    <div className="mb-2">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors font-body-md text-sm text-on-surface-variant hover:bg-white/5 hover:text-on-surface"
      >
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5" />
          <span className="font-semibold">{title}</span>
        </div>
        {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
      </button>
      <div
        className={clsx(
          "overflow-hidden transition-all duration-300 ease-in-out",
          isOpen ? "max-h-[1000px] opacity-100 mt-1" : "max-h-0 opacity-0"
        )}
      >
        <div className="pl-4 pr-2 space-y-1 border-l border-white/10 ml-6 py-1">
          {children}
        </div>
      </div>
    </div>
  );
}

function NavItemLink({
  item,
  isActive,
  onClose,
  isSubItem = false
}: {
  item: { name: string; href: string; icon?: React.ElementType };
  isActive: boolean;
  onClose: () => void;
  isSubItem?: boolean;
}) {
  const Icon = item.icon;
  return (
    <Link
      href={item.href}
      onClick={onClose}
      className={clsx(
        "flex items-center gap-3 py-2.5 rounded-lg transition-colors font-body-md text-sm",
        isSubItem ? "px-4" : "px-4",
        isActive
          ? "bg-primary-container/10 text-primary-container font-semibold"
          : "text-on-surface-variant hover:bg-white/5 hover:text-on-surface"
      )}
    >
      {Icon && <Icon className="w-4 h-4" />}
      <span className={clsx(isSubItem && "text-xs")}>{item.name}</span>
    </Link>
  );
}

export function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    router.push("/admin/login");
  };

  return (
    <>
      {/* Mobile Sidebar Overlay Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[99] lg:hidden"
          onClick={onClose}
        />
      )}

      <div
        className={clsx(
          "w-64 flex-shrink-0 bg-surface border-r border-white/5 h-screen overflow-y-auto flex flex-col justify-between fixed inset-y-0 left-0 z-[100] transition-transform duration-300 lg:static lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex-1 flex flex-col min-h-0">
          <div className="p-6 bg-surface z-10 border-b border-white/5 sticky top-0">
            <Link href="/admin" onClick={onClose} className="flex items-center gap-3">
              <div className="w-8 h-8 bg-primary-container text-on-primary-fixed flex items-center justify-center font-display text-lg font-bold rounded">A</div>
              <span className="font-label-caps uppercase tracking-widest text-on-surface text-sm">Workspace</span>
            </Link>
          </div>

          <nav className="flex-grow py-6 px-3 space-y-2 overflow-y-auto custom-scrollbar">

            <CollapsibleSection title="Website Management" icon={Globe} defaultOpen={pathname === "/admin" || pathname.startsWith("/admin/website")}>
              {websiteItems.map((item) => (
                <NavItemLink
                  key={item.name}
                  item={item}
                  isActive={pathname === item.href}
                  onClose={onClose}
                />
              ))}
            </CollapsibleSection>

            <CollapsibleSection title="Coaching Platform" icon={Dumbbell} defaultOpen={pathname.startsWith("/admin/coaching")}>
              {coachingItems.map((item) => (
                <NavItemLink
                  key={item.name}
                  item={item}
                  isActive={
                    item.href === "/admin/coaching"
                      ? pathname === "/admin/coaching"
                      : pathname.startsWith(item.href.split("/").slice(0, 4).join("/"))
                  }
                  onClose={onClose}
                />
              ))}
            </CollapsibleSection>

          </nav>
        </div>

        {/* User Profile Info & Logout */}
        <div className="p-4 border-t border-white/5 bg-surface-container-low flex items-center justify-between gap-3 sticky bottom-0 z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-fixed flex items-center justify-center font-display text-lg font-bold border border-white/10 shadow-inner">
              A
            </div>
            <div className="text-left">
              <p className="text-sm font-label-caps tracking-widest text-on-surface font-semibold">c.amr</p>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-wider">Administrator</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            title="Log out"
            className="p-2 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </>
  );
}

