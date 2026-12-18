import { useState } from 'react'
import './App.css'
import Card from './components/card'

function App() {

  const [count, setCount] = useState(0)

  let myobj = {
    username: "umair",
    age: "22"
  }

  let newArr = [1, 2, 3, 4]

  return (
    <>
      <h1 className='bg-green-400 rounded p-3'>
        Tailwind Test
      </h1>

      <div className="bg-gray-100 flex justify-center items-center p-6">

        <div className="w-96 bg-white rounded-2xl shadow-xl overflow-hidden">

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085"
            alt="Web Development"
            className="w-full h-56 object-cover"
          />

          <div className="p-6">

            <h1 className="text-2xl font-bold text-gray-800 mb-3">
              Web Development
            </h1>

            <p className="text-gray-600 mb-5">
              Learn HTML, CSS, JavaScript and React.
            </p>

            <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg">
              Read More
            </button>

          </div>
        </div>
      </div>

      <Card
        channel="React and JavaScript"
        someObject={newArr}
      />

    </>
  )
}

export default App
