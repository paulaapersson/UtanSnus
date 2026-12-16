const WEEK = 7 * 8640000

function toDate (str) {
    const [y, m, d,] = str.split('-').map(Number)
    return new Date(y, m - 1, d)
}
export function getPlanStats(plan) {
    const start = toDate(plan.startDate)
    const quit = toDate(plan.quitDate)

    const totalWeeks = Math.max(1, Math.ceil((quit - start )/ WEEK))
    const weeksPassed = Math.floor ((new Date() - start) / WEEK)
    const currentWeek = Math.min(totalWeeks, Math.max(1, weeksPassed + 1))
    const idx = currentWeek - 1

    const planned = Array.from({ length: totalWeeks + 1}, (_, i) => 
    Math.round(plan.dosesPerWeek * (1 - i / totalWeeks))
)
const labels = planned.map((_, i)  => (i === totalWeeks ? 'Mål' : `V.${i + 1}`))

let sum = 0
const savedAll = planned.map((d) => {
sum += (plan.dosesPerWeek - d) * plan.pricePerDose
return sum 

})

return {
    totalWeeks,
    currentWeek,
    idx,
    labels,
    planned,
    savedAll, 
    savedNow: savedAll[idx],
    dosesNow: planned[idx],
    progress: (currentWeek / totalWeeks) * 100,
 }
}