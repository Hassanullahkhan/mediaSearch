import axios from 'axios'

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY

export async function fetchPhotos(query, page = 1, per_page = 15) {
  const response = await axios.get('https://api.unsplash.com/search/photos', {
    //query structure
    params: { query, page, per_page },
    headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
  })
  return response
}

export async function fetchVideos(query, per_page = 15) {
  const response = await axios.get('/pexels/v1/videos/search', {
    params: { query, per_page },
    headers: { Authorization: PEXELS_KEY },
  })
  return response.data
}

export async function fetchGifs(query, limit = 10) {
  const response = await axios.get('https://api.giphy.com/v1/gifs/search', {
    //query structure
    params: { q: query, limit, api_key: GIPHY_KEY },
  })
  return response.data
}
