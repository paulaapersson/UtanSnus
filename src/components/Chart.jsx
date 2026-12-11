import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

function LineChart({ labels, datasets, unit = '', max, step, showLegend = false }) {
    const data = { labels, datasets }

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
            display: showLegend, 
            position: 'bottom', 
            labels: {color: '#FFFFFF', usePointStyle: true, pointStyle: 'circle' },
          },
        },
        scales: {
            x: {
                grid: { display: false },
                border: { display: false },
                ticks: { color: '#FFFFFF' },
            },
            y: {
                min: 0, 
                max: max,
               grid: { display: false },
               border: { display: false },
               ticks: { 
               color: '#FFFFFF',
               stepSize: step,
               callback: (value) => `${value} ${unit}`,
            },
        },
    },
 }
 return (
    <div style={{ height: '220px' }}>
        <Line data={data} options={options} />
        </div>
 )

}
export default LineChart