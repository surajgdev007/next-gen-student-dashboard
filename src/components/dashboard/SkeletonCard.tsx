export default function SkeletonCard() {
  return (
    <div
      className="
        relative overflow-hidden
        rounded-3xl
        border border-white/10
        bg-white/5
        p-6
        backdrop-blur-xl
      "
    >

      <div className="
        absolute inset-0
        animate-pulse
        bg-gradient-to-r
        from-transparent
        via-white/5
        to-transparent
      " />

      <div className="relative z-10">

        <div className="
          h-8 w-8 rounded-xl
          bg-white/10
        " />

        <div className="
          mt-6 h-5 w-40
          rounded bg-white/10
        " />

        <div className="
          mt-6 h-3 w-full
          rounded-full bg-white/10
        " />

      </div>
    </div>
  );
}