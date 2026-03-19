import MinecraftBackground from "../components/MinecraftBackground";
import Navigation from "../components/Navigation";
import SocialButtons from "../components/SocialButtons";
import { motion } from "motion/react";
import { History as HistoryIcon, PackageOpen } from "lucide-react";
import { Button } from "../components/ui/button";
import { useState } from "react";

type HistoryFilter = "ทั้งหมด" | "เติมเงิน" | "โค้ด" | "โปรโมชั่น" | "ไอเทม" | "ของขวัญ";

interface HistoryItem {
  id: number;
  date: string;
  type: string;
  category: string;
  amount: number;
  price: number;
  status: string;
  serverId: string;
}

export default function History() {
  const [activeFilter, setActiveFilter] = useState<HistoryFilter>("ทั้งหมด");

  const filters: HistoryFilter[] = ["ทั้งหมด", "เติมเงิน", "โค้ด", "โปรโมชั่น", "ไอเทม", "ของขวัญ"];

  // Mock data - empty for demo
  const historyData: HistoryItem[] = [];

  return (
    <div className="min-h-screen relative">
      <MinecraftBackground />
      <Navigation />
      <SocialButtons />
      
      {/* Content */}
      <div className="relative z-10 pt-24 pb-20 px-4">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            className="text-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <motion.div
                className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center"
                animate={{
                  boxShadow: [
                    "0 0 0px rgba(168, 85, 247, 0)",
                    "0 0 30px rgba(168, 85, 247, 0.6)",
                    "0 0 0px rgba(168, 85, 247, 0)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <HistoryIcon className="w-8 h-8 text-white" />
              </motion.div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
              ประวัติการใช้งานสมาชิก
            </h1>
            <p className="text-slate-400 text-lg">
              ตรวจสอบรายการซื้อและประวัติการใช้งานของคุณ
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            className="flex flex-wrap gap-3 justify-center mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {filters.map((filter, index) => (
              <motion.div
                key={filter}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Button
                  onClick={() => setActiveFilter(filter)}
                  className={`px-6 py-6 rounded-full font-medium transition-all ${
                    activeFilter === filter
                      ? "bg-gradient-to-r from-red-600 to-red-700 text-white shadow-lg shadow-red-500/30"
                      : "bg-slate-800/50 text-slate-300 hover:bg-slate-700/50 border border-slate-700"
                  }`}
                >
                  {filter === "ทั้งหมด" ? `ประวัติการ${filter}` : `ประวัติการ${filter}`}
                </Button>
              </motion.div>
            ))}
          </motion.div>

          {/* Table */}
          <motion.div
            className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-purple-500/20 overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Table Header */}
            <div className="grid grid-cols-7 gap-4 p-4 bg-slate-800/50 border-b border-slate-700 text-sm font-semibold text-slate-300">
              <div className="text-center">วันที่</div>
              <div className="text-center">รายการ</div>
              <div className="text-center">หมวดหมู่</div>
              <div className="text-center">จำนวน</div>
              <div className="text-center">ราคารวม</div>
              <div className="text-center">สถานะ</div>
              <div className="text-center">เซิร์ฟเวอร์</div>
            </div>

            {/* Table Body */}
            <div className="min-h-[400px] flex items-center justify-center">
              {historyData.length === 0 ? (
                <motion.div
                  className="text-center py-16"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <PackageOpen className="w-20 h-20 mx-auto mb-4 text-slate-600" />
                  <p className="text-slate-400 text-lg">ไม่พบประวัติการทำรายการ</p>
                </motion.div>
              ) : (
                <div className="divide-y divide-slate-800">
                  {historyData.map((item) => (
                    <div
                      key={item.id}
                      className="grid grid-cols-7 gap-4 p-4 text-sm text-slate-300 hover:bg-slate-800/30 transition-colors"
                    >
                      <div className="text-center">{item.date}</div>
                      <div className="text-center">{item.type}</div>
                      <div className="text-center">{item.category}</div>
                      <div className="text-center">{item.amount}</div>
                      <div className="text-center">{item.price}</div>
                      <div className="text-center">{item.status}</div>
                      <div className="text-center">{item.serverId}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}