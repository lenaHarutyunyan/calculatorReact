import { useState } from 'react'
import { FaShoppingCart, FaTrashAlt } from 'react-icons/fa'

function App() {
  const initalState = [
    { id: 1, value: 0 },
    { id: 2, value: 0 },
    { id: 3, value: 0 },
    { id: 4, value: 0 },
    { id: 5, value: 0 }
  ];

  const [counts, setCounts] = useState(initalState);

  const increment = (id) => {
    setCounts((arr) => arr.map((item) =>
        item.id === id ? { ...item, value: item.value + 1 } : item
      ))
  }

  const decrement = (id) => {
    setCounts((arr) =>
      arr.map((item) =>
        item.value > 0 && item.id === id ? { ...item, value: item.value - 1 } : item)
    )
  }

  const remove = (id) => {
    setCounts((arr) => arr.filter((item) => item.id !== id))
  }

  const restore = () => {
    setCounts(initalState);
  }

  const refresh = () => {
    setCounts((arr) => arr.map((item) => ({ ...item, value: 0 })))
  }

  const activeRows = counts.filter((item) => item.value > 0).length;

  return (
    <div className='w-full h-screen flex justify-center items-center bg-gray-900'>
      <div className='w-80 h-[50vh] flex flex-col items-center pt-10 gap-5 bg-white'>
        <div className='flex items-center gap-2 text-3xl'>
          <FaShoppingCart />
          <span className='bg-cyan-300 px-6 py-1 rounded-xl'>{activeRows}</span>
          <span>items</span>
        </div>
        <div className='flex gap-5 text-white'>
          <button onClick={refresh} className='bg-green-400 p-2 rounded-xl cursor-pointer'>Refresh Numbers</button>
          <button onClick={restore} className='bg-blue-400 p-2 rounded-xl cursor-pointer disabled:bg-blue-200' disabled={counts.length > 0}>Restore</button>
        </div>
        <div className='flex flex-col gap-5 max-h-[30vh] overflow-auto'>
          {counts.map((item) => (
            <div key={item.id} className='flex gap-3 text-xl'>
              <span className='bg-blue-500 px-2 py-1 rounded-xs'>{item.value}</span>
              <button onClick={() => increment(item.id)} className='bg-gray-400 px-2 py-1 rounded-xs cursor-pointer'>+</button>
              <button onClick={() => decrement(item.id)} className='bg-green-500 px-2 py-1 rounded-xs cursor-pointer' disabled={item.value == 0}>-</button>
              <button onClick={() => remove(item.id)} className='bg-red-500 px-2 py-1 rounded-xs cursor-pointer'><FaTrashAlt /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App;
