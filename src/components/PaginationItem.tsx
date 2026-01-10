import { HiChevronLeft, HiChevronRight } from "react-icons/hi";
import type { PaginationProps } from "@/interfaces/PaginationProps";

function PaginationItem({currentPage,filteredProducts,setPageLoading,setCurrentPage,totalPages}: PaginationProps) {
  const goPrev = () => {
    if (currentPage > 1) {
      setPageLoading(true)
      setTimeout(() => {
        setCurrentPage(current=>current-1)
        setPageLoading(false)
      }, 200)
    }
  }

  const goNext = () => {
    if (currentPage < totalPages) {
      setPageLoading(true)
      setTimeout(() => {
        setCurrentPage(current=>current+1)
        setPageLoading(false)
      }, 200)
    }
  }

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages && page !== currentPage) {
      setPageLoading(true)
      setTimeout(() => {
        setCurrentPage(page)
        setPageLoading(false)
      }, 200)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value =parseInt(e.target.value);
    setCurrentPage(value)

    if (!isNaN(value) && value >= 1 && value <= totalPages) {
        goToPage(value);
    }
  };

  return (
    <div className="flex items-center justify-between w-full mt-4">
      <p>
        Mostrando página {currentPage} de {totalPages} ({filteredProducts.length} productos)
      </p>
      <div className="flex items-center gap-2">
        <HiChevronLeft
          size={30}
          className={`rounded-[4px] p-1 ${
            currentPage === 1
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-400 cursor-pointer text-white"
          }`}
          onClick={currentPage === 1 ? undefined : goPrev}
        />
        <input
          type="number"
          className="w-[3rem] text-center border border-gray-300 rounded-[4px]"
          value={currentPage}
          onChange={handleChange}
          min={1}
          max={totalPages}
        />
        <p>de {totalPages}</p>
        <HiChevronRight
          size={30}
          className={`rounded-[4px] p-1 ${
            currentPage === totalPages
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-400 cursor-pointer text-white"
          }`}
          onClick={currentPage === totalPages ? undefined : goNext}
        />
      </div>
    </div>
  );
}

export default PaginationItem;

