"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  LineChart,
  Users,
  DollarSign,
  TrendingUp,
  Megaphone,
  Sparkles,
  Briefcase,
  Calendar,
  FileText,
  Blocks,
  CreditCard,
  UserCircle,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: LineChart, label: "Analytics", href: "/dashboard/analytics" },
  { icon: Users, label: "Customers", href: "/dashboard/customers" },
  { icon: DollarSign, label: "Revenue", href: "/dashboard/revenue" },
  { icon: TrendingUp, label: "Sales", href: "/dashboard/sales" },
  { icon: Megaphone, label: "Marketing", href: "/dashboard/marketing" },
  { icon: Sparkles, label: "AI Assistant", href: "/dashboard/ai" },
  { icon: Briefcase, label: "Projects", href: "/dashboard/projects" },
  { icon: Calendar, label: "Calendar", href: "/dashboard/calendar" },
  { icon: FileText, label: "Reports", href: "/dashboard/reports" },
  { icon: Blocks, label: "Integrations", href: "/dashboard/integrations" },
  { icon: CreditCard, label: "Billing", href: "/dashboard/billing" },
  { icon: UserCircle, label: "Team", href: "/dashboard/team" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ width: 280 }}
      animate={{ width: isCollapsed ? 80 : 280 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="hidden md:flex flex-col sticky top-4 h-[calc(100vh-2rem)] bg-card border border-border/50 rounded-2xl shadow-xl z-50 ml-4 overflow-hidden"
    >
      {/* Logo Area */}
      <div className="flex items-center justify-between p-4 h-20 border-b border-border/50">
        <div className="flex items-center gap-3 overflow-hidden px-2">
          {/* Nexora Geometric N Logo Concept */}
          <div className="relative flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-accent shadow-lg shrink-0 overflow-hidden">
             <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white">
                <path d="M5 21V3H9L15 14V3H19V21H15L9 10V21H5Z" fill="currentColor" />
             </svg>
          </div>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="font-bold text-xl tracking-tight whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70"
            >
              Nexora
            </motion.span>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 py-6 px-3 flex flex-col gap-1 overflow-y-auto scrollbar-hide">
        {navItems.map((item, index) => {
          const isActive = pathname === item.href || (pathname?.startsWith(`${item.href}/`) && item.href !== "/dashboard");
          
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative",
                  isActive
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 w-1 h-6 bg-primary rounded-r-full"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                )}
                <item.icon
                  className={cn(
                    "h-[18px] w-[18px] flex-shrink-0 transition-colors",
                    isActive ? "text-primary" : "group-hover:text-foreground",
                    item.label === "AI Assistant" && !isActive && "text-accent"
                  )}
                />
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={cn("font-medium whitespace-nowrap text-sm", item.label === "AI Assistant" && !isActive && "text-accent font-semibold")}
                  >
                    {item.label}
                  </motion.span>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Toggle Button */}
      <div className="p-4 border-t border-border/50 flex justify-end">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="rounded-full hover:bg-muted"
        >
          {isCollapsed ? (
            <ChevronRight className="h-5 w-5" />
          ) : (
            <ChevronLeft className="h-5 w-5" />
          )}
        </Button>
      </div>
    </motion.aside>
  );
}
