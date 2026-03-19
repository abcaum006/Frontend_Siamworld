import { useState } from "react";
import Navigation from "../components/Navigation";
import SocialButtons from "../components/SocialButtons";
import MinecraftBackground from "../components/MinecraftBackground";
import ProductCard from "../components/ProductCard";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ChevronDown, Store, Gem, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Shop() {
  const [selectedServer, setSelectedServer] = useState("server1");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const servers = [
    { id: "server1", name: "GAME SERVER 1" },
    { id: "server2", name: "GAME SERVER 2" },
  ];

  const categories = [
    { id: "all", name: "ทั้งหมด", count: 24 },
    { id: "points", name: "Point Shop", count: 15 },
    { id: "rp", name: "RP Shop", count: 9 },
  ];

  const products = [
    {
      id: "1",
      name: "Champion Pack (+Ability Power)",
      price: 1998,
      image: "https://images.unsplash.com/photo-1610561212775-b191f21b6998?w=400",
      sold: 31,
      tag: "TOPUP X2",
    },
    {
      id: "2",
      name: "Premium Pack (+Ability Defense)",
      price: 999,
      image: "https://images.unsplash.com/photo-1659025807948-4d4674c4abbf?w=400",
      sold: 13,
      tag: "TOPUP X2",
    },
    {
      id: "3",
      name: "Master Candy",
      price: 300,
      image: "https://images.unsplash.com/photo-1668119065849-d8a7e9d73a7b?w=400",
      sold: 1,
    },
    {
      id: "4",
      name: "Legendary Weapon Pack",
      price: 2500,
      image: "https://images.unsplash.com/photo-1758410473619-c204b1bcf13a?w=400",
      sold: 8,
      tag: "HOT",
    },
    {
      id: "5",
      name: "Rare Item Bundle",
      price: 1500,
      image: "https://images.unsplash.com/photo-1665041954331-4785ffcc06a7?w=400",
      sold: 22,
    },
    {
      id: "6",
      name: "Diamond Currency Pack",
      price: 500,
      image: "https://images.unsplash.com/photo-1634108941345-3a6a66685563?w=400",
      sold: 45,
      tag: "BEST SELLER",
    },
    {
      id: "7",
      name: "Starter Pack",
      price: 199,
      image: "https://images.unsplash.com/photo-1610561212775-b191f21b6998?w=400",
      sold: 67,
    },
    {
      id: "8",
      name: "VIP Premium Package",
      price: 3999,
      image: "https://images.unsplash.com/photo-1659025807948-4d4674c4abbf?w=400",
      sold: 5,
      tag: "VIP",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative">
      <MinecraftBackground />
      
      <div className="relative z-10">
        <Navigation />
        <SocialButtons />

        <div className="pt-24 pb-20 px-4">
          <div className="container mx-auto">
            <div className="flex gap-6">
              {/* Sidebar */}
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-24 space-y-4">
                  {/* Server Selection */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20 overflow-hidden relative">
                      <motion.div
                        className="absolute top-0 right-0 w-20 h-20 bg-purple-500/10 rounded-full blur-2xl"
                        animate={{
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.5, 0.3],
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                      />
                      <CardContent className="p-4 relative">
                        <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                          <Store className="w-4 h-4" />
                          เลือกเซิร์ฟเวอร์
                        </h3>
                        <div className="space-y-2">
                          {servers.map((server, index) => (
                            <motion.div
                              key={server.id}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              <Button
                                variant={selectedServer === server.id ? "default" : "ghost"}
                                className={`w-full justify-between ${
                                  selectedServer === server.id
                                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                                    : "text-slate-300 hover:bg-slate-800"
                                }`}
                                onClick={() => setSelectedServer(server.id)}
                              >
                                {server.name}
                                <ChevronDown className="w-4 h-4" />
                              </Button>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Category Selection */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                  >
                    <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20">
                      <CardContent className="p-4">
                        <h3 className="text-sm font-semibold text-slate-300 mb-3 flex items-center gap-2">
                          <Gem className="w-4 h-4" />
                          หมวดหมู่สินค้า
                        </h3>
                        <div className="space-y-2">
                          {categories.map((category, index) => (
                            <motion.div
                              key={category.id}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: 0.1 + index * 0.1 }}
                              whileHover={{ x: 5 }}
                            >
                              <Button
                                variant="ghost"
                                className={`w-full justify-between ${
                                  selectedCategory === category.id
                                    ? "bg-purple-500/20 text-purple-300 hover:bg-purple-500/30"
                                    : "text-slate-300 hover:bg-slate-800"
                                }`}
                                onClick={() => setSelectedCategory(category.id)}
                              >
                                {category.name}
                                <span className="text-xs bg-slate-700 px-2 py-1 rounded-full">
                                  {category.count}
                                </span>
                              </Button>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  {/* Info Card */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Card className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 border-purple-500/30 overflow-hidden relative">
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20"
                        animate={{
                          opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      />
                      <CardContent className="p-4 relative">
                        <div className="text-center">
                          <motion.div
                            className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          >
                            <Gem className="w-6 h-6 text-purple-400" />
                          </motion.div>
                          <h4 className="font-semibold text-white mb-2">ซื้อง่าย รับไว</h4>
                          <p className="text-xs text-slate-400">
                            เติมเงินแล้วสามารถซื้อไอเทมได้ทันที ไม่ต้องรอนาน
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </aside>

              {/* Main Content */}
              <main className="flex-1">
                <motion.div
                  className="mb-6"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                    >
                      <Sparkles className="w-6 h-6 text-purple-400" />
                    </motion.div>
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      ร้านค้าไอเทม
                    </h1>
                  </div>
                  <p className="text-slate-400">
                    รายการสินค้าในเซิร์ฟเวอร์{" "}
                    <span className="text-purple-400 font-semibold">
                      {servers.find((s) => s.id === selectedServer)?.name}
                    </span>
                  </p>
                </motion.div>

                {/* Mobile Filters */}
                <motion.div
                  className="lg:hidden grid grid-cols-2 gap-3 mb-6"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <select
                    value={selectedServer}
                    onChange={(e) => setSelectedServer(e.target.value)}
                    className="bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-2"
                  >
                    {servers.map((server) => (
                      <option key={server.id} value={server.id}>
                        {server.name}
                      </option>
                    ))}
                  </select>

                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="bg-slate-800 text-white border border-slate-700 rounded-lg px-4 py-2"
                  >
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name} ({category.count})
                      </option>
                    ))}
                  </select>
                </motion.div>

                {/* Alert Banners */}
                <div className="space-y-3 mb-6">
                  <motion.div
                    className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg px-4 py-3 flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <motion.div
                      className="w-2 h-2 bg-purple-500 rounded-full"
                      animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <p className="text-sm text-purple-300">
                      เข้าชมร้านค้าครั้งสุดท้ายเมื่อนานมาแล้ว ลองดูสินค้าใหม่กันเถอะ!
                    </p>
                  </motion.div>

                  <motion.div
                    className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 rounded-lg px-4 py-3 flex items-center gap-2"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                  >
                    <motion.div
                      className="w-2 h-2 bg-pink-500 rounded-full"
                      animate={{ scale: [1, 1.3, 1], opacity: [1, 0.5, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    />
                    <p className="text-sm text-pink-300">
                      ตรวจสอบยอดเงินของคุณก่อนทำการซื้อสินค้า
                    </p>
                  </motion.div>
                </div>

                {/* Products Grid */}
                <motion.div
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.1,
                      },
                    },
                  }}
                >
                  {products.map((product) => (
                    <motion.div
                      key={product.id}
                      variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 },
                      }}
                    >
                      <ProductCard {...product} />
                    </motion.div>
                  ))}
                </motion.div>
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}