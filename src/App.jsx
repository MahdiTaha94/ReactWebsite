import './css/App.css'
import Header from './components/header'
import Banner from './sections/Banner'
import Courses from './sections/courses'
import OurFacts from './sections/ourFacts'
import Testimonials from './sections/testimonials'
import ContactUs from './sections/contactUs'
import Footer from './components/footer'
import SectionTitle from './components/sectionTitle'

function App() {

  return (
    <>
   <Header/>  
   <Banner/>
   <SectionTitle title="Courses"/>
   <Courses/>
   <SectionTitle title="About Us"/>
   <OurFacts/>
   <SectionTitle title="Testimonials"/>
   <Testimonials/>
   <SectionTitle title="Contact Us"/>
   <ContactUs/>
   <Footer/>
    </>
  )
}

export default App
