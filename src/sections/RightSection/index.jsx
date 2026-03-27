import About from "../About";
import Experience from "../Experience";

const RightSection = () => {
  return (
    <div className="text-left grid gap-y-16 px-5 pt-14">

      {/* About Section */}
      <div id="about" className="scroll-mt-24">
        <About />
      </div>

      {/* Project Section */}
      <div id="project" className="scroll-mt-24">
        <Experience />
      </div>

    </div>
  )
}

export default RightSection