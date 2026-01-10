import type { Product } from "./Product";

export interface ModalProps {
  selectProduct:Product,
  setIsModalOpen:React.Dispatch<React.SetStateAction<boolean>>
  setSelectedProduct:React.Dispatch<React.SetStateAction<Product | undefined>>
}