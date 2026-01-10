import { FaStar } from 'react-icons/fa'
import type { Product } from '@/interfaces/Product'
import type{ CardProps } from '@/interfaces/CarProps'

function Card({ product,isFavorite,setIsModalOpen, setSelectedProduct ,setFavorites }: CardProps) {
  const openModal = (product: Product) => {
      setSelectedProduct(product)
      setIsModalOpen(true)
      const url = new URL(window.location.href)
      url.searchParams.set("product", product.id.toString())
      window.history.pushState({}, "", url)
  }

  const toggleFavorite = (id: number) => {
      setFavorites(prev => {
        const newFavorites = new Set(prev)
        newFavorites.has(id) ? newFavorites.delete(id) : newFavorites.add(id)
        localStorage.setItem('favorites', JSON.stringify([...newFavorites]))
        return newFavorites
      })
  }

  return (
    <div className="bg-gray-50 rounded-xl max-w-[30%] p-4 min-h-[20rem] shadow-sm hover:shadow-lg transition border border-gray-200 relative cursor-pointer">
      <FaStar
        size={22}
        onClick={(e) => {
          e.stopPropagation()
          toggleFavorite(product.id)
        }}
        className={`absolute top-3 right-3 cursor-pointer transition-colors ${
          isFavorite ? 'text-yellow-400' : 'text-gray-300'
        }`}
      />

      <div onClick={()=>openModal(product)}>
        <img
          className="max-w-[10rem] mx-auto mb-4 object-contain"
          src={product.images[0]}
          alt={product.title}
        />
        <h2 className="text-lg font-semibold text-center mb-2">{product.title}</h2>
        <p className="text-sm text-gray-600 text-center line-clamp-3">{product.description}</p>
      </div>
    </div>
  )
}

export default Card
