import { useParams } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Sample product data - will come from API in real application
    const mockProduct = {
      id: parseInt(id),
      name: `Product ${id}`,
      price: 99.99 * parseInt(id),
      image: 'https://via.placeholder.com/500',
      description: 'Detailed information about this product will be displayed here. Product features, usage areas, and other important information can be found here.'
    }
    
    setTimeout(() => {
      setProduct(mockProduct)
      setLoading(false)
    }, 500)
  }, [id])

  const handleAddToCart = () => {
    // Add to cart functionality will be implemented here
    alert('Product added to cart!')
  }

  if (loading) {
    return <div className="loading">Loading...</div>
  }

  if (!product) {
    return <div className="error">Product not found</div>
  }

  return (
    <div className="product-detail">
      <div className="product-detail-content">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-details">
          <h1>{product.name}</h1>
          <p className="price">${product.price.toFixed(2)}</p>
          <p className="description">{product.description}</p>
          <button className="btn btn-primary" onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
