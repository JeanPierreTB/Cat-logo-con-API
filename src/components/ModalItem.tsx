import { HiX } from "react-icons/hi";
import type { ModalProps } from "@/interfaces/ModalProps";

function ModalItem({selectProduct,setIsModalOpen,setSelectedProduct}: ModalProps) {
  const closeModal = () => {
      setIsModalOpen(false)
      setSelectedProduct(undefined)
      const url = new URL(window.location.href)
      url.searchParams.delete("product")
      window.history.pushState({}, "", url)
  }
  return (
    <>
      <div
        onClick={closeModal}
        className="fixed inset-0 bg-black/50 z-40"
      />
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <div className="bg-white w-full max-w-lg rounded-xl shadow-xl p-6 relative animate-fadeIn">          
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-800">
              Información del producto
            </h3>
            <HiX
              onClick={closeModal}
              size={22}
              className="cursor-pointer text-gray-500 hover:text-red-500 transition"
            />
          </div>
          <img
            className="w-40 h-40 mx-auto object-contain mb-4"
            src={selectProduct.images[0]}
            alt={selectProduct.title}
          />
          <h2 className="text-xl font-bold text-center mb-2">
            {selectProduct.title}
          </h2>

          <p className="text-sm text-gray-600 text-center mb-4">
            {selectProduct.description}
          </p>

          <div className="grid grid-cols-2 gap-3 text-sm mb-4">
            <p className="font-medium">
              Categoría:
              <span className="ml-1 text-gray-600">{selectProduct.category}</span>
            </p>
            <p className="font-medium">
              Precio:
              <span className="ml-1 text-green-600 font-semibold">
                ${selectProduct.price}
              </span>
            </p>
            <p className="font-medium">
              Stock:
              <span
                className={`ml-1 font-semibold ${selectProduct.stock > 0 ? "text-blue-600" : "text-red-600"}`}
              >
                {selectProduct.stock}
              </span>
            </p>
            <p className="font-medium">
              Estado:
              <span className={`ml-1 font-semibold ${selectProduct.availabilityStatus === 'In Stock' ? "text-green-600" : "text-red-600"}`}>
                {selectProduct.availabilityStatus}
              </span>
            </p>
          </div>

          <div className="max-h-40 overflow-y-auto space-y-3">
            <h4 className="font-semibold text-gray-700">Reviews</h4>

            {selectProduct.reviews?.length ? (
              selectProduct.reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-gray-100 rounded-lg p-3 text-sm"
                >
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">
                      {review.reviewerName}
                    </span>
                    <span className="text-yellow-500">
                      ⭐ {review.rating}
                    </span>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-sm">
                No hay reviews disponibles.
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ModalItem;

