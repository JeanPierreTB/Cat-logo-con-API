import type { TypeProps } from "@/interfaces/TypeProps"

function TypeItem({ showFavorites, onChange }: TypeProps) {
  return (
    <div className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={showFavorites}
        onChange={() => onChange(!showFavorites)}
        id="favFilter"
      />
      <label htmlFor="favFilter" className="text-gray-700 cursor-pointer">
        Mostrar solo favoritos
      </label>
    </div>
  )
}

export default TypeItem
