
import Card from '../components/Card'
import ProgressBar from '../components/Progressbar'
import Header from '../components/Header'
import Navbar from '../components/Navbar'

function Progress() {

  return (
    <>
<div className="container mt-4">
<Card className='my-3 card-dark'>
<div className='d-flex justify-content-between montserrat'>
    <div>
        <p className='text-start'>Min nedtrapppning</p>
    </div>
    <div>
        <p className='text-end'>Vecka 2 av 5</p>
    </div>
</div>
<ProgressBar>

</ProgressBar>

</Card>
</div>

<Navbar></Navbar>
   </>
  )
}


export default Progress