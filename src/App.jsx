import { useState, useEffect } from 'react'

function App() {
  const [languages, setLanguages] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('/data.json')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch languages')
        }
        return response.json()
      })
      .then(data => {
        setLanguages(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const filteredLanguages = languages.filter(lang =>
    lang.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div className="min-h-screen bg-blue-100 flex items-center justify-center flex-col">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-1000 mx-auto mb-4"></div>
          <h1 className="text-3xl font-bold text-slate-800">Loading...</h1>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-linear-to-br bg-red-100 flex items-center justify-center flex-col">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-500 mb-2">Oops! Something went wrong</h1>
          <p className="text-slate-500">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-blue-100 flex flex-1 items-center justify-center flex-col bg-cover bg-center">
      <div className="flex flex-1 flex-col max-h-screen max-w-2xl w-full mx-auto p-6 bg-white">
        <h1 className="text-center text-4xl font-bold text-slate-800 mb-8 bg-linear-to-r bg-blue-100 bg-clip-text">
          Popular Programming Languages in 2025
        </h1>
        <div className="mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter programming languages"
            className="w-full px-4 py-3 text-lg rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-1000 focus:border-transparent transition-all duration-200 shadow-sm"
          />
        </div>
        <div className="flex flex-col flex-1 overflow-auto">
          <ul className="space-y-3">
            {filteredLanguages.map((lang, index) => (
              <li
                key={index}
                className="text-center text-xl font-medium text-slate-500"
              >
                {lang}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default App
