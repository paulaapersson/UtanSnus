
import Card from '../components/Card'
import ProgressBar from '../components/Progressbar'
import LineChart from '../components/Chart'
import { Navigate } from 'react-router-dom'
import { usePlan } from '../context/PlanContext'
import { getPlanStats } from './utils/calculations'




function Progress() {

const { plan } = usePlan()
if (!plan) return <Navigate to="/onboarding" />
const s = getPlanStats(plan)

const money = [
{
    label: 'Sparade pengar',
    data: s.savedAll.map((v, i) => (i <= s.idx ? v : null)),
    borderColor: '#BFD06B',
    borderWidth: 3,
    pointRadius: 0,
    tension: 0.3,
},
]
const doses = [
{
    label: 'Antal snusdosor',
    data: s.planned,
    borderColor: '#BFD06B',
    borderWidth: 3,
    pointRadius: 0,
    tension: 0.3,
}]

const moneyMax = Math.ceil(s.savedAll [s.totalWeeks] / 50) * 50
const dosesMax = Math.ceil(plan.dosesPerWeek / 2) * 2
  
return (
    <>
<div className="container mt-4">
<Card className='my-3 card-dark'>
    <div className="text-center position-relative">
        <i className="bi bi-chevron-left position-absolute start-0 top-50 translate-middle-y"></i>
     <h1 className='playfair-display'>Framsteg</h1>
     <p className='playfair-display fs-5'>Du är snart halvvägs!</p>
     </div>

<div className='d-flex justify-content-between montserrat'>
    <div>
        <p className='text-end mb-0'>Vecka {s.currentWeek} av {s.totalWeeks}</p>
    </div>
</div>
<ProgressBar value={s.progress}>

</ProgressBar>

<div className="d-flex justify-content-between">
<LineChart labels= {s.labels} datasets={money} unit="kr" max={moneyMax} step={moneyMax / 5}></LineChart>
<i className="bi bi-pencil-square text-white"></i>
</div>
<div className="d-flex justify-content-between">
<LineChart labels= {s.labels} datasets={doses} unit="st" max={dosesMax} step={2}></LineChart>
<i className="bi bi-pencil-square text-white"></i>
</div>
</Card>
</div>
   </>
  )
}


export default Progress