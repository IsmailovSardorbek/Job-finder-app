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
  const [jobs, setJobs] = useState(jobsList)

  const [favoriteJobs, setFavoriteJobs] = useLocalStorage('favoriteJobs', [])

  useEffect(() => {
    localStorage.setItem('favoriteJobs', JSON.stringify(favoriteJobs))
  }, [favoriteJobs])

  const addToFavorites = (event, id) => {
    event.preventDefault()
    event.stopPropagation()

    const job = jobs.find((j) => j.id === id)

    setFavoriteJobs((prev) =>
      prev.some((j) => j.id === job.id)
        ? prev.filter((j) => j.id !== job.id)
        : [...prev, job],
    )
  }

  const [rangeValue, setRangeValue] = useState(0)

  const [filteredJobsList, setFilteredJobsList] = useState(jobsList)

  const filterByLocation = (locationName) => {
    setFilteredJobsList(
      jobs.filter((job) =>
        job.city.toLowerCase().includes(locationName.toLowerCase()),
      ),
    )
  }

  const filterBySalary = (salaryValue) => {
    setFilteredJobsList(
      jobs.filter(
        (job) => salaryValue >= job.minSalary && salaryValue <= job.maxSalary,
      ),
    )
  }
  return (
    <>
      <Context.Provider
        value={{
          favoriteJobs,
          addToFavorites,
          rangeValue,
          setRangeValue,
          filteredJobsList,
          filterByLocation,
          filterBySalary,
        }}
      >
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
