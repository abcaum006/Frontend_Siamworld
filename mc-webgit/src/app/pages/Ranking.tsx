import Navigation from "../components/Navigation";
import SocialButtons from "../components/SocialButtons";
import MinecraftBackground from "../components/MinecraftBackground";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Trophy, Crown, TrendingUp, Users, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export default function Ranking() {
  const topPlayers = [
    {
      rank: 1,
      name: "PlayerOne",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=PlayerOne",
      level: 99,
      points: 15420,
      kills: 2341,
      deaths: 523,
    },
    {
      rank: 2,
      name: "GameMaster",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=GameMaster",
      level: 95,
      points: 14230,
      kills: 2103,
      deaths: 612,
    },
    {
      rank: 3,
      name: "ProGamer",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=ProGamer",
      level: 92,
      points: 13580,
      kills: 1987,
      deaths: 589,
    },
    {
      rank: 4,
      name: "DragonSlayer",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=DragonSlayer",
      level: 88,
      points: 12940,
      kills: 1856,
      deaths: 654,
    },
    {
      rank: 5,
      name: "NinjaWarrior",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=NinjaWarrior",
      level: 85,
      points: 11820,
      kills: 1742,
      deaths: 701,
    },
    {
      rank: 6,
      name: "ShadowKnight",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=ShadowKnight",
      level: 82,
      points: 10950,
      kills: 1623,
      deaths: 738,
    },
    {
      rank: 7,
      name: "MysticMage",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=MysticMage",
      level: 79,
      points: 10230,
      kills: 1541,
      deaths: 782,
    },
    {
      rank: 8,
      name: "ThunderStrike",
      avatar: "https://api.dicebear.com/7.x/adventurer/svg?seed=ThunderStrike",
      level: 76,
      points: 9680,
      kills: 1478,
      deaths: 821,
    },
  ];

  const getRankBg = (rank: number) => {
    switch (rank) {
      case 1:
        return "from-yellow-500/20 to-orange-500/20 border-yellow-500/40";
      case 2:
        return "from-slate-500/20 to-slate-600/20 border-slate-400/40";
      case 3:
        return "from-amber-600/20 to-amber-700/20 border-amber-600/40";
      default:
        return "from-slate-900/80 to-purple-900/30 border-purple-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative">
      <MinecraftBackground />
      
      <div className="relative z-10">
        <Navigation />
        <SocialButtons />

        <div className="pt-24 pb-20 px-4">
          <div className="container mx-auto max-w-6xl">
            {/* Header */}
            <motion.div
              className="text-center mb-10"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                className="inline-block mb-4"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, type: "spring", stiffness: 200 }}
              >
                <motion.div
                  className="w-20 h-20 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto"
                  animate={{
                    boxShadow: [
                      "0 0 0px rgba(234, 179, 8, 0)",
                      "0 0 40px rgba(234, 179, 8, 0.5)",
                      "0 0 0px rgba(234, 179, 8, 0)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Trophy className="w-10 h-10 text-white" />
                </motion.div>
              </motion.div>
              <motion.h1
                className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-3"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                อันดับผู้เล่น
              </motion.h1>
              <motion.p
                className="text-slate-400"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                ติดตามอันดับและความสำเร็จของผู้เล่นชั้นนำ
              </motion.p>
            </motion.div>

            {/* Stats Overview */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { icon: TrendingUp, value: "1,234", label: "ผู้เล่นทั้งหมด", gradient: "from-purple-900/40 to-pink-900/40", border: "border-purple-500/30", color: "text-purple-400" },
                { icon: Sparkles, value: "45,678", label: "การต่อสู้ทั้งหมด", gradient: "from-blue-900/40 to-cyan-900/40", border: "border-blue-500/30", color: "text-blue-400" },
                { icon: Users, value: "890K", label: "คะแนนรวม", gradient: "from-green-900/40 to-emerald-900/40", border: "border-green-500/30", color: "text-green-400" },
                { icon: Trophy, value: "128", label: "ออนไลน์", gradient: "from-yellow-900/40 to-orange-900/40", border: "border-yellow-500/30", color: "text-yellow-400" },
              ].map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                  >
                    <Card className={`bg-gradient-to-br ${stat.gradient} ${stat.border}`}>
                      <CardContent className="p-4 text-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                          <Icon className={`w-8 h-8 ${stat.color} mx-auto mb-2`} />
                        </motion.div>
                        <motion.p
                          className="text-2xl font-bold text-white"
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {stat.value}
                        </motion.p>
                        <p className="text-xs text-slate-400">{stat.label}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            {/* Top 3 Podium */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {/* 2nd Place */}
              <motion.div
                className="md:order-1 order-2"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card
                  className={`bg-gradient-to-br ${getRankBg(2)} hover:border-slate-300 transition-all`}
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      <div className="inline-block relative">
                        <motion.div
                          animate={{ rotate: [0, 5, -5, 0] }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          <Avatar className="w-24 h-24 border-4 border-slate-300">
                            <AvatarImage src={topPlayers[1].avatar} />
                            <AvatarFallback>{topPlayers[1].name[0]}</AvatarFallback>
                          </Avatar>
                        </motion.div>
                        <motion.div
                          className="absolute -top-2 -right-2 w-10 h-10 bg-slate-300 rounded-full flex items-center justify-center border-2 border-slate-900"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          <span className="text-slate-900 font-bold">2</span>
                        </motion.div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{topPlayers[1].name}</h3>
                    <Badge className="bg-slate-500/20 text-slate-300 mb-3">
                      Level {topPlayers[1].level}
                    </Badge>
                    <div className="space-y-1 text-sm text-slate-300">
                      <p>คะแนน: {topPlayers[1].points.toLocaleString()}</p>
                      <p>K/D: {topPlayers[1].kills}/{topPlayers[1].deaths}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* 1st Place */}
              <motion.div
                className="md:order-2 order-1"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="md:scale-110 md:-mt-4">
                  <Card
                    className={`bg-gradient-to-br ${getRankBg(1)} hover:border-yellow-300 transition-all relative overflow-hidden`}
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-yellow-500/20 to-orange-500/20"
                      animate={{ opacity: [0.2, 0.4, 0.2] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    />
                    <CardContent className="p-6 text-center relative">
                      <div className="mb-4">
                        <div className="inline-block relative">
                          <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Avatar className="w-28 h-28 border-4 border-yellow-400">
                              <AvatarImage src={topPlayers[0].avatar} />
                              <AvatarFallback>{topPlayers[0].name[0]}</AvatarFallback>
                            </Avatar>
                          </motion.div>
                          <motion.div
                            className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full flex items-center justify-center border-2 border-slate-900 shadow-lg"
                            animate={{ rotate: [0, 360] }}
                            transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                          >
                            <Crown className="w-6 h-6 text-slate-900" />
                          </motion.div>
                        </div>
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-1">{topPlayers[0].name}</h3>
                      <Badge className="bg-yellow-500/20 text-yellow-300 mb-3">
                        Level {topPlayers[0].level}
                      </Badge>
                      <div className="space-y-1 text-slate-300">
                        <p>คะแนน: {topPlayers[0].points.toLocaleString()}</p>
                        <p>K/D: {topPlayers[0].kills}/{topPlayers[0].deaths}</p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>

              {/* 3rd Place */}
              <motion.div
                className="md:order-3 order-3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card
                  className={`bg-gradient-to-br ${getRankBg(3)} hover:border-amber-500 transition-all`}
                >
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      <div className="inline-block relative">
                        <motion.div
                          animate={{ rotate: [0, -5, 5, 0] }}
                          transition={{ duration: 3, repeat: Infinity }}
                        >
                          <Avatar className="w-24 h-24 border-4 border-amber-600">
                            <AvatarImage src={topPlayers[2].avatar} />
                            <AvatarFallback>{topPlayers[2].name[0]}</AvatarFallback>
                          </Avatar>
                        </motion.div>
                        <motion.div
                          className="absolute -top-2 -right-2 w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center border-2 border-slate-900"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        >
                          <span className="text-white font-bold">3</span>
                        </motion.div>
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{topPlayers[2].name}</h3>
                    <Badge className="bg-amber-600/20 text-amber-400 mb-3">
                      Level {topPlayers[2].level}
                    </Badge>
                    <div className="space-y-1 text-sm text-slate-300">
                      <p>คะแนน: {topPlayers[2].points.toLocaleString()}</p>
                      <p>K/D: {topPlayers[2].kills}/{topPlayers[2].deaths}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Rest of Rankings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
            >
              <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20">
                <CardHeader>
                  <CardTitle className="text-white">อันดับที่ 4-8</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {topPlayers.slice(3).map((player, index) => (
                      <motion.div
                        key={player.rank}
                        className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/70 transition-all"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.3 + index * 0.1 }}
                        whileHover={{ x: 10, scale: 1.02 }}
                      >
                        <motion.div
                          className="flex items-center justify-center w-8 h-8 bg-purple-500/20 rounded-lg text-purple-300 font-bold"
                          whileHover={{ rotate: 360 }}
                          transition={{ duration: 0.5 }}
                        >
                          {player.rank}
                        </motion.div>

                        <Avatar className="w-12 h-12 border-2 border-purple-500/30">
                          <AvatarImage src={player.avatar} />
                          <AvatarFallback>{player.name[0]}</AvatarFallback>
                        </Avatar>

                        <div className="flex-1">
                          <h4 className="font-semibold text-white">{player.name}</h4>
                          <p className="text-xs text-slate-400">Level {player.level}</p>
                        </div>

                        <div className="hidden sm:flex items-center gap-6 text-sm">
                          <div className="text-center">
                            <p className="text-yellow-400 font-semibold">
                              {player.points.toLocaleString()}
                            </p>
                            <p className="text-xs text-slate-500">คะแนน</p>
                          </div>
                          <div className="text-center">
                            <p className="text-green-400 font-semibold">{player.kills}</p>
                            <p className="text-xs text-slate-500">Kills</p>
                          </div>
                          <div className="text-center">
                            <p className="text-red-400 font-semibold">{player.deaths}</p>
                            <p className="text-xs text-slate-500">Deaths</p>
                          </div>
                        </div>

                        <Badge className="bg-purple-500/20 text-purple-300 hidden md:block">
                          {(player.kills / player.deaths).toFixed(2)} K/D
                        </Badge>
                      </motion.div>
                    ))}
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
