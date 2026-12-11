import Card from './Card'
import { Link } from 'react-router-dom'


function HealthCard({title, day, status}) {
    return (
<Card className="health-card mt-4 m-2 mb-4" bodyClassName="p-0">
    <div className="health-card-top d-flex justify-content-between">
       <h2 className='playfair-display p-2 ms-2'>{ title }</h2>
       <Link to={`/health/healthInformation`} className="text-reset text-decoration-none me-2 mt-2">
          <i className="bi bi-chevron-right chevron"></i>
          </Link>
          </div>
            <div className="health-card-bottom d-flex justify-content-between align-items-center">
                <h3 className='playfair-display p-2 ms-2'>{ day }</h3>
                <span className={`badge rounded-pill montserrat-bold me-3 ${status === 'Avklarad' ? 'badge-done' : 'badge-active'}`}>{ status }</span>


    </div>
</Card>

    )
}
export default HealthCard