import Start from './pages/Start'
import Progress from './pages/Progress'
import Habits from './pages/Habits'
import Health from './pages/Health'
import Header from './components/Header'
import Navbar from './components/Navbar'
import HealthInformation from './pages/HealthInformation'
import { Routes, Route } from 'react-router-dom'
import Onboarding from './components/OnboardingForm'

function App() {

  return (
    <>
<Header />
<Routes>
  <Route path="/" element={<Start/>} />
  <Route path="/progress" element={<Progress/>} />
    <Route path="/habits" element={<Habits/>} />
     <Route path="/health" element={<Health/>} />
     <Route path="/health/healthInformation" element={<HealthInformation/>}></Route>
     <Route path="/onboarding" element={<Onboarding/>}></Route>
     </Routes>
<Navbar />



 




   </>
  )
}


export default App
