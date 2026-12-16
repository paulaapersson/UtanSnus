import { createContext, useContext, useState } from "react";

const PlanContext = createContext(null)

export function PlanProvider ({ children }) {
    const [plan ,setPlan] = useState (() => {
        try {
            return JSON.parse(localStorage.getItem('plan'))
        } catch {
            return null
        }
    })

    function savePlan(values) {
        const next = {...values, startDate: new Date ().toLocaleDateString('sv-SE') }
        setPlan (next) 
        localStorage.setItem('plan', JSON.stringify(next))
    }
    
    return <PlanContext.Provider value={{ plan, savePlan}}>{children}</PlanContext.Provider>
}
export function usePlan () {
    return useContext(PlanContext)
}