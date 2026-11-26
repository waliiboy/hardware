import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Signin = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  const navigate = useNavigate()

  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading("Loading...")
    setError("")
    setSuccess("")

    const formdata = new FormData()
    formdata.append("email", email)
    formdata.append("password", password)

    try {
      const response = await axios.post("https://waliiboy.alwaysdata.net/login", formdata)
      setLoading("")

      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user))
        setSuccess(response.data.message || "Login successful")
        navigate("/")
      } else {
        setError(response.data.message || "Invalid email or password")
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Something went wrong")
      setLoading("")
    }
  }

  return (
    <div className="justify-content-center row mt-5">
      <div className="col-md-6 p-4 card shadow">
        <h1 className="text-secondary text-center">Sign in</h1>

        <h3 className="text-info text-center">{loading}</h3>
        <h3 className="text-success text-center">{success}</h3>
        <h3 className="text-danger text-center">{error}</h3>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            required
            className="form-control mb-3"
            placeholder="📧 Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className="input-group mb-3">
            <input
              type={showPassword ? "text" : "password"}
              required
              className="form-control"
              placeholder="🔑 Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "👁️‍🗨️" : "👁️"}
            </button>
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Signin 🚀
          </button>
        </form>
      </div>
    </div>
  )
}

export default Signin