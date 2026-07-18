"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AIInsights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card rounded-2xl p-6 relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-32 bg-accent/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
      <div className="absolute bottom-0 left-0 p-32 bg-primary/10 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none" />
      
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-accent/20 p-2 rounded-xl text-accent">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80">
              AI Insights
            </h3>
          </div>
          
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              Based on recent trends, revenue is projected to increase by <strong className="text-emerald-500 font-semibold">18%</strong> next month.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your recent email campaign "Summer SaaS Deals" has a 24% higher conversion rate than average. Consider increasing its budget.
            </p>
          </div>
        </div>

        <Button variant="ghost" className="w-full justify-between mt-6 hover:bg-accent/10 hover:text-accent group/btn">
          View all recommendations
          <ArrowRight className="h-4 w-4 transform group-hover/btn:translate-x-1 transition-transform" />
        </Button>
      </div>
    </motion.div>
  );
}
