import { useState } from "react"
import axios from "axios"
import { useNavigate } from "react-router-dom"

const Addproduct = () => {
  const navigate = useNavigate()

  const [productname, setProductName] = useState("")
  const [description, setDescription] = useState("")
  const [productcategory, setProductCategory] = useState("")
  const [productcost, setProductCost] = useState("")
  const [productphoto, setProductPhoto] = useState(null)
  const [brand, setBrand] = useState("")
  const [stockquantity, setStockquantity] = useState("")

  const [loading, setLoading] = useState("")
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  const addproductfunction = async (e) => {
    e.preventDefault()
    setLoading("Please wait...")
    setError("")
    setSuccess("")

    const envelop = new FormData()
    envelop.append("product_name", productname)
    envelop.append("description", description)
    envelop.append("category", productcategory)
    envelop.append("price", productcost)
    envelop.append("product_photo", productphoto)
    envelop.append("brand", brand)
    envelop.append("stock_quantity", stockquantity)

    try {
      const response = await axios.post("https://waliiboy.alwaysdata.net/addproduct", envelop)
      setSuccess(response.data.message)
      setLoading("")

      if (response.data.message) {
        navigate("/")
      }
    } catch (err) {
      setError(err.message)
      setLoading("")
    }
  }

  return (
    <div className="justify-content-center row mt-3">
      <div className="col-md-6 p-4 card shadow">
        <h1 className="text-center text-secondary">Add Products</h1>
        <h3 className="text-warning">{loading}</h3>
        <h3 className="text-success">{success}</h3>
        <h3 className="text-danger">{error}</h3>

        <form onSubmit={addproductfunction}>
          <input
            type="text"
            required
            className="form-control"
            placeholder="Enter Product Name"
            onChange={(e) => setProductName(e.target.value)}
          />
          <br />

          <input
            type="text"
            required
            className="form-control"
            placeholder="Enter brand Name"
            onChange={(e) => setBrand(e.target.value)}
          />
          <br />

          <textarea
            required
            className="form-control"
            placeholder="Describe your product"
            onChange={(e) => setDescription(e.target.value)}
          ></textarea>
          <br />

          <input
            type="text"
            
            className="form-control"
            placeholder="Enter Product Category"
            onChange={(e) => setProductCategory(e.target.value)}
          />
          <br />

          <input
            type="number"
            required
            className="form-control"
            placeholder="Enter quantity"
            onChange={(e) => setStockquantity(e.target.value)}
          />
          <br />

          <input
            type="number"
            required
            className="form-control"
            placeholder="Enter product cost"
            onChange={(e) => setProductCost(e.target.value)}
          />
          <br />

          <b>Browse/Upload Product Image</b>
          <input
            type="file"
            required
            className="form-control"
            onChange={(e) => setProductPhoto(e.target.files[0])}
          />
          <br />

          <button className="btn btn-primary text-light w-100">Upload Product</button>
        </form>
      </div>
    </div>
  )
}

export default Addproduct