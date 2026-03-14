import { Bookmark } from 'lucide-react'

import PropTypes from 'prop-types'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast } from '../redux/features/collectionSlice'

function ResultCard({ item }) {
  const dispatch = useDispatch()

  const addToCollection = (item) => {
    dispatch(addCollection(item))
    dispatch(addedToast())
  }

  return (
    <div className="w-[18vw] relative h-80 bg-white rounded overflow-hidden">
      {item.type === 'photo' && (
        <img
          loading="lazy"
          className="h-full w-full object-cover object-center"
          src={item.src}
          alt={item.title}
        />
      )}
      {item.type === 'video' && (
        <video
          className="h-full w-full object-cover object-center"
          autoPlay
          muted
          loop
          src={item.src}
        />
      )}
      {item.type === 'gif' && (
        <img
          loading="lazy"
          className="h-full w-full object-cover object-center"
          src={item.src}
          alt={item.title}
        />
      )}

      <div
        className="flex justify-between items-center h-[35%] w-full px-2 absolute bottom-0 "
        id="bottom"
      >
        <h3 className="flex text-gray-200 font-semibold text-lg w-[75%]">
          {item.title}
        </h3>
        <button
          onClick={() => addToCollection(item)}
          className="flex bg-gray-600 rounded font-semibold text-md px-3 py-1 cursor-pointer"
        >
          <Bookmark onClick={() => addedToast()} />
        </button>
      </div>
    </div>
  )
}

ResultCard.propTypes = {
  item: PropTypes.shape({
    type: PropTypes.oneOf(['photo', 'video', 'gif']).isRequired,
    src: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
}

export default ResultCard
