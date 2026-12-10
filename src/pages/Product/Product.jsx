import React from 'react'
import { useParams } from 'react-router'

function Product() {

    const params=useParams()

  return (
    <div>This is a page about {params.productID}</div>
  )
}

export default Product