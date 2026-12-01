import AboutMe from "@/components/AboutMe";
import Footer from "@/components/Footer";
import Projects from "@/components/Projects";
import SayHello from "@/components/SayHello";
import WorkExperience from "@/components/WorkExperience";

const Home = () => {
  return (
    <main className="mx-auto w-full max-w-[592px] px-6 pt-20 pb-16 text-[15px] leading-[1.6] sm:pt-28">
      <AboutMe />
      <div className="mt-16 space-y-16">
        <WorkExperience />
        <Projects />
        <SayHello />
      </div>
      <Footer className="mt-24" />
    </main>
  );
};

export default Home;
