"use client";

import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const recentSales = [
  {
    name: "Olivia Martin",
    email: "olivia.martin@email.com",
    amount: "+$1,999.00",
    initials: "OM",
  },
  {
    name: "Jackson Lee",
    email: "jackson.lee@email.com",
    amount: "+$39.00",
    initials: "JL",
  },
  {
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    amount: "+$299.00",
    initials: "IN",
  },
  {
    name: "William Kim",
    email: "will@email.com",
    amount: "+$99.00",
    initials: "WK",
  },
  {
    name: "Sofia Davis",
    email: "sofia.davis@email.com",
    amount: "+$39.00",
    initials: "SD",
  },
];

export function RecentActivity() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card rounded-2xl p-6 col-span-1 lg:col-span-3"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold">Recent Sales</h3>
        <p className="text-sm text-muted-foreground">You made 265 sales this month.</p>
      </div>
      <div className="space-y-6">
        {recentSales.map((sale, i) => (
          <motion.div
            key={sale.email}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            className="flex items-center group cursor-pointer"
          >
            <Avatar className="h-10 w-10 ring-2 ring-transparent transition-all group-hover:ring-primary/50">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${sale.email}`} alt="Avatar" />
              <AvatarFallback>{sale.initials}</AvatarFallback>
            </Avatar>
            <div className="ml-4 space-y-1">
              <p className="text-sm font-medium leading-none group-hover:text-primary transition-colors">
                {sale.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {sale.email}
              </p>
            </div>
            <div className="ml-auto font-medium text-emerald-500">{sale.amount}</div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
