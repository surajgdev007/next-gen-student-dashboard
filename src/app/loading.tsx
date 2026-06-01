import SkeletonCard from "../components/dashboard/SkeletonCard";

export default function Loading() {
  return (
    <main className="
      mx-auto min-h-screen
      max-w-[1600px]
      p-8
    ">

      <section
        className="
          grid grid-cols-1
          items-start
          gap-8
          md:grid-cols-[80px_1fr]
          lg:grid-cols-[260px_1fr]
        "
      >

        {/* Sidebar */}
        <div className="
          sticky top-8
          hidden h-[300px]
          rounded-3xl
          border border-white/10
          bg-white/5
          md:block
        " />

        {/* Main Content */}
        <section className="grid gap-8">

          {/* Top Bento */}
          <section className="
            grid gap-8
            lg:grid-cols-3
          ">

            <div className="
              min-h-[260px]
              animate-pulse
              rounded-3xl
              border border-white/10
              bg-white/5
            " />

            <div className="
              min-h-[260px]
              animate-pulse
              rounded-3xl
              border border-white/10
              bg-white/5
            " />

          </section>

          {/* Stats */}
          <div className="
            h-[140px]
            animate-pulse
            rounded-3xl
            border border-white/10
            bg-white/5
          " />

          {/* Cards */}
          <section className="
            grid gap-8
            md:grid-cols-2
          ">

            {Array.from({ length: 4 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}

          </section>

        </section>

      </section>

    </main>
  );
}