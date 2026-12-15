import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api from "../../Services/api"

function Login() {

  const navigate = useNavigate()

  const [user, setUser] = useState({
    email: "",
    password: ""
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  function handleChange(e) {
    setUser({
      ...user,
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()

    setLoading(true)
    setError("")

    try {
      const { data } = await api.post("/users/signin", user)

      if (data.success && data.data?.token) {

        sessionStorage.setItem("token", data.data.token)

        navigate("/home")

      } else {
        setError(data.message || "Login failed")
      }

    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-5">

          <h1 className="text-center text-primary fw-bold mb-4">
            Social App
          </h1>

          <div className="bg-white p-4 rounded-3 shadow-sm">

            <h3 className="text-center mb-4">
              Login
            </h3>

            {error && (
              <div className="alert alert-danger">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="form-control mb-3"
                value={user.email}
                onChange={handleChange}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                className="form-control mb-3"
                value={user.password}
                onChange={handleChange}
                required
              />

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                {loading ? "Loading..." : "Login"}
              </button>

            </form>

            <p className="text-center mt-3 mb-0">
              Don't have an account?
              <Link
                to="/register"
                className="ms-1 text-decoration-none"
              >
                Register
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Login