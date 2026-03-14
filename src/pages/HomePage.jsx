import { useSelector } from 'react-redux'
import SearchBar from '../components/SearchBar'
import { lazy, Suspense } from 'react'

const Tabs = lazy(() => import('../components/Tabs'))
const ResultGrid = lazy(() => import('../components/ResultGrid'))

const HomePage = () => {
  const { query } = useSelector((store) => store.search)

  return (
    <div>
      <SearchBar />
      {query != '' && (
        <Suspense fallback={<div>Loading...</div>}>
          <Tabs />
          <ResultGrid />
        </Suspense>
      )}
    </div>
  )
}

export default HomePage
