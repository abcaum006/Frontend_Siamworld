import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "./ui/dialog";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { User, Lock, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface LoginModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onLoginSuccess: (username: string) => void;
}

export default function LoginModal({ open, onOpenChange, onLoginSuccess }: LoginModalProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation: Check if fields are empty
    if (!username.trim() || !password.trim()) {
      toast.error("กรุณากรอกข้อมูลให้ครบถ้วน", {
        description: "โปรดกรอกชื่อผู้ใช้และรหัสผ่าน",
        duration: 1500,
        position: "top-center"
      });
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Mock login validation - for demo, accept username "admin" or "demo" with any password
      if (username.toLowerCase() === "admin" || username.toLowerCase() === "demo" || username.length >= 3) {
        // Login success
        toast.success("เข้าสู่ระบบสำเร็จ", {
          description: `ยินดีต้อนรับ ${username}!`,
          duration: 1500,
          position: "top-center"
        });
        onLoginSuccess(username);
        onOpenChange(false);
        setUsername("");
        setPassword("");
      } else {
        // Login failed
        toast.error("เข้าสู่ระบบไม่สำเร็จ", {
          description: "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง",
          duration: 1500,
          position: "top-center"
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md bg-gradient-to-br from-slate-900 to-purple-900 border-purple-500/30">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <ShoppingBag className="w-8 h-8 text-white" />
            </div>
          </div>
          <DialogTitle className="text-center text-2xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            เข้าสู่ระบบ
          </DialogTitle>
          <DialogDescription className="text-center text-slate-400 text-sm">
            กรุณากรอกข้อมูลเพื่อเข้าสู่ระบบร้านค้า
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleLogin} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-slate-300">
              ชื่อผู้ใช้ Minecraft
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                id="username"
                type="text"
                placeholder="ชื่อผู้ใช้ Minecraft"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-300">
              รหัสผ่าน
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                id="password"
                type="password"
                placeholder="รหัสผ่าน"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-purple-500"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-6 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
          </Button>

          <p className="text-center text-sm text-slate-400">
            หากพบปัญหาการเข้าสู่ระบบ โปรดติดต่อทีมงาน
            {/* ยังไม่มีบัญชี?{" "}
            <button
              type="button"
              className="text-purple-400 hover:text-purple-300 underline"
              onClick={() => {
                 Handle register 
              }}
            >
              สมัครสมาชิก
            </button> */}
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}