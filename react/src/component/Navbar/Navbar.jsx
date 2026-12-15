import { Link, useNavigate } from "react-router-dom"

function Navbar() {

  const navigate = useNavigate()

  function logout() {
    sessionStorage.removeItem("token")
    navigate("/login", { replace: true })
  }

  return (
    <nav className="navbar bg-white shadow-sm py-3">
      <div className="container">

        <Link
          to="/home"
          className="navbar-brand text-primary fw-bold fs-3"
        >
          Social App
        </Link>

        <div className="d-flex align-items-center gap-3">

          <Link
            to="/home"
            className="text-decoration-none text-dark"
          >
            Home
          </Link>

          <button
            onClick={logout}
            className="btn btn-outline-danger"
          >
            Logout
          </button>

        </div>

      </div>
    </nav>
  )
}

export default Navbar