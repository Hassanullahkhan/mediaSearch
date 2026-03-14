import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

function Tabs() {
  const tabs = ['photos', 'videos', 'GIFs']
  //dispatch is from Tabs
  const dispatch = useDispatch()

  //using useSelector from redux searchSlice file for persisting current Active Tab in the UI
  const currActiveTab = useSelector((state) => state.search.activeTabs)
  console.log(currActiveTab)

  return (
    <div className="flex gap-5 p-10">
      {tabs.map((item, idx) => {
        return (
          <button
            onClick={() => {
              dispatch(setActiveTabs(item))
            }}
            key={idx}
            className={`${currActiveTab === item ? 'bg-blue-700' : 'bg-gray-500'} transition px-5 py-2 rounded active:scale-95 uppercase`}
          >
            {item}
          </button>
        )
      })}
    </div>
  )
}

export default Tabs
