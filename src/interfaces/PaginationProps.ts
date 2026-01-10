import type { Product } from "./Product"

export interface PaginationProps {
  currentPage:number
  filteredProducts:Product[]
  setPageLoading:React.Dispatch<React.SetStateAction<boolean>>
  setCurrentPage:React.Dispatch<React.SetStateAction<number>>
  totalPages:number
}
