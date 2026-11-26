import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

const Signup = () => {
  const navigate = useNavigate()

  // declare your states here
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [phone, setPhone] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  // declare 3 states for posting data
  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  // function to post data
  const handlesubmit = async (e) => {
    e.preventDefault()
    setLoading("Please wait........")
    setError("")
    setSuccess("")

    // create empty digital envelope
    const formdata = new FormData()
    formdata.append("username", username)
    formdata.append("email", email)
    formdata.append("phone", phone)
    formdata.append("password", password)
    formdata.append("role", "user")

    try {
      const response = await axios.post("https://waliiboy.alwaysdata.net/register", formdata)
      setSuccess(response.data.message)
      setLoading("")

      // Safisha form na umpeleke Signin baada ya sekunde chache (hiari)
      setUsername("")
      setEmail("")
      setPassword("")
      setPhone("")
      setTimeout(() => navigate("/Signin"), 1500)
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Something went wrong")
      setLoading("")
    }
  }

  return (
    <div className="justify-content-center row mt-5">
      <div className="col-md-6 p-4 card shadow">
        <h1 className="text-secondary text-center">Signup</h1>

        {/* bind the variables here */}
        <h3 className="text-info">{loading}</h3>
        <h3 className="text-success">{success}</h3>
        <h3 className="text-danger">{error}</h3>

        <form onSubmit={handlesubmit}>
          {/* username goes here */}
          <input
            type="text"
            required
            className="form-control"
            placeholder="👤Enter username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <br />

          {/* email goes here */}
          <input
            type="email"
            required
            className="form-control"
            placeholder="📧Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />

          {/* password goes here */}
          <div className="input-group mb-3">
            <input
              type={showPassword ? "text" : "password"}
              required
              className="form-control"
              placeholder="🔑 Enter Password"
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

          {/* phone goes here */}
          <input
            type="tel"
            required
            className="form-control"
            placeholder="☎️Enter phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <br />

          <button type="submit" className="btn btn-primary w-100">
            Signup🫂
          </button>
        </form>
      </div>
    </div>
  )
}

export default Signup