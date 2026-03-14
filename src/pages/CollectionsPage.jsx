import { useSelector } from 'react-redux'
import CollectionCard from '../components/collectionCard' // capitalized alias

function CollectionsPage() {
  const collection = useSelector((state) => state.collection.items)

  return (
    <div className="flex justify-start w-full flex-wrap gap-6 overflow-auto px-10 py-6">
      {collection.map((item) => (
        <CollectionCard
          key={item.id}
          item={item}
        />
      ))}
    </div>
  )
}

export default CollectionsPage
