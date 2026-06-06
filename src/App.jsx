import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router'
import Navbar from './components/Navbar/Navbar'
import Home from './pages/Home'
import JobDetails from './pages/JobDetails'
import Context from './context'
import Favorites from './pages/Favorites'
import useLocalStorage from './hooks/useLocalStorage'
import { jobsList } from './data/jobsList'

function App() {
  const [favoriteJobs, setFavoriteJobs] = useLocalStorage('favoriteJobs', [])

  useEffect(() => {
    localStorage.setItem('favoriteJobs', JSON.stringify(favoriteJobs))
  }, [favoriteJobs])

  const addToFavorites = (event, id) => {
    event.preventDefault()
    event.stopPropagation()

    const job = jobsList.find((j) => j.id === id)

    setFavoriteJobs((prev) =>
      prev.some((j) => j.id === job.id)
        ? prev.filter((j) => j.id !== job.id)
        : [...prev, job],
    )
  }

  return (
    <>
      <Context.Provider value={{ favoriteJobs, addToFavorites }}>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/job/:id' element={<JobDetails />} />
          <Route path='/favorites' element={<Favorites />} />
        </Routes>
      </Context.Provider>
    </>
  )
}

export default App
