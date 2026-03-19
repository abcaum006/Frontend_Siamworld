import { Dialog, DialogContent, DialogTitle, DialogDescription } from "./ui/dialog";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import { Ticket, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { motion } from "motion/react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface CouponDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CouponDialog({ open, onOpenChange }: CouponDialogProps) {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleRedeem = (e: React.FormEvent) => {
    e.preventDefault();

    if (!code.trim()) {
      toast.error("กรุณากรอกรหัสคูปอง");
      return;
    }

    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Mock validation
      if (code.toUpperCase() === "WELCOME2024" || code.length >= 5) {
        toast.success("ใช้งานคูปองสำเร็จ!", {
          description: `คุณได้รับรางวัลจากโค้ด ${code}`,
          duration: 3000,
        });
        setCode("");
        onOpenChange(false);
      } else {
        toast.error("รหัสคูปองไม่ถูกต้อง", {
          description: "กรุณาตรวจสอบรหัสคูปองอีกครั้ง",
          duration: 3000,
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md p-0 bg-gradient-to-br from-slate-900 to-slate-800 border-red-500/30 overflow-hidden">
        <VisuallyHidden>
          <DialogTitle>ใช้งานคูปอง</DialogTitle>
          <DialogDescription>กรอกรหัสคูปองเพื่อรับรางวัล</DialogDescription>
        </VisuallyHidden>

        {/* Red Header Section */}
        <div className="relative bg-gradient-to-br from-red-600 to-red-700 p-8 pt-12">
          {/* Close Button */}
          {/* <button
            onClick={() => onOpenChange(false)}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-red-800/50 hover:bg-red-800/70 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </button> */}

          {/* Icon */}
          <motion.div
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-red-500/30 border-4 border-red-400/30 flex items-center justify-center backdrop-blur-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
          >
            <Ticket className="w-12 h-12 text-white" />
          </motion.div>

          {/* Title */}
          <h2 className="text-3xl font-bold text-white text-center mb-2">
            ใช้งานคูปอง
          </h2>
          <p className="text-red-100 text-center">Redeem Code</p>
        </div>

        {/* Form Section */}
        <form onSubmit={handleRedeem} className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="code" className="text-slate-300 text-lg">
              รหัสคูปอง (Code)
            </Label>
            <Input
              id="code"
              type="text"
              placeholder="XXXXX-XXXXX-XXXXX"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className="bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-600 text-center text-xl tracking-wider py-6 focus:border-red-500"
            />
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white py-6 text-xl font-bold shadow-lg disabled:opacity-50"
          >
            {isLoading ? "กำลังตรวจสอบ..." : "ใช้งานคูปอง"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}