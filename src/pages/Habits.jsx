
import Card from '../components/Card'
import Carousel from '../components/caruosel';

function Habits() {

    const today = new Date()
    const formatDate = today.toLocaleDateString('sv-SE', {day: 'numeric', month: 'long'});

  return ( 
    <>

<div className="container">
<Card className="card-dark">
    <div className="position-relative text-center">
    <i className="bi bi-chevron-left position-absolute start-0 top-50 translate-middle-y"></i>
<h1 className="playfair-display">Vanor</h1>
<i className='bi bi-calendar fs-4 position-absolute end-0 top-50 translate-middle-y'></i>
</div>
<p className='playfair-display fs-5 text-center mb-0'>Idag {formatDate}</p>
<h2 className='playfair-display text-center mt-4'>Inga loggar ännu</h2>
<p className='montserrat text-center mt-0'>Klicka på "lägg till logg" för att registrera ett sug</p>
<div className=' d-flex justify-content-center'>
<button className='btn-log montserrat-bold d-flex align-items-center justify-content-center'><i className='bi bi-plus'></i>Lägg till logg</button>
</div>
<Carousel></Carousel>

</Card>
</div>


   </>
  )
}


export default Habits