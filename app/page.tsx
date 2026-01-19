'use client'
import WelcomeBlock from '@/components/WelcomeBlock'
import AboutBlock from '@/components/AboutBlock'
import SkillsBlock from '@/components/SkillsBlock'
import ProjectsBlock from '@/components/ProjectsBlock'
import ContactBlock from '@/components/ContactBlock'
import Footer from '@/components/Footer'
import { useTheme } from 'next-themes'

const Index = () => {
  const { theme } = useTheme();
  return (
    <div className={`${theme === 'dark' ? 'bg-black' : 'bg-white'}`}>
      <WelcomeBlock />
      <AboutBlock />
      <SkillsBlock />
      <ProjectsBlock />
      <ContactBlock />
      <Footer />
    </div>
  )
}

export default Index