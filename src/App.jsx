import './App.css'
// import HeroSection from './components/Body/HeroSection'
import TicketInfo from './components/Body/TicketInfo'
import Footer from './components/Footer/Footer'
import Navbar from './components/navbar/Navbar'

function App() {
 

  return (
    <div className='inter-font max-w-[1600px] mx-auto'>
      
      <Navbar></Navbar>
      {/* <HeroSection></HeroSection> */}
      <TicketInfo></TicketInfo>
      <Footer></Footer>
      
    </div> 
  )
}

export default App
