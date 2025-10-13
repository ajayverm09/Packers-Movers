import React from 'react'
import HomeHero from "../Components/HomeHero"
import HomeInfo from "../Components/HomeInfo"
import HomeWork from "../Components/HomeWork"
import HomeAbout from '../Components/HomeAbout'
import Services from '../Components/HomeServices'
import QuoteSection from '../Components/HomeForm'
import ProjectSection from '../Components/HomeProject'
import HowItWorks from '../Components/HomeHow'
import OurTeam from '../Components/HomeTeam'
import GetStarted from '../Components/HomeStarted'
import HomeBlog from '../Components/HomeBlog'
const Home = () => {
  return (
    <div>
      <Home      Hero/>
      <HomeInfo/>
      <HomeWork/>
      <HomeAbout/>
      <Services/>
      <QuoteSection/>
      <ProjectSection/>
      <HowItWorks/>
      <OurTeam/>
      <GetStarted/>
      <HomeBlog/>
    </div>
  )
}

export default Home
