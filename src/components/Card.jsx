function Card ({children, className = '', bodyClassName = 'px-3'}) {
    return (
        
<div className={`card ${className}`}>
  <div className={`card-body ${bodyClassName}`}>
    {children}
  </div>
</div>
    )
}

export default Card