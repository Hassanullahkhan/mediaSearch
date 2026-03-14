import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <div className="flex justify-between items-center bg-blue-900 p-2 text-2xl font-semibold">
      Media Search
      <div className="flex gap-4 text-sm justify-center">
        <Link
          className="text-white hover:text-gray-200 transition"
          to="/"
        >
          Search
        </Link>
        <Link
          className="text-white hover:text-gray-200 transition"
          to="/collection"
        >
          Collection
        </Link>
      </div>
    </div>
  )
}

export default Header
