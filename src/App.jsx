import { Routes, Route } from 'react-router-dom'

import HomePage from './pages/HomePage'
import CollectionsPage from './pages/CollectionsPage'
import Header from './components/Header'
import { ToastContainer } from 'react-toastify'
const App = () => {
  return (
    <div className="min-h-screen text-white w-full bg-gray-950">
      <Header />
      <Routes>
        <Route
          path="/"
          element={<HomePage />}
        ></Route>
        <Route
          path="/collection"
          element={<CollectionsPage />}
        ></Route>
      </Routes>

      <ToastContainer
        style={{ fontFamily: 'var(--toastify-font-family)', fontSize: '24px', fontWeight: '600' }}
      />
    </div>
  )
}

export default App
