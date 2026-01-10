import { useEffect, useState, useMemo } from 'react'
import './App.css'
import SearchItem from './components/SearchItem'
import Card from './components/Card'
import type { Product } from './interfaces/Product'
import PaginationItem from './components/PaginationItem'
import TypeItem from './components/TypeItem'
import ModalItem from './components/ModalItem'

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [selectedProduct, setSelectedProduct] = useState<Product>()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [favorites, setFavorites] = useState<Set<number>>(new Set())
  const [showFavorites, setShowFavorites] = useState(false)
  const [loading, setLoading] = useState(true)
  const [pageLoading, setPageLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  useEffect(() => {
    setLoading(true)
    fetch("https://dummyjson.com/products")
      .then(res => res.json())
      .then(data => setProducts(data.products))
      .catch(err => console.warn(`Ocurrió el siguiente error: ${err}`))
      .finally(() => setLoading(false))
    
    const storedFavorites = localStorage.getItem('favorites')
    if (storedFavorites) setFavorites(new Set(JSON.parse(storedFavorites)))
  }, [])

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const productId = params.get("product")
    if (productId) {
      const product = products.find(product => product.id === Number(productId))
      if (product) {
        setSelectedProduct(product)
        setIsModalOpen(true)
      }
    }
  }, [products])

  useEffect(() => {
    setCurrentPage(1)
  }, [debouncedSearch, showFavorites])

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      const isFav = favorites.has(product.id)
      return showFavorites ? matchesSearch && isFav : matchesSearch
    })
  }, [products, debouncedSearch, favorites, showFavorites])

  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )
 
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage)

  return (
    <div className='relative flex flex-col gap-[1rem] p-4'>
      <h1 className='text-[30px] text-gray-800 font-bold'>Productos disponibles</h1>

      <div className='flex flex-col md:flex-row items-center justify-between gap-4 w-full'>
        <SearchItem debouncedSearch={debouncedSearch} setDebouncedSearch={setDebouncedSearch} setLoading={setLoading} />
        <TypeItem showFavorites={showFavorites} onChange={setShowFavorites} />
      </div>

      <hr className='mt-4 w-full border border-gray-300' />

      {!loading && filteredProducts.length > 0 && (
        <PaginationItem
          currentPage={currentPage}
          filteredProducts={filteredProducts}
          setPageLoading={setPageLoading}
          setCurrentPage={setCurrentPage}
          totalPages={totalPages}
        />
      )}

      <div className='flex flex-wrap gap-4 justify-center mt-4'>
        {(loading || pageLoading) && <p className='text-gray-600 text-lg'>Cargando...</p>}
        {!loading && !pageLoading && paginatedProducts.length === 0 && (
          <p className='text-gray-600 text-lg'>No se encontraron productos</p>
        )}
        {!loading && !pageLoading && paginatedProducts.map(product => (
          <Card
            key={product.id}
            product={product}
            isFavorite={favorites.has(product.id)}
            setFavorites={setFavorites}
            setSelectedProduct={setSelectedProduct}
            setIsModalOpen={setIsModalOpen}
          />
        ))}
      </div>

      {selectedProduct && isModalOpen && (
        <ModalItem 
          selectProduct={selectedProduct}
          setIsModalOpen={setIsModalOpen} 
          setSelectedProduct={setSelectedProduct}
        />
      )}
    </div>
  )
}

export default App
