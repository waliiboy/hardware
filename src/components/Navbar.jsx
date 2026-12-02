import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg w-100 mb-3 sticky-top"
      style={{ backgroundColor: "#0B132B" }}
    >
      <div className="container-fluid w-100">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img
            src="/images/logo.jpg"
            alt="Hardware Store Logo"
            width={300}
            height={100}
            style={{ objectFit: "cover", mixBlendMode: "screen" }}
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav">
            <li className="nav-item">
              <Link className="nav-link active text-white" to="/">
                Get products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/Addproducts">
                Add products
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/Signin">
                Signin
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/Signup">
                Signup
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-white" to="/videos">
                Videos
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar