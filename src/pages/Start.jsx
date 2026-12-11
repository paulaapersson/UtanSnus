
import Card from '../components/Card'
import ProgressBar from '../components/Progressbar'
import { Route } from 'react-router-dom'
import { Routes } from 'react-router-dom'

function Start() {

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
<p className='progress-numbers text-center playfair-display'>275 kr</p>
</div>

<div>
<p className='mb-0 montserrat'>Snusdosor</p>
<p className='progress-numbers text-center playfair-display'>4 st</p>
</div>
</div>

<div className='d-flex text-white justify-content-between montserrat'>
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