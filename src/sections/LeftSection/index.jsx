import Header from "../Header";
import Navbar from "../Navbar";
import Contact from "../Contact";

const LeftSection = () => {
  return (
    <div className="px-5 sticky top-0">
      <div className="flex flex-col gap-6 h-screen py-14">

        <Header />

        <div className="flex-1">
          <Navbar />
        </div>

        <Contact />

      </div>
    </div>
  )
}

export default LeftSection;