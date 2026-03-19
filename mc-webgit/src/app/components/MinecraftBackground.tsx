import minecraftBg from "../../assets/47547c4c940c7c98fd12c28f4e40c706d91bfd2c.png";

export default function MinecraftBackground() {
  return (
    <>
      {/* Minecraft Background Image */}
      <div
        className="fixed inset-0 z-0 opacity-30"
        style={{
          backgroundImage: `url('${minecraftBg}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Overlay for better readability */}
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-slate-950/80 via-purple-950/60 to-slate-950/80" />
    </>
  );
}
