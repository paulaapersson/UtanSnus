function ProgressBar({value, height = 5}) {
    return (
<>
<div className="progress" style={{ height: `${height}px` }}>
<div className="progress-bar" role="progressbar" style={{ width: `${value}%` }} aria-valuenow={value}>

</div>
</div>
</>
    )
}

export default ProgressBar