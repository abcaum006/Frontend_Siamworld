import { Link, useLocation } from "react-router";
import { Home, ShoppingBag, CreditCard, Download, ScrollText, Trophy, LogIn } from "lucide-react";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import LoginModal from "./LoginModal";
import UserMenu from "./UserMenu";
import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner";

export default function Navigation() {
  const location = useLocation();
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState<{ username: string; points: number; rp: number } | null>(null);

  // Load user data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (error) {
        console.error("Failed to load user data:", error);
        localStorage.removeItem("user");
      }
    }
  }, []);

  const handleLoginSuccess = (username: string) => {
    // Set user data (mock data for demo)
    const userData = {
      username,
      points: 0,
      rp: 0,
    };
    setUser(userData);
    // Save to localStorage
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    toast.success("ออกจากระบบสำเร็จ", {
      description: "ขอบคุณที่ใช้บริการ",
      duration: 3000,
    });
    setUser(null);
    // Remove from localStorage
    localStorage.removeItem("user");
  };

  const navItems = [
    { name: "หน้าหลัก", path: "/", icon: Home },
    { name: "ร้านค้า", path: "/shop", icon: ShoppingBag },
    { name: "เติมเงิน", path: "/topup", icon: CreditCard },
    { name: "ดาวน์โหลด", path: "/download", icon: Download },
    { name: "กฎกติกา", path: "/rules", icon: ScrollText },
    { name: "อันดับ", path: "/ranking", icon: Trophy },
  ];

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/95 via-purple-900/95 to-slate-900/95 backdrop-blur-md border-b border-purple-500/20"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/">
              <motion.div
                className="flex items-center gap-3"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-lg overflow-hidden shadow-lg"
                  animate={{
                    boxShadow: [
                      "0 0 0px rgba(168, 85, 247, 0)",
                      "0 0 25px rgba(168, 85, 247, 0.6)",
                      "0 0 0px rgba(168, 85, 247, 0)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1643382819053-c7c0bf6600fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5lY3JhZnQlMjBsb2dvJTIwY3ViZXxlbnwxfHx8fDE3NzM4OTAwMDN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Minecraft Logo"
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
                    MMORPG + SOUL
                  </span>
                  <span className="text-xs text-purple-300/70">Minecraft Server</span>
                </div>
              </motion.div>
            </Link>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <Link key={item.path} to={item.path}>
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        variant="ghost"
                        className={`gap-2 transition-all relative ${
                          isActive
                            ? "bg-purple-500/20 text-purple-300 hover:bg-purple-500/30"
                            : "text-slate-300 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.name}
                        {isActive && (
                          <motion.div
                            className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500"
                            layoutId="activeTab"
                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          />
                        )}
                      </Button>
                    </motion.div>
                  </Link>
                );
              })}
            </div>

            {/* Login Button / User Menu */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {user ? (
                <UserMenu
                  username={user.username}
                  points={user.points}
                  rp={user.rp}
                  onLogout={handleLogout}
                />
              ) : (
                <Button
                  onClick={() => setIsLoginOpen(true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white gap-2 shadow-lg"
                >
                  <LogIn className="w-4 h-4" />
                  เข้าสู่ระบบ
                </Button>
              )}
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation */}
      <motion.div
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-slate-900/95 via-purple-900/95 to-slate-900/95 backdrop-blur-md border-t border-purple-500/30"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 100, delay: 0.2 }}
      >
        <div className="grid grid-cols-6 gap-1 p-2">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path}>
                <motion.button
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-all w-full relative ${
                    isActive
                      ? "bg-purple-500/20 text-purple-300"
                      : "text-slate-400 hover:text-white hover:bg-white/10"
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <motion.div
                    animate={isActive ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.div>
                  <span className="text-xs">{item.name}</span>
                  {isActive && (
                    <motion.div
                      className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      layoutId="activeMobileTab"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.button>
              </Link>
            );
          })}
        </div>
      </motion.div>

      <LoginModal open={isLoginOpen} onOpenChange={setIsLoginOpen} onLoginSuccess={handleLoginSuccess} />
    </>
  );
}