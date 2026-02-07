'use client'
import Navbar from './Navbar'
import { useTheme } from 'next-themes'

const WelcomeBlock = () => {
  const { theme } = useTheme();
  return (
    <div
      className="h-screen relative bg-cover bg-center bg-no-repeat grid grid-cols-10 grid-rows-10"
      style={{
        backgroundImage: `${theme === 'dark' ? 'url(/interim_light_background2.JPG)' : 'url(/interim_light_background2.JPG)'}`,
      }}
    >
      {/* Optional overlay for better text readability */}
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="relative z-10">
        <Navbar />
      </div>
      {/* should be visible from col-2 to col-10 and row-8 to row-10 */}
      <h1 className = 'col-start-2 col-end-5 row-8 font-bold text-6xl text-white'>Welcome👋</h1>

    </div>
  )
}

export default WelcomeBlock

