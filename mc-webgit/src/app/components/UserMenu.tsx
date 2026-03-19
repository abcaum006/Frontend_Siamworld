import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown, Ticket, History, KeyRound, LogOut } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useNavigate } from "react-router";
import CouponDialog from "./CouponDialog";
import ChangePasswordDialog from "./ChangePasswordDialog";

interface UserMenuProps {
  username: string;
  points: number;
  rp: number;
  onLogout: () => void;
}

export default function UserMenu({ username, points, rp, onLogout }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isCouponOpen, setIsCouponOpen] = useState(false);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { 
      icon: Ticket, 
      label: "ใช้งานคูปอง", 
      onClick: () => {
        setIsOpen(false);
        setIsCouponOpen(true);
      }
    },
    { 
      icon: History, 
      label: "ประวัติการใช้งาน", 
      onClick: () => {
        setIsOpen(false);
        navigate("/history");
      }
    },
    { 
      icon: KeyRound, 
      label: "เปลี่ยนรหัสผ่าน", 
      onClick: () => {
        setIsOpen(false);
        setIsChangePasswordOpen(true);
      }
    },
    { 
      icon: LogOut, 
      label: "ออกจากระบบ", 
      onClick: onLogout 
    },
  ];

  return (
    <div className="relative">
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/30 hover:to-pink-600/30 border border-purple-500/30 rounded-xl px-4 py-2 transition-all"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1605647540924-852290f6b0d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100"
          alt="Minecraft Avatar"
          className="w-10 h-10 rounded-lg border-2 border-purple-400/50"
        />
        <span className="text-white font-medium">{username}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown className="w-5 h-5 text-purple-300" />
        </motion.div>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Dropdown Menu */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-0 mt-2 w-72 bg-gradient-to-br from-slate-900/98 to-purple-900/98 backdrop-blur-xl border border-purple-500/30 rounded-xl shadow-2xl overflow-hidden z-50"
            >
              {/* User Info Header */}
              <div className="p-4 border-b border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-pink-500/10">
                <div className="flex items-center gap-3 mb-3">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1605647540924-852290f6b0d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=100"
                    alt="Minecraft Avatar"
                    className="w-12 h-12 rounded-lg border-2 border-purple-400/50"
                  />
                  <span className="text-white font-semibold text-lg">{username}</span>
                </div>

                {/* Balance */}
                <div className="text-center text-sm text-slate-400 mb-2">
                  ยอดเงินคงเหลือ
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-800/50 rounded-lg p-2 border border-red-500/20">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                      <div>
                        <div className="text-white font-semibold">{points}</div>
                        <div className="text-xs text-slate-400">POINTS</div>
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-2 border border-yellow-500/20">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                      <div>
                        <div className="text-white font-semibold">{rp}</div>
                        <div className="text-xs text-slate-400">RP</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Menu Items */}
              <div className="p-2">
                {menuItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={index}
                      onClick={() => {
                        item.onClick();
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-purple-500/10 hover:text-white transition-all group"
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className="w-5 h-5 group-hover:text-purple-400 transition-colors" />
                      <span>{item.label}</span>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <CouponDialog open={isCouponOpen} onOpenChange={setIsCouponOpen} />
      <ChangePasswordDialog open={isChangePasswordOpen} onOpenChange={setIsChangePasswordOpen} />
    </div>
  );
}