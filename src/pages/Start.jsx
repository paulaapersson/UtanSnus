
import Card from '../components/Card'
import ProgressBar from '../components/Progressbar'
import { Navigate } from 'react-router-dom'
import { usePlan } from '../context/PlanContext'
import { getPlanStats } from './utils/calculations'

function Start() {

    const { plan } = usePlan()
    if (!plan) return <Navigate to="/onboarding" />
    
    const s = getPlanStats(plan)

  return (
    <>

<div className="container mt-4">
<Card className='my-3 card-dark'>
<div className='d-flex justify-content-between align-items-center'>
<h1 className='text-start mt-1 text-white playfair-display'>Mina framsteg</h1>
<i className="bi bi-chevron-right text-white"></i>
</div>
<div className='d-flex text-white justify-content-center my-5 gap-5'>
<div>
<p className='mb-0 montserrat'>Sparade pengar</p>
<p className='progress-numbers text-center playfair-display'>{s.savedNow} kr</p>
</div>

<div>
<p className='mb-0 montserrat'>Snusdosor</p>
<p className='progress-numbers text-center playfair-display'>{s.dosesNow} st</p>
</div>
</div>

<div className='d-flex text-white justify-content-between montserrat'>
    <div>
        <p className='text-start'>Min nedtrapppning</p>
    </div>
    <div>
        <p className='text-end'>Vecka {s.currentWeek} av {s.totalWeeks}</p>
    </div>
</div>
<ProgressBar value={s.progress}>

</ProgressBar>
</Card>

<button className='btn btn-urge text-black w-100 playfair-display mt-2 fs-5'>
    Jag har sug just nu
</button>

<Card className='my-4 card-dark'>
    <div className='d-flex justify-content-between align-items-center'>
<h1 className='text-start mt-1 text-white playfair-display'>Mina vanor</h1>
<i className="bi bi-chevron-right text-white"></i>
</div>
<p className='text-start text-white montserrat'>Idag har du registrerat 1 logg!</p>
</Card>
</div>


   </>
  )
}


export default Start