import Header from "../Header";
import Navbar from "../Navbar";
import Contact from "../Contact";

const LeftSection = () => {
  return (
    <div className="px-5">
      <div
        className="sticky top-14 flex flex-col gap-6"
        style={{ height: '87vh' }}
      >
        <Header />
        <Navbar />
        <div className="flex-1" />
        <Contact />
      </div>
    </div>
  )
}

export default LeftSection;
