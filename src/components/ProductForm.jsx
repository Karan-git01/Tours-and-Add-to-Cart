import React, { useState } from 'react'
import './ProductForm.css'

const ProductForm = (props) => {

    const [data, setData] = useState({
        title: '',
        date: ''
    });

    function titleChangeHandler(event){
        setData({...data, title: event.target.value});
        
    }
    function dateChangeHandler(event){
        setData({...data, date: event.target.value});
    }

    function submitHandler(event){
        event.preventDefault();
        const productData = {
            title: data.title,
            date: new Date(data.date)
        }
        // console.log(productData);

        props.onsaveProduct(productData);
        setData({
            title: '',
            date: ''
        })
    }


  return (
    <div onSubmit={submitHandler} className='form-container'>
        <form className='form-control'>
            <div className='form-control__title'>
                <label>Title</label>
                <input value={data.title} type="text" onChange={titleChangeHandler} />
            </div>

            <div className='form-control__date'>
                <label>Date</label>
                <input value={data.date} type="date" min="2023-01-01" max="2023-12-31" onChange={dateChangeHandler}/>
            </div>

            <button type='submit' className='btn'>Add Product</button>

        </form>
    </div>
  )
}

export default ProductForm