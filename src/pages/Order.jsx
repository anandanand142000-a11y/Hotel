import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import foods from '../data/food'

function Order() {


  const { id } = useParams()

  const navigate = useNavigate()

  const food = foods.find((item) => item.id === Number(id))

  const handling = ()=>{
    alert('Your Order Placed')
    navigate('/')
  }

  if (!food) {
    return <h2 className="text-center mt-10">Food not found</h2>
  }

  return (
    <div className="p-6 flex justify-center">

      <div className="max-w-md bg-white shadow-xl rounded-xl overflow-hidden">

        <img
          src={food.image}
          alt={food.name}
          className="w-full h-64 object-cover"
        />

        <div className="p-6 text-center">
          <h1 className="text-2xl font-bold">
            {food.name}
          </h1>

          <p className="text-green-600 text-xl font-semibold mt-3">
            ₹ {food.price}
          </p>

          <button className="mt-6 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700" onClick={handling}>
            Order Now
          </button>
        </div>

      </div>

    </div>
  )
}

export default Order
