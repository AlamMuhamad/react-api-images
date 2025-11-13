import axios from 'axios'

import React, { useEffect, useState } from 'react'

export default function App() {
  const [userData, setUserData] = useState([])
  const [page, setPage] = useState(0)
  const perPage = 6 // number of images per page

  const getData = async () => {
    const response = await axios.get('https://picsum.photos/v2/list?page=3&limit=30')
    setUserData(response.data)
  }

  useEffect(() => {
    getData()
  }, [])

  const prevPage = () => {
    if (page > 0) setPage(page - 1)
  }

  const nextPage = () => {
    if ((page + 1) * perPage < userData.length) setPage(page + 1)
  }

  const start = page * perPage
  const end = start + perPage
  const visibleImages = userData.slice(start, end)

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
   
      <div className='flex justify-center gap-4 my-4'>
        <button onClick={prevPage} className='px-4 py-2 bg-blue-600 rounded hover:bg-blue-700'>Prev</button>
        <button onClick={nextPage} className='px-4 py-2 bg-blue-600 rounded hover:bg-blue-700'>Next</button>
      </div>
      <div className='flex flex-wrap gap-4 justify-center'>
        {visibleImages.map((elem, idx) => (
          <a href={elem.url} key={idx} className='text-center'>
            <div className='h-48 w-44 bg-white rounded-2xl overflow-hidden'>
              <img className='h-36 w-full object-cover' src={elem.download_url} alt={elem.author} />
              <h1 className='text-black text-sm font-medium p-1 truncate'>{elem.author}</h1>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}