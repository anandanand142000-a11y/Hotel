import React, { useState } from 'react'
import foods from '../data/food'
import Navbar from '../pages/Navbar'
import { useNavigate } from 'react-router-dom'

function Home() {

  const [search, setSearch] = useState("")
  const navigate = useNavigate()
  

  // Filter logic
  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>

      {/* Pass search state to Navbar */}
      <Navbar search={search} setSearch={setSearch} />

      <div className="p-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

          {filteredFoods.length > 0 ? (
            filteredFoods.map((food) => (
              <div
                key={food.id}
                className="bg-white rounded-xl shadow-md overflow-hidden transition duration-300 hover:scale-110"
              >
                <img
                  src={food.image}
                  alt={food.name}
                  className="w-full h-48 object-cover"
                  onClick={()=>navigate(`/order/${food.id}`)}
                />

                <div className="p-4 text-center">
                  <h2 className="text-lg font-semibold">
                    {food.name}
                  </h2>
                  <p className="text-green-600 font-bold mt-2">
                    ₹ {food.price}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-red-500 text-lg font-semibold">
              ❌ We do not have that item
            </p>
          )}

        </div>

      </div>
    </div>
  )
}

export default Home
