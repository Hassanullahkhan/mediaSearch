import ResultCard from './ResultCard'

import { fetchPhotos, fetchVideos, fetchGifs } from '../api/mediaApi'
import { useDispatch, useSelector } from 'react-redux'

import { setLoading, setError, setResults } from '../redux/features/searchSlice'
import { useEffect } from 'react'

function ResultGrid() {
  const dispatch = useDispatch()
  const { query, loading, activeTabs, results, error } = useSelector(
    (store) => store.search,
  )

  useEffect(() => {
    if (!query) return
    const getData = async () => {
      try {
        dispatch(setLoading()) //value is true
        let data = []
        if (activeTabs === 'photos') {
          let response = await fetchPhotos(query)
          data = response.data.results.map((item) => ({
            id: item.id,
            type: 'photo',
            title: item.alt_description,
            thumbnail: item.urls.small,
            src: item.urls.full,
          }))
        }
        if (activeTabs === 'videos') {
          let response = await fetchVideos(query)
          data = response.videos.map((item) => ({
            id: item.id,
            type: 'video',
            title: item.user.name || 'video',
            thumbnail: item.image,
            src: item.video_files[0].link,
          }))
        }
        if (activeTabs === 'GIFs') {
          let response = await fetchGifs(query)
          data = response.data.map((item) => ({
            id: item.id,
            type: 'gif',
            title: item.title || 'GIF',
            thumbnail: item.images.original.url,
            src: item.url,
          }))
        }
        // data is saved in results now
        console.log(data)
        dispatch(setResults(data))
      } catch (error) {
        dispatch(setError(error))
      }
    }
    getData()
  }, [query, activeTabs, dispatch])

  if (error) return <h1>Error</h1>
  if (loading) return <h1>Loading...</h1>

  return (
    <div className="flex h-[80%] justify-center flex-wrap gap-5 overflow-auto px-10">
      {results.map((item, idx) => {
        return (
          <div key={idx}>
            <ResultCard item={item} />
          </div>
        )
      })}
    </div>
  )
}

export default ResultGrid
