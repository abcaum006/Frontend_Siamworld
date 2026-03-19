import Navigation from "../components/Navigation";
import SocialButtons from "../components/SocialButtons";
import MinecraftBackground from "../components/MinecraftBackground";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Shield, AlertTriangle, Ban, Users, Heart, Swords, CheckCircle } from "lucide-react";
import { motion } from "motion/react";

export default function Rules() {
  const ruleCategories = [
    {
      title: "กฎทั่วไป",
      icon: Shield,
      color: "from-purple-500 to-pink-500",
      rules: [
        "ห้ามใช้ภาษาที่ไม่สุภาพหรือดูหมิ่นผู้อื่น",
        "ห้ามสแปมข้อความในแชท",
        "ห้ามใช้ชื่อผู้เล่นที่ไม่เหมาะสม",
        "เคารพผู้เล่นคนอื่นและทีมงาน",
      ],
    },
    {
      title: "กฎการเล่น",
      icon: Swords,
      color: "from-blue-500 to-cyan-500",
      rules: [
        "ห้ามใช้โปรแกรมโกง (Hack/Cheat)",
        "ห้าม Exploit หรือใช้ช่องโหว่ในเกม",
        "ห้าม Grief หรือทำลายสิ่งก่อสร้างของผู้อื่น",
        "ห้าม PVP ในพื้นที่ปลอดภัย",
      ],
    },
    {
      title: "กฎการค้าขาย",
      icon: Users,
      color: "from-green-500 to-emerald-500",
      rules: [
        "ห้ามโกงในการซื้อขายไอเทม",
        "ห้ามขายไอเทมที่ได้มาด้วยวิธีผิดกฎ",
        "ห้ามสร้างร้านค้าในพื้นที่สาธารณะ",
        "ต้องมีหลักฐานการทำธุรกรรมทุกครั้ง",
      ],
    },
  ];

  const penalties = [
    { level: "เตือน", description: "การฝ่าฝืนครั้งแรก", color: "yellow" },
    { level: "Mute 1 ชั่วโมง", description: "การฝ่าฝืนครั้งที่สอง", color: "orange" },
    { level: "Ban 1 วัน", description: "การฝ่าฝืนครั้งที่สาม", color: "red" },
    { level: "Ban ถาวร", description: "การฝ่าฝืนร้ายแรงหรือซ้ำซาก", color: "purple" },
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
            <div className="text-center mb-10">
              <div className="inline-block mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto">
                  <Shield className="w-10 h-10 text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-3">
                กฎกติกาเซิร์ฟเวอร์
              </h1>
              <p className="text-slate-400">
                กรุณาอ่านและปฏิบัติตามกฎกติกาเพื่อประสบการณ์การเล่นที่ดีของทุกคน
              </p>
            </div>

            {/* Important Notice */}
            <Card className="bg-gradient-to-br from-red-900/30 to-orange-900/30 border-red-500/30 mb-8">
              <CardContent className="p-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-red-500/20 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-red-400" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-red-300 mb-2">ข้อควรระวัง</h3>
                    <p className="text-slate-300">
                      การไม่ปฏิบัติตามกฎกติกาจะส่งผลให้ถูกลงโทษตามระดับความร้ายแรง
                      ทีมงานขอสงวนสิทธิ์ในการตัดสินใจลงโทษในกรณีที่ไม่ได้ระบุไว้
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Rules Categories */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {ruleCategories.map((category, index) => {
                const Icon = category.icon;
                return (
                  <Card
                    key={index}
                    className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20 hover:border-purple-500/40 transition-all"
                  >
                    <CardHeader>
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center mb-3`}
                      >
                        <Icon className="w-7 h-7 text-white" />
                      </div>
                      <CardTitle className="text-white">{category.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-3">
                        {category.rules.map((rule, ruleIndex) => (
                          <li key={ruleIndex} className="flex gap-2 text-slate-300 text-sm">
                            <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                            <span>{rule}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Penalty System */}
            <Card className="bg-gradient-to-br from-slate-900/80 to-purple-900/30 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Ban className="w-6 h-6 text-red-400" />
                  ระบบการลงโทษ
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {penalties.map((penalty, index) => (
                    <div
                      key={index}
                      className="bg-slate-800/50 rounded-lg p-4 border-l-4 border-opacity-50"
                      style={{
                        borderLeftColor:
                          penalty.color === "yellow"
                            ? "#EAB308"
                            : penalty.color === "orange"
                            ? "#F97316"
                            : penalty.color === "red"
                            ? "#EF4444"
                            : "#A855F7",
                      }}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            penalty.color === "yellow"
                              ? "bg-yellow-500"
                              : penalty.color === "orange"
                              ? "bg-orange-500"
                              : penalty.color === "red"
                              ? "bg-red-500"
                              : "bg-purple-500"
                          }`}
                        ></div>
                        <span className="font-semibold text-white">{penalty.level}</span>
                      </div>
                      <p className="text-slate-400 text-sm">{penalty.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-slate-700">
                  <p className="text-slate-300 text-sm">
                    <strong className="text-white">หมายเหตุ:</strong> กรณีการกระทำที่ร้ายแรง
                    เช่น การใช้โปรแกรมโกง อาจถูก Ban ถาวรทันทีโดยไม่ต้องเตือน
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <div className="mt-8 text-center">
              <Card className="bg-gradient-to-br from-purple-900/40 to-pink-900/40 border-purple-500/30">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2">
                    มีคำถามเกี่ยวกับกฎกติกา?
                  </h3>
                  <p className="text-slate-300 mb-4">
                    ติดต่อทีมงานผ่านช่องทาง Discord หรือ Facebook ของเรา
                  </p>
                  <div className="flex gap-3 justify-center">
                    <div className="px-4 py-2 bg-blue-500/20 rounded-lg border border-blue-500/30 text-blue-300">
                      Discord: gameserver.gg
                    </div>
                    <div className="px-4 py-2 bg-purple-500/20 rounded-lg border border-purple-500/30 text-purple-300">
                      Facebook: @gameserver
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}