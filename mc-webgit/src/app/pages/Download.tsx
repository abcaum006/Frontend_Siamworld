import Navigation from "../components/Navigation";
import SocialButtons from "../components/SocialButtons";
import MinecraftBackground from "../components/MinecraftBackground";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Download as DownloadIcon, FileText, Package, Image, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function Download() {
  const downloadItems = [
    {
      id: 1,
      name: "Game Client",
      description: "ดาวน์โหลดไฟล์เกมหลักเพื่อเริ่มเล่น",
      size: "2.5 GB",
      version: "v1.20.4",
      icon: Package,
      color: "from-purple-500 to-pink-500",
    },
    {
      id: 2,
      name: "Resource Pack",
      description: "ชุด Resource Pack สำหรับกราฟิกที่สวยงาม",
      size: "150 MB",
      version: "v2.0",
      icon: Image,
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: 3,
      name: "Server Rules PDF",
      description: "กฎกติกาของเซิร์ฟเวอร์ฉบับเต็ม",
      size: "2 MB",
      version: "2024",
      icon: FileText,
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative">
      <MinecraftBackground />
      
      <div className="relative z-10">
        <Navigation />
        <SocialButtons />

        <div className="pt-24 pb-20 px-4">
          <div className="container mx-auto max-w-5xl">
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
                <DownloadIcon className="w-8 h-8 text-purple-400" />
              </motion.div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
                ดาวน์โหลด
              </h1>
              <p className="text-slate-400">
                ดาวน์โหลดไฟล์และทรัพยากรที่จำเป็นสำหรับการเล่นเกม
              </p>
            </motion.div>

            {/* Download Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {downloadItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20 hover:border-purple-500/40 transition-all group h-full">
                      <CardContent className="p-6">
                        <motion.div
                          className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                        >
                          <Icon className="w-8 h-8 text-white" />
                        </motion.div>

                        <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                        <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                          {item.description}
                        </p>

                        <div className="flex items-center justify-between mb-4 text-sm">
                          <span className="text-slate-500">ขนาด: {item.size}</span>
                          <span className="text-purple-400">{item.version}</span>
                        </div>

                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white gap-2">
                            <DownloadIcon className="w-4 h-4" />
                            ดาวน์โหลด
                          </Button>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Server Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20 mb-6">
                <CardHeader>
                  <CardTitle className="text-white">ข้อมูลเซิร์ฟเวอร์</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <motion.div
                        className="bg-slate-800/50 rounded-lg p-4"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="text-slate-400 text-sm mb-1">Server IP</p>
                        <p className="text-white font-mono text-lg">play.hopermon.online</p>
                      </motion.div>
                      <motion.div
                        className="bg-slate-800/50 rounded-lg p-4"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="text-slate-400 text-sm mb-1">Server Port</p>
                        <p className="text-white font-mono text-lg">25565</p>
                      </motion.div>
                    </div>

                    <div className="space-y-3">
                      <motion.div
                        className="bg-slate-800/50 rounded-lg p-4"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="text-slate-400 text-sm mb-1">Version</p>
                        <p className="text-white font-mono text-lg">1.20.4 - 1.21</p>
                      </motion.div>
                      <motion.div
                        className="bg-slate-800/50 rounded-lg p-4"
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      >
                        <p className="text-slate-400 text-sm mb-1">Players Online</p>
                        <div className="flex items-center gap-2">
                          <motion.div
                            className="w-2 h-2 bg-green-500 rounded-full"
                            animate={{ opacity: [1, 0.5, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          />
                          <p className="text-white font-mono text-lg">128 / 500</p>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Installation Guide */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border-blue-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    วิธีการติดตั้ง
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-3 text-slate-300">
                    <motion.li
                      className="flex gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 }}
                    >
                      <span className="flex-shrink-0 w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400 text-sm">
                        1
                      </span>
                      <span>ดาวน์โหลด Game Client และติดตั้งตามขั้นตอน</span>
                    </motion.li>
                    <motion.li
                      className="flex gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 }}
                    >
                      <span className="flex-shrink-0 w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400 text-sm">
                        2
                      </span>
                      <span>เปิดเกมและเลือก Multiplayer</span>
                    </motion.li>
                    <motion.li
                      className="flex gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.8 }}
                    >
                      <span className="flex-shrink-0 w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400 text-sm">
                        3
                      </span>
                      <span>กด Add Server และกรอก Server IP</span>
                    </motion.li>
                    <motion.li
                      className="flex gap-3"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.9 }}
                    >
                      <span className="flex-shrink-0 w-6 h-6 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400 text-sm">
                        4
                      </span>
                      <span>เชื่อมต่อกับเซิร์ฟเวอร์และเริ่มเล่น!</span>
                    </motion.li>
                  </ol>

                  <div className="mt-6 pt-6 border-t border-slate-700">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        variant="outline"
                        className="border-blue-500/50 text-blue-300 hover:bg-blue-500/20 gap-2"
                      >
                        <ExternalLink className="w-4 h-4" />
                        ดูคู่มือฉบับเต็ม
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
