import React from 'react'
import './NewProduct.css'
import ProductForm from './ProductForm'

const NewProduct = (props) => {
    function saveProduct(product){
        console.log('im inside NewProduct');
        props.onAddProduct(product);
    }
  return (
    <div>
        <ProductForm onsaveProduct={saveProduct} className='form-control' />
    </div>
  )
}

export default NewProduct