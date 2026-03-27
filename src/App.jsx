import './App.css'
import LeftSection from './sections/LeftSection'
import RightSection from './sections/RightSection'

function App() {
  return (
    <div className="grid grid-cols-2 min-h-screen">
      {/* ฝั่งซ้าย (เข้ม) */}
      <div className="bg-[#071a2f]">
        <LeftSection />
      </div>

      {/* ฝั่งขวา (อ่อนกว่า) */}
      <div className="bg-[#0b1f3a]">
        <RightSection />
      </div>
    </div>
  )
}

export default App