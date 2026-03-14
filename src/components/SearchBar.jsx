import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

function SearchBar() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  function formSubmit(e) {
    e.preventDefault()
    dispatch(setQuery(text))
    console.log(text)
    setText('')
  }

  return (
    <div>
      <form
        onSubmit={(e) => formSubmit(e)}
        className="flex bg-gray-900 py-10 px-14"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          className="w-full border-2 px-4 py-2 text-xl rounded outline-none"
          type="text"
          placeholder="Search media here"
        />
        <button className="active:scale-95 cursor-pointer px-4 py-2 border-2 rounded ml-2">
          Search
        </button>
      </form>
    </div>
  )
}

export default SearchBar
