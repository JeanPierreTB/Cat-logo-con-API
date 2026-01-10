import type{ Product } from "./Product"

export interface CardProps {
  product: Product
  isFavorite: boolean
  setIsModalOpen:React.Dispatch<React.SetStateAction<boolean>>
  setSelectedProduct:React.Dispatch<React.SetStateAction<Product | undefined>>
  setFavorites: React.Dispatch<React.SetStateAction<Set<number>>>
}