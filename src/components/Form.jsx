import { useEffect, useState } from 'react'
import Card from './Card'
import ProgressBar from './Progressbar'
import Counter from './Counter'
import Logo from "../assets/Logo.png"

function addWeeks(weeks) {
    const d = new Date()
    d.setDate(d.getDate() + weeks * 7)
    return d.toLocaleDateString('sv-SE')
}
function formatDate(date) {
    if (!date) return ''

    const [year, month, day] = date.split('-')
    const d = new Date(Number(year), Number(month) -1, Number(day))
     return d.toLocaleDateString('sv-SE', {day: 'numeric', month: 'long'}); 
}

function Form ({ steps, onSubmit, onFinish }) {
    const [step, setStep] = useState(0)
    const [showCalendar, setShowCalendar] = useState(false)

    const [values, setValues] = useState (() =>
        Object.fromEntries (steps.filter((s) => s.name).map((s) => [s.name, s.start ?? '']))
)

    const current = steps[step]
    const questionTypes = ['counter', 'choice', 'pace']
    const isQuestion = questionTypes.includes(current.type)
    const questionCount = steps.filter((s) => questionTypes.includes(s.type)).length

    const canContinue = current.type === 'counter' || Boolean (values[current.name])

    useEffect (() => {
        if (current.type !== 'loading') return
        const timer = setTimeout (() => {
            onSubmit(values)
            setStep((s) => s + 1)
        }, 2500)
        return () => clearTimeout(timer)
    }, [step])

    function setValue(name, value) {
        setValues ({ ...values, [name]: value })
    }

    function choosePace(option) {
        setValues({ ...values, [current.name]: option.value, quitDate: addWeeks(option.weeks) })

        setShowCalendar(false)
    }

    return (
        <Card className='card-dark pb-5'>
            {isQuestion && (
                <>
                 <div className='d-flex justify-content-between justify-content-center mb-3'>
                   <i className='bi bi-chevron-left chevron' onClick={() => setStep(step - 1)}></i>
                   <i className='bi bi-x'></i>
                </div>
                <ProgressBar value={(step / questionCount) * 100} height={5}/>
                </>
             )}
            
             <h1 className='playfair-display mt-4'>{current.question}</h1>
             {Array.isArray (current.description)? current.description.map((text, i) => (
               <p key={i} className='montserrat mb-4 mt-5'>{text}</p>
             ))
            : current.description && <p className='montserrat'>{current.description}</p>}

             {current.type === 'welcome' && (
                <button className='btn-form w-100 mt-5' onClick={() => setStep(step + 1)}>
                    {current.button}
                </button>
             )}
             {current.type === 'counter' && (
                <Counter
                value={values[current.name]}
                onChange={(v) => setValue(current.name, v)}
                min={current.min}
                max={current.max}
                unit={current.unit}
                />
             )}

             {current.type === 'choice' && (
                <div className='d-flex flex-column gap-3 my-4'>
                    {current.options.map((o) => (
                        <button
                        key={o.value}
                        type="button"
                        disabled={o.disabled}
                        className={`btn-option text-white ${values[current.name] === o.value ? 'selected' : ''}`}
                        onClick={() => setValue(current.name, o.value)}
                        >
                            {o.label}
                        </button>
                    ))}
                </div>
             )}

             {current.type === 'pace' && (
                <>
                <div className='d-flex flex-column gap-3 my-4'>
                    {current.options.map((o) => (
                        <button
                        key={o.value}
                        type= "button"
                        className={`btn-option text-white text-start ${values[current.name] === o.value ? 'selected' : ''}`}
                        onClick={() => choosePace(o)}
                        >
                       
                        {o.label}
                        <small className='d-block'>ca {o.weeks} veckor</small>
                        </button>
                    ))}
                     </div>

                {values.quitDate && (
                    <div className='my-4 d-flex justify-content-between align-items-center gap-2'>
                            <span>
                                <i className='bi bi-calendar me-2'></i>
                                Snusfri {formatDate(values.quitDate)}
                            </span>
                            <button
                            type="button"
                            className='btn btn-link text-white p-0'
                            onClick={() => setShowCalendar (true)}
                            >
                                Ändra datum
                            </button>
                        
                       </div>
                       
                       
                )}
                        {showCalendar && (
                            <div className='position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center' style={{background: 'rgba(0, 0, 0, 0.7)', zIndex:2000 }}
                            onClick={() => setShowCalendar(false)}
                            >
                                <div className='rounded-4 p-4 text-center w-100 h-50'
                                style={{ background: '#242649', color: '#FFFFFF'}}
                                onClick={(e) => e.stopPropagation()}
                                >
                                    <h2 className='playfair-display mb-5'>Välj Datum</h2>
                                    <input
                                 type="date"
                                className='form-control mb-5'
                                value={values.quitDate}
                                onChange={(e) => {setValue('quitDate', e.target.value)}
                        } />
                                <button type='button' className='btn-form w-100' onClick={() => setShowCalendar(false)}>
                                    Klar
                                </button>
                        </div>
                    </div>
             )}
             </>
            )}

             {current.type === 'loading' && (
                <div className='spinner-border text-light my-4' role="status">
                    <span className='visually-hidden'>Laddar...</span>
                </div>
             )}
             {current.type === 'done' && (
            <button className='btn-form w-100 mt-4' onClick={onFinish}>
                {current.button}
            </button>
             )}
             {isQuestion && (
                <button className='btn-form w-100'
                disabled={!canContinue}
                onClick={() => setStep(step + 1)}
                >
                    Nästa
                </button>
             )}
        </Card>
    )
}

export default Form
