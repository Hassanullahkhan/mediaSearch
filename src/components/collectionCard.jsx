import { useDispatch } from 'react-redux'
import { removeCollection, removedCollectionToast } from '../redux/features/collectionSlice'

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch()

  const clearAllItems = (item) => {
    dispatch(removeCollection(item.id))
    dispatch(removedCollectionToast())
  }

  return (
    <div>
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
            onClick={() => clearAllItems(item)}
            className="flex bg-gray-600 rounded font-semibold text-md px-3 py-1 cursor-pointer"
          >
            Remove Collection
          </button>
        </div>
      </div>
    </div>
  )
}

export default CollectionCard
