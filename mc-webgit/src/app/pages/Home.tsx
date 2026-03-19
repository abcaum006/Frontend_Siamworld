import { Link } from "react-router";
import { ShoppingBag, CreditCard, Sparkles, Users, Shield, Zap } from "lucide-react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import Navigation from "../components/Navigation";
import SocialButtons from "../components/SocialButtons";
import MinecraftBackground from "../components/MinecraftBackground";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden relative">
      <MinecraftBackground />

      <div className="relative z-10">
        <Navigation />
        <SocialButtons />

        {/* Hero Section */}
        <section className="relative pt-32 pb-10 px-4 overflow-hidden">
          {/* Animated Background with Parallax - Purple/Pink Colors */}
          <div className="absolute inset-0 opacity-30">
            <motion.div
              className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl"
              animate={{
                x: mousePosition.x,
                y: mousePosition.y,
                scale: [1, 1.2, 1],
              }}
              transition={{
                x: { type: "spring", stiffness: 50, damping: 30 },
                y: { type: "spring", stiffness: 50, damping: 30 },
                scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              }}
            />
            <motion.div
              className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500 rounded-full blur-3xl"
              animate={{
                x: -mousePosition.x,
                y: -mousePosition.y,
                scale: [1, 1.1, 1],
              }}
              transition={{
                x: { type: "spring", stiffness: 50, damping: 30 },
                y: { type: "spring", stiffness: 50, damping: 30 },
                scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              }}
            />
            <motion.div
              className="absolute top-1/2 left-1/2 w-64 h-64 bg-blue-500 rounded-full blur-3xl"
              animate={{
                x: mousePosition.x * 0.5,
                y: mousePosition.y * 0.5,
                scale: [1, 1.3, 1],
              }}
              transition={{
                x: { type: "spring", stiffness: 50, damping: 30 },
                y: { type: "spring", stiffness: 50, damping: 30 },
                scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              }}
            />
          </div>

          {/* Floating Particles */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-purple-400 rounded-full"
              initial={{
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                opacity: 0,
              }}
              animate={{
                y: [null, Math.random() * window.innerHeight],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                delay: Math.random() * 5,
              }}
            />
          ))}

          <div className="container mx-auto relative z-10">
            <div className="text-center max-w-4xl mx-auto">
              <motion.div
                className="inline-block mb-6"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/20 rounded-full border border-purple-500/30">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  >
                    <Sparkles className="w-4 h-4 text-purple-400" />
                  </motion.div>
                  <span className="text-purple-300 text-sm">ยินดีต้อนรับสู่ร้านค้าของเรา</span>
                </div>
              </motion.div>

              <motion.h1
                className="text-5xl md:text-7xl font-bold mb-6"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <motion.span
                  className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent inline-block"
                  animate={{
                    backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                  }}
                  transition={{ duration: 5, repeat: Infinity }}
                  style={{ backgroundSize: "200% 100%" }}
                >
                  MMORPG + SOUL
                </motion.span>
              </motion.h1>

              <motion.p
                className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                ไม่มีระบบเสี่ยงโชค แค่ซื้อในแบบที่ 100% ไม่ต้องเสี่ยง{" "}
                <br className="hidden md:block" />
                แค่เติมเงิน แล้วซื้อของที่ต้องการทันที!
              </motion.p>

              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
              >
                <Link to="/shop">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-purple-500/50 transition-all gap-2"
                    >
                      <ShoppingBag className="w-5 h-5" />
                      ไปที่ร้านค้า
                    </Button>
                  </motion.div>
                </Link>

                <Link to="/topup">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-purple-500/50 text-purple-300 hover:bg-purple-500/20 px-8 py-6 text-lg rounded-xl gap-2"
                    >
                      <CreditCard className="w-5 h-5" />
                      เติมเงิน
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>

              {/* Feature Cards */}
              <div className="grid md:grid-cols-3 gap-6 mt-12">
                {[
                  {
                    icon: Users,
                    title: "Community 100%",
                    description: "ชุมชนเข้มแข็ง พร้อมช่วยเหลือตลอดเวลา",
                    gradient: "from-slate-900/80 to-purple-900/30",
                    borderColor: "border-purple-500/20 hover:border-purple-500/40",
                    iconBg: "bg-purple-500/20",
                    iconColor: "text-purple-400",
                    delay: 0.8,
                  },
                  {
                    icon: Shield,
                    title: "ปลอดภัย 100%",
                    description: "ระบบการชำระเงินที่ปลอดภัย มั่นใจได้",
                    gradient: "from-slate-900/80 to-pink-900/30",
                    borderColor: "border-pink-500/20 hover:border-pink-500/40",
                    iconBg: "bg-pink-500/20",
                    iconColor: "text-pink-400",
                    delay: 1.0,
                  },
                  {
                    icon: Zap,
                    title: "รับไอเทมทันที",
                    description: "ไม่ต้องรอนาน รับไอเทมในเกมทันที",
                    gradient: "from-slate-900/80 to-purple-900/30",
                    borderColor: "border-purple-500/20 hover:border-purple-500/40",
                    iconBg: "bg-purple-500/20",
                    iconColor: "text-purple-400",
                    delay: 1.2,
                  },
                ].map((feature, index) => {
                  const Icon = feature.icon;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: feature.delay }}
                      whileHover={{ y: -10, scale: 1.02 }}
                    >
                      <Card
                        className={`bg-gradient-to-br ${feature.gradient} ${feature.borderColor} transition-all`}
                      >
                        <CardContent className="p-6 text-center">
                          <motion.div
                            className={`w-12 h-12 ${feature.iconBg} rounded-lg flex items-center justify-center mx-auto mb-4`}
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            <Icon className={`w-6 h-6 ${feature.iconColor}`} />
                          </motion.div>
                          <h3 className="text-lg font-semibold text-white mb-2">
                            {feature.title}
                          </h3>
                          <p className="text-slate-400 text-sm">{feature.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-16 px-4 bg-gradient-to-b from-transparent to-slate-900/50">
          <div className="container mx-auto">
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {[
                {
                  to: "/shop",
                  icon: ShoppingBag,
                  title: "ร้านค้า",
                  description: "เลือกซื้อไอเทมที่ต้องการ",
                  gradient: "from-purple-900/40 to-slate-900/60",
                  borderColor: "border-purple-500/30 hover:border-purple-500/60",
                  iconBg: "bg-purple-500/20",
                  iconColor: "text-purple-400",
                  buttonBg: "bg-purple-500/20 hover:bg-purple-500/30",
                  buttonText: "text-purple-300",
                  buttonBorder: "border-purple-500/30",
                  delay: 1.4,
                },
                {
                  to: "/topup",
                  icon: CreditCard,
                  title: "เติมเงิน",
                  description: "ระบบเติมเงินออนไลน์",
                  gradient: "from-pink-900/40 to-slate-900/60",
                  borderColor: "border-pink-500/30 hover:border-pink-500/60",
                  iconBg: "bg-pink-500/20",
                  iconColor: "text-pink-400",
                  buttonBg: "bg-pink-500/20 hover:bg-pink-500/30",
                  buttonText: "text-pink-300",
                  buttonBorder: "border-pink-500/30",
                  delay: 1.6,
                },
              ].map((action, index) => {
                const Icon = action.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: action.delay }}
                    whileHover={{ scale: 1.03 }}
                  >
                    <Card
                      className={`group cursor-pointer bg-gradient-to-br ${action.gradient} ${action.borderColor} transition-all overflow-hidden relative`}
                    >
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                        initial={{ x: "-100%" }}
                        whileHover={{ x: "100%" }}
                        transition={{ duration: 0.6 }}
                      />
                      <Link to={action.to}>
                        <CardContent className="p-8 relative z-10">
                          <div className="flex items-center gap-4 mb-4">
                            <motion.div
                              className={`w-16 h-16 ${action.iconBg} rounded-xl flex items-center justify-center`}
                              whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                              transition={{ duration: 0.5 }}
                            >
                              <Icon className={`w-8 h-8 ${action.iconColor}`} />
                            </motion.div>
                            <div>
                              <h3 className="text-2xl font-bold text-white mb-1">
                                {action.title}
                              </h3>
                              <p className="text-slate-400">{action.description}</p>
                            </div>
                          </div>
                          <Button
                            className={`w-full ${action.buttonBg} ${action.buttonText} border ${action.buttonBorder}`}
                          >
                            {action.title === "ร้านค้า" ? "เข้าสู่ร้านค้า" : "เติมเงินทันที"} →
                          </Button>
                        </CardContent>
                      </Link>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Footer */}
        <motion.footer
          className="py-8 px-4 border-t border-slate-800"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <div className="container mx-auto text-center text-slate-400 text-sm">
            <p>© 2024 MMORPG + SOUL STORE. All Rights Reserved.</p>
            <p className="mt-2">Developed with ❤️ for our community</p>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}