import axios from "axios"
import React, { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import Carousel from "./Carousel"

const Getproducts = () => {
  const [loading, setLoading] = useState("")
  const [products, setProducts] = useState([])
  const [error, setError] = useState("")

  const [search, setSearch] = useState("")
  const [selectedcategory, setSelectedCategory] = useState("All")

  const navigate = useNavigate()

  const fetchallproducts = async () => {
    setLoading("Fetching products...")
    setError("")
    try {
      const response = await axios.get("https://waliiboy.alwaysdata.net/getproducts")
      setProducts(Array.isArray(response.data) ? response.data : [])
      setLoading("")
    } catch (err) {
      setError(err.message)
      setLoading("")
    }
  }

  useEffect(() => {
    fetchallproducts()
  }, [])

  // Tumia jina sahihi la column ya category kwenye table yako (mfano: item.category)
  const categories = [
    ...new Set(
      products
        .map((item) => item.category)
        .filter((cat) => cat && cat.trim() !== "")
    ),
  ]

  const filteredproducts = products.filter((item) => {
    const nameMatch = (item.product_name || "")
      .toLowerCase()
      .includes(search.toLowerCase())
    const categoryMatch =
      selectedcategory === "All" || item.category === selectedcategory
    return nameMatch && categoryMatch
  })

  const imagepath = "https://waliiboy.alwaysdata.net/static/images/"

  return (
    <div className="container-fluid">
      <Carousel />

      <section className="row">
        <h1 className="text-center text-primary">Available products</h1>

        {loading && <p className="text-center text-warning">{loading}</p>}
        {error && <p className="text-center text-danger">{error}</p>}

        {/* search box */}
        <div className="row justify-content-center mb-3">
          <div className="col-md-6">
            <input
              type="text"
              className="form-control"
              placeholder="search products...."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* category buttons */}
        <div className="row justify-content-center mb-4">
          <div className="col-md-6 text-center w-100">
            <button
              className="btn btn-outline-info m-1"
              onClick={() => setSelectedCategory("All")}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                className={`btn m-1 ${
                  selectedcategory === cat ? "btn-info text-white" : "btn-outline-info"
                }`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredproducts.map((singleproduct, index) => (
          <div
            key={singleproduct.id || singleproduct.product_id || index}
            className="col-md-3 mb-3"
          >
            <div className="card shadow h-100">
              <img
                src={imagepath + singleproduct.product_photo}
                alt={singleproduct.product_name || "Product image"}
                className="card-img-top "
                height={300}
                style={{ objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column justify-content-between">
                <div>
                  <h4>{singleproduct.product_name}</h4>
                  <p>{singleproduct.description}</p>
                  <span className="badge bg-danger mb-2">
                    {singleproduct.category}
                  </span>
                  <br />
                  <b className="text-warning d-block mb-2">
                    ksh {singleproduct.price}
                  </b>
                </div>
                <button
                  className="btn btn-info w-100"
                  onClick={() =>
                    navigate("/Mpesapayments", { state: { singleproduct } })
                  }
                >
                  Purchase now
                </button>
              </div>
            </div>
          </div>
        ))}


        {!loading && filteredproducts.length === 0 && (
          <p className="text-center text-danger">No products available</p>
        )}
      </section>
    </div>
  )
}

export default Getproducts