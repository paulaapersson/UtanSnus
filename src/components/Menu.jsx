function Menu() {
    return (
        <>
   
                <button className="navbar-toggler ms-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#menuOverlay">
                    <span className="navbar-toggler-icon">

                    </span>
                </button>
               <div className="offcanvas offcanvas-start" tabIndex="-1" id="menuOverlay">
                <div className="offcanvas-header justify-content-end">
                    <div className="d-flex align-items-center gap-3">
                    <i className="bi bi-search"></i>
                    <button className="btn-close" data-bs-dismiss="offcanvas">
                    </button>
                    </div>
                    </div>
                    <div className="offcanvas-body">

                <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                    <li className="nav-item">
                        <a className="nav-link" href="#">Inställningar</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#">Support</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link" href="#">Om support</a>
                    </li>
                </ul>
                </div>
               </div>
      </>
    )
}
export default Menu