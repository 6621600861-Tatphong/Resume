import './App.css'
import LeftSection from './sections/LeftSection'
import RightSection from './sections/RightSection'

function App() {
  return (
    <div
      className='relative min-h-screen'
      style={{
        background: 'linear-gradient(135deg, #0a0f1e 0%, #0d1530 50%, #0a0f1e 100%)',
      }}
    >
      {/* Background grid overlay */}
      <div
        className='absolute inset-0 pointer-events-none'
        style={{
          backgroundImage:
            'linear-gradient(rgba(30,64,175,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(30,64,175,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
      {/* Blue glow top-left */}
      <div
        className='absolute top-0 left-0 w-96 h-96 pointer-events-none'
        style={{
          background: 'radial-gradient(circle, rgba(30,64,175,0.12) 0%, transparent 70%)',
        }}
      />
      <div className='relative mt-14 mx-auto max-w-6xl grid gap-y-4 lg:grid-cols-[40%_60%]'>
        <LeftSection />
        <RightSection />
      </div>
    </div>
  )
}

export default App
