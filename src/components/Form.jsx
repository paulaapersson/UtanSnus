import Card from '../components/Card'
import ProgressBar from './Progressbar'

function Form () {
    return (
        <>
        <div className=''>
            <Card>
                <div className='d-flex justify-content-between'>
                <i className='bi bi-chevron-left'></i>
                <i className='bi bi-x'></i>
                </div>
                <ProgressBar></ProgressBar>
                <div className=''>
                    <h1>Fråga?</h1>
                    <p>Förklaring</p>
                </div>

                <i class="bi bi-plus-circle-fill"></i>
                <i class="bi bi-minus-circle-fill"></i>
            </Card>
        </div>
        </>
    )

}

