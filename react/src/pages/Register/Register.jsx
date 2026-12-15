
import { Link, useNavigate } from "react-router-dom"
import api from "../../Services/api"
import { useState } from "react"
function Register() {
  const navigate = useNavigate()
 const [user, setUser] = useState({
  name: "",
  username: "",
  email: "",
  dateOfBirth: "",
  gender: "",
  password: "",
  rePassword: ""
})

const [loading, setLoading] = useState(false)
const [error, setError] = useState("")
const [success, setSuccess] = useState("")
  function handleChange(e) {
  setUser({
    ...user,
    [e.target.name]: e.target.value
  })
}

async function handleSubmit(e) {
  e.preventDefault()

  setError("")
  setSuccess("")

  if (user.password !== user.rePassword) {
    setError("Passwords do not match")
    return
  }

  setLoading(true)

  try {
    const { data } = await api.post("/users/signup", user)

    if (data.success) {
  setSuccess("Account created successfully")

  setTimeout(() => {
    navigate("/login")
  }, 1500)
} else {
      setError(data.message || "Registration failed")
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
            Create Account
          </h3>

          {error && (
            <div className="alert alert-danger">
              {error}
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              {success}
            </div>
          )}

          <form onSubmit={handleSubmit}>
             <input
  type="text"
  name="name"
  value={user.name}
  onChange={handleChange}
  placeholder="Full Name"
  className="form-control mb-3"
  required
/>

<input
  type="text"
  name="username"
  value={user.username}
  onChange={handleChange}
  placeholder="Username"
  className="form-control mb-3"
  required
/>

              <input
                type="email"
                name="email"
                value={user.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="form-control mb-3"
                required
              />

              <input
                type="password"
                name="password"
                value={user.password}
                onChange={handleChange}
                placeholder="Password"
                className="form-control mb-3"
                required
              />

              <input
                type="password"
                name="rePassword"
                value={user.rePassword}
                onChange={handleChange}
                placeholder="Confirm Password"
                className="form-control mb-3"
                required
              />

              <label className="form-label">
                Date of Birth
              </label>

              <input
                type="date"
                name="dateOfBirth"
                value={user.dateOfBirth}
                onChange={handleChange}
                className="form-control mb-3"
                required
              />

              <select
                name="gender"
                value={user.gender}
                onChange={handleChange}
                className="form-select mb-3"
                required
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </select>

              <button
                type="submit"
                className="btn btn-primary w-100"
                disabled={loading}
              >
                Sign Up
              </button>

            </form>

            <p className="text-center mt-3 mb-0">
              Already have an account?
              <span className="text-primary ms-1">
                <Link to="/login">Login</Link>
              </span>
            </p>

          </div>
        </div>
      </div>
    </div>
  )
}

export default Register