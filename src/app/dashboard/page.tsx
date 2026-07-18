"use client";

import { motion } from "framer-motion";
import { DollarSign, Users, Activity, TrendingUp, Wallet, Smile, Target } from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";
import { OverviewChart } from "@/components/dashboard/overview-chart";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { AIInsights } from "@/components/dashboard/ai-insights";

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-8">
      {/* Page Header */}
      <div className="flex items-center justify-between space-y-2">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl font-bold tracking-tight">Overview</h2>
          <p className="text-muted-foreground mt-1">
            Transform data into smarter business decisions.
          </p>
        </motion.div>
      </div>

      {/* Primary Metrics Row */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Revenue"
          value="$847,320"
          change="↑ 23%"
          trend="up"
          icon={DollarSign}
          delay={0.1}
        />
        <MetricCard
          title="Monthly Recurring Revenue"
          value="$124,500"
          change="+12%"
          trend="up"
          icon={TrendingUp}
          delay={0.2}
        />
        <MetricCard
          title="Customer Growth"
          value="+41%"
          change="↑ 8.2%"
          trend="up"
          icon={Users}
          delay={0.3}
        />
        <MetricCard
          title="Conversion Rate"
          value="8.7%"
          change="↑ 1.2%"
          trend="up"
          icon={Target}
          delay={0.4}
        />
      </div>

      {/* Secondary Metrics Row */}
      <div className="grid gap-6 md:grid-cols-3">
        <MetricCard
          title="Active Users"
          value="12,481"
          change="+432 today"
          trend="up"
          icon={Activity}
          delay={0.5}
        />
        <MetricCard
          title="Net Profit"
          value="$386,000"
          change="+18%"
          trend="up"
          icon={Wallet}
          delay={0.6}
        />
        <MetricCard
          title="Customer Satisfaction"
          value="98.4%"
          change="Neutral"
          trend="neutral"
          icon={Smile}
          delay={0.7}
        />
      </div>

      {/* Charts & Insights Row */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-7">
        <div className="lg:col-span-5">
          <OverviewChart />
        </div>
        <div className="lg:col-span-2">
          <AIInsights />
        </div>
      </div>
      
      {/* Activity Row */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
         <RecentActivity />
         {/* Space for other widgets like Marketing Dashboard preview */}
      </div>
    </div>
  );
}
