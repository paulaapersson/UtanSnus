
import Card from '../components/Card'
import ProgressBar from '../components/Progressbar'
import Navbar from '../components/Navbar'
import LineChart from '../components/Chart'

const labels = ['V.1, V.2, V.3, V.4, V.5, Mål']

const money = [
{
    label: 'Sparade pengar',
    data: [0, 100, 300, null, null, null],
    borderColor: '#BFD06B',
    borderWidth: 3,
    pointRadius: 0,
    tension: 0.3,
},
]
const can = [
{
    label: 'Antal snusdosor',
    data: [10, 8, 6, null, null, null],
    borderColor: '#BFD06B',
    borderWidth: 3,
    pointRadius: 0,
    tension: 0.3,
},
]

function Progress() {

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
        <p className='text-end mb-0'>Vecka 2 av 5</p>
    </div>
</div>
<ProgressBar>

</ProgressBar>

<div className="d-flex justify-content-between">
<LineChart labels= {labels} datasets={money} unit="kr" max={750} step={150}></LineChart>
<i className="bi bi-pencil-square text-white"></i>
</div>
<div className="d-flex justify-content-between">
<LineChart labels= {labels} datasets={can} unit="st" max={8} step={2}></LineChart>
<i className="bi bi-pencil-square text-white"></i>
</div>

<Navbar></Navbar>
</Card>
</div>
   </>
  )
}


export default Progress