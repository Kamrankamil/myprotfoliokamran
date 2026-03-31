import ProfileDetails from "@/components/ProfileDetails";
import Projects from "@/components/Projects";
import ScrollyCanvas from "@/components/ScrollyCanvas";

export default function HomePage() {
  return (
    <main className="bg-[#121212]">
      <ScrollyCanvas />
      <Projects />
      <ProfileDetails />
    </main>
  );
}