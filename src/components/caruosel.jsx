import Forest from "../assets/forest.jpg"
import Water from "../assets/water.jpg"
import Gum from "../assets/gum.jpg"
import Flowers from "../assets/flowers.jpg"
import Card from "./Card"

function Carousel () {

return (
<Card className="card-dark carousel">
    <div className='text-center mt-3'>
<h2 className='playfair-display'>Bryta vanan</h2>
<p className='strategy-text montserrat'>Här hittar du strategier du kan använda dig av när du upplever ett sug efter snus:</p>
</div>
    <div id="carouselControls" className="carousel slide carousel-card" data-bs-ride="carousel">
        <div className="carousel-inner">
            <div className="carousel-item active">
                <div className="carousel-caption">
                    <h2 className="playfair-display">Gå en <br></br>kort promenad</h2>
                    </div>
                <img src={Forest} className="d-block w-100 carousel-img carousel-forest" alt="dimmiga trädtoppar"></img>
            </div>
            <div className="carousel-item">
                <div className="carousel-caption">
                    <h2 className="playfair-display">Drick ett <br></br> glas vatten</h2>
                    </div>
                <img src={Water} className="d-block w-100 carousel-img carousel-water" alt="vattenglas"></img>
            </div>
            <div className="carousel-item">
                <div className="carousel-caption">
                    <h2 className="playfair-display">Ta ett tuggummi</h2>
                    </div>
                <img src={Gum} className="d-block w-100 carousel-img carousel-gum" alt="vattenmelonstuggumin"></img>
            </div>
            <div className="carousel-item">
                <div className="carousel-caption">
                    <h2 className="playfair-display">Djupandas</h2>
                    </div>
                <img src={Flowers} className="d-block w-100 carousel-img carousel-flowers" alt="äng med lavendel"></img>
            </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#carouselControls" data-bs-slide="prev">
            <i className="bi bi-arrow-left-circle fs-1"></i>
            <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#carouselControls" data-bs-slide="next">
            <i className="bi bi-arrow-right-circle fs-1"></i>
            <span className="visually-hidden">Next</span>
        </button>

    </div>
    </Card>
)

}

export default Carousel