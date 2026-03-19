import { ShoppingCart, Coins } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  sold?: number;
  tag?: string;
}

export default function ProductCard({ name, price, image, sold, tag }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Card className="group overflow-hidden bg-gradient-to-br from-slate-900/80 to-purple-900/20 border-slate-700 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-500/20 relative">
        {/* Glow effect on hover */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none"
          animate={isHovered ? { opacity: [0.1, 0.2, 0.1] } : { opacity: 0 }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <CardContent className="p-0 relative">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-slate-800/50">
            <motion.img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.15 }}
              transition={{ duration: 0.4 }}
            />
            
            {/* Overlay gradient on hover */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"
              initial={{ opacity: 0 }}
              animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            
            {tag && (
              <motion.div
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <Badge className="absolute top-3 left-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 shadow-lg">
                  {tag}
                </Badge>
              </motion.div>
            )}
            
            {sold !== undefined && (
              <motion.div
                className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-slate-300"
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                ขายแล้ว {sold}
              </motion.div>
            )}
          </div>

          {/* Content */}
          <div className="p-4 space-y-3">
            <motion.h3
              className="font-semibold text-white line-clamp-2 group-hover:text-purple-300 transition-colors"
              animate={isHovered ? { x: [0, 2, 0] } : { x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {name}
            </motion.h3>

            <div className="flex items-center justify-between">
              <motion.div
                className="flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div
                  animate={{ rotate: isHovered ? [0, 360] : 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Coins className="w-5 h-5 text-yellow-500" />
                </motion.div>
                <motion.span
                  className="text-xl font-bold text-yellow-500"
                  animate={isHovered ? { scale: [1, 1.1, 1] } : { scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  {price}
                </motion.span>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white gap-2 shadow-lg"
                >
                  <ShoppingCart className="w-4 h-4" />
                  ซื้อ
                </Button>
              </motion.div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}