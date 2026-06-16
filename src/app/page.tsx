import Sidebar from "../components/dashboard/Sidebar";
import HeroCard from "../components/dashboard/HeroCard";
import CourseCard from "../components/dashboard/CourseCard";
import ActivityCard from "../components/dashboard/ActivityCard";
import StaggerContainer from "../components/dashboard/StaggerContainer";
import FloatingBlobs from "../components/dashboard/FloatingBlobs";
import StatsCard from "../components/dashboard/StatsCard";
import OverviewCard from "../components/dashboard/OverviewCard";

import { supabase } from "../lib/supabase";

export default async function HomePage() {

  const { data: courses, error } = await supabase.from("courses").select("*");

  console.log("DATA:", courses);
  console.log("ERROR:", error);

  if (error) {
    return (
      <main
        className="
        flex min-h-screen
        items-center justify-center
        text-white
      "
      >
        Failed to load courses
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-screen max-w-[1600px] p-8">
      <FloatingBlobs />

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
        <Sidebar />

        {/* Main Content */}
        <section className="grid gap-8 lg:col-span-3">
          <StaggerContainer>
            {/* Top Bento Section */}
            <section
              className="
              grid gap-8
              lg:grid-cols-3
            "
            >
              {/* Hero */}
              <div className="lg:col-span-2">
                <HeroCard />
              </div>

              {/* Overview */}
              <OverviewCard />
            </section>

            {/* Stats */}
            <StatsCard />

            {/* Course Grid */}
            <section
              className="
              grid gap-8
              md:grid-cols-2
            "
            >
              {courses?.map((course) => (
                <CourseCard
                  key={course.id}
                  title={course.title}
                  progress={course.progress}
                  icon_name={course.icon_name}
                />
              ))}

              {/* Activity */}
              <div className="md:col-span-2">
                <ActivityCard />
              </div>
            </section>
          </StaggerContainer>
        </section>
      </section>
    </main>
  );
}
