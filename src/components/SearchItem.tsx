import { FaSearch } from 'react-icons/fa'
import { useState,useEffect } from 'react'
import type { SearchProps } from '@/interfaces/SearchProps'

function SearchItem({ debouncedSearch,setDebouncedSearch, setLoading  }: SearchProps){
  const [search, setSearch] = useState('')
  
  useEffect(() => {
    if (search !== debouncedSearch) setLoading(true)
      const timer = setTimeout(() => {
        setDebouncedSearch(search)
        setLoading(false)
      }, 300)
      return () => clearTimeout(timer)
  }, [search, debouncedSearch])

  return (
    <div className='w-[30%] rounded-[8px] border border-gray-400 flex items-center p-[0.20rem] gap-[0.20rem]'>
      <FaSearch/>
      <input
        type='text'
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        placeholder='Buscar Item'
        className="outline-none focus:outline-none focus:ring-0 w-[100%]"
      />
    </div>
  )
}

export default SearchItem
