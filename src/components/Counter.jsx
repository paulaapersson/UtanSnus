import { useState } from "react";

function Counter ({ value, onChange, min, max, unit }) {
    const [picking, setPicking] = useState(false)
    const numbers = Array.from({ length: max - min  +  1 }, (_, i) => min + i)

    return (
        <div className="text-center">
            <div className="d-flex justify-content-center align-items-center gap-4">
                <button type="button" className="btn p-0 border-0 text-white" aria-label="Minska"
                    onClick={()=> onChange(Math.max(min, value - 1))}>
                        <i className="bi bi-dash-circle-fill"></i>
                </button>

                {picking ? (
                    <select
                    className="form-select w-auto fs-3"
                    autoFocus
                    value={value}
                    onChange={(e) => { onChange(Number(e.target.value)); setPicking(false) }}
                    onBlur={() => setPicking(false)}
                    >
                    {numbers.map((n) => <option key={n} value={n}>{n}</option>)}
                    </select>
                ) : (
                    <button type="button" className="btn p-0 border-0 text-white display-4"
                    onClick={() => setPicking(true)}>
                        {value}
                    </button>
                )}
                    <button type="button" className="btn p-0 border-0 text-white" aria-label="Öka"
                    onClick={() => onChange(Math.min(max, value + 1))}>
                    <i className="bi bi-plus-circle-fill"></i>
                    </button>
            </div>
            <p className="mt-2">{unit}</p>
        </div>
    )
}
export default Counter