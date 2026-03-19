import { useState } from "react";
import Navigation from "../components/Navigation";
import SocialButtons from "../components/SocialButtons";
import MinecraftBackground from "../components/MinecraftBackground";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { CreditCard, Building2, QrCode, Wallet, Coins, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Topup() {
  const [selectedMethod, setSelectedMethod] = useState("truewallet");
  const [amount, setAmount] = useState("");

  const paymentMethods = [
    { id: "truewallet", name: "TrueMoney Wallet", icon: Wallet, color: "from-orange-500 to-red-500" },
    { id: "promptpay", name: "พร้อมเพย์", icon: QrCode, color: "from-blue-500 to-cyan-500" },
    { id: "bank", name: "โอนผ่านธนาคาร", icon: Building2, color: "from-green-500 to-emerald-500" },
    { id: "card", name: "บัตรเครดิต/เดบิต", icon: CreditCard, color: "from-purple-500 to-pink-500" },
  ];

  const quickAmounts = [100, 300, 500, 1000, 2000, 5000];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative">
      <MinecraftBackground />
      
      <div className="relative z-10">
        <Navigation />
        <SocialButtons />

        <div className="pt-24 pb-20 px-4">
          <div className="container mx-auto max-w-4xl">
            {/* Header */}
            <motion.div
              className="text-center mb-10"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 mb-4"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <CreditCard className="w-8 h-8 text-purple-400" />
              </motion.div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
                เติมเงินเข้าบัญชี
              </h1>
              <p className="text-slate-400">
                เติมเงินง่าย ๆ รวดเร็ว ปลอดภัย 100%
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-6">
              {/* Main Form */}
              <div className="lg:col-span-2 space-y-6">
                {/* Payment Method Selection */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20">
                    <CardHeader>
                      <CardTitle className="text-white">เลือกช่องทางการชำระเงิน</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {paymentMethods.map((method, index) => {
                          const Icon = method.icon;
                          return (
                            <motion.button
                              key={method.id}
                              onClick={() => setSelectedMethod(method.id)}
                              className={`p-4 rounded-xl border-2 transition-all ${
                                selectedMethod === method.id
                                  ? "border-purple-500 bg-purple-500/20"
                                  : "border-slate-700 bg-slate-800/50 hover:border-slate-600"
                              }`}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.1 }}
                              whileHover={{ scale: 1.03 }}
                              whileTap={{ scale: 0.97 }}
                            >
                              <div className="flex items-center gap-3">
                                <motion.div
                                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${method.color} flex items-center justify-center flex-shrink-0`}
                                  whileHover={{ rotate: 360 }}
                                  transition={{ duration: 0.6 }}
                                >
                                  <Icon className="w-6 h-6 text-white" />
                                </motion.div>
                                <div className="text-left">
                                  <p className="font-semibold text-white">{method.name}</p>
                                  <p className="text-xs text-slate-400">ชำระผ่าน {method.name}</p>
                                </div>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Amount Selection */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20">
                    <CardHeader>
                      <CardTitle className="text-white">จำนวนเงินที่ต้องการเติม</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="amount" className="text-slate-300">
                          ระบุจำนวนเงิน (บาท)
                        </Label>
                        <motion.div
                          whileFocus={{ scale: 1.02 }}
                          transition={{ duration: 0.2 }}
                        >
                          <Input
                            id="amount"
                            type="number"
                            placeholder="กรอกจำนวนเงิน"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="mt-2 bg-slate-800/50 border-slate-700 text-white text-lg h-12"
                          />
                        </motion.div>
                      </div>

                      <div>
                        <Label className="text-slate-300 mb-3 block">เลือกจำนวนที่ต้องการ</Label>
                        <div className="grid grid-cols-3 gap-3">
                          {quickAmounts.map((quickAmount, index) => (
                            <motion.div
                              key={quickAmount}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: index * 0.05 }}
                            >
                              <Button
                                variant="outline"
                                onClick={() => setAmount(quickAmount.toString())}
                                className={`w-full border-slate-700 hover:border-purple-500 hover:bg-purple-500/20 ${
                                  amount === quickAmount.toString()
                                    ? "border-purple-500 bg-purple-500/20 text-purple-300"
                                    : "text-slate-300"
                                }`}
                              >
                                ฿{quickAmount}
                              </Button>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white h-12 text-lg shadow-lg">
                          ดำเนินการเติมเงิน
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Info */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                >
                  <Card className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border-blue-500/30">
                    <CardContent className="p-4">
                      <div className="flex gap-3">
                        <motion.div
                          className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <svg
                            className="w-5 h-5 text-blue-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                          </svg>
                        </motion.div>
                        <div>
                          <h4 className="font-semibold text-blue-300 mb-1">ข้อมูลสำคัญ</h4>
                          <ul className="text-sm text-slate-400 space-y-1">
                            <li>• ระบบจะอัปเดตยอดเงินภายใน 1-5 นาที</li>
                            <li>• กรุณาเก็บหลักฐานการโอนเงินไว้เป็นหลักฐาน</li>
                            <li>• หากพบปัญหา กรุณาติดต่อทีมงาน</li>
                          </ul>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>

              {/* Sidebar Summary */}
              <div className="space-y-6">
                {/* Balance Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card className="bg-gradient-to-br from-purple-900/60 to-pink-900/60 border-purple-500/30 relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20"
                      animate={{ opacity: [0.2, 0.4, 0.2] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <CardContent className="p-6 relative">
                      <div className="text-center">
                        <p className="text-slate-300 text-sm mb-2">ยอดเงินปัจจุบัน</p>
                        <div className="flex items-center justify-center gap-2 mb-4">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                          >
                            <Coins className="w-8 h-8 text-yellow-500" />
                          </motion.div>
                          <motion.span
                            className="text-4xl font-bold text-white"
                            animate={{ scale: [1, 1.05, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            0
                          </motion.span>
                        </div>
                        <p className="text-xs text-slate-400">กรุณาเข้าสู่ระบบเพื่อดูยอดเงิน</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Bonus Card */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  whileHover={{ scale: 1.03 }}
                >
                  <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-yellow-500/30 relative overflow-hidden">
                    <motion.div
                      className="absolute top-0 right-0 w-20 h-20 bg-yellow-500/20 rounded-full blur-2xl"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.3, 0.6, 0.3],
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <CardContent className="p-6 relative">
                      <div className="text-center">
                        <motion.div
                          className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-3"
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <Sparkles className="w-6 h-6 text-yellow-500" />
                        </motion.div>
                        <h4 className="font-semibold text-yellow-300 mb-2">โปรโมชั่นพิเศษ!</h4>
                        <p className="text-sm text-slate-400 mb-3">
                          เติมเงิน 1,000 บาทขึ้นไป รับโบนัสเพิ่ม 10%
                        </p>
                        <div className="bg-yellow-500/10 rounded-lg py-2">
                          <p className="text-yellow-400 font-semibold">ยิ่งเติมมาก ยิ่งได้มาก!</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Recent Transactions */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20">
                    <CardHeader>
                      <CardTitle className="text-white text-sm">ประวัติการเติมเงิน</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <motion.div
                        className="text-center py-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                      >
                        <p className="text-slate-400 text-sm">ยังไม่มีประวัติการเติมเงิน</p>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
