import { useContext } from 'react'
import { Link } from 'react-router'
import Context from '../../context'
import JobCard from '../JobCard/JobCard'
import EmptyMessage from '../EmptyMessage/EmptyMessage'
import './jobs-list.css'

export default function JobsList() {
  const { filteredJobsList, setFavoriteJobs, addToFavorites } =
    useContext(Context)

  return (
    <div className='jobs'>
      <div className='jobs-heading'>
        <h1>Find your next role</h1>
        <p>12 jobs available</p>
      </div>
      {filteredJobsList.length === 0 ? (
        <EmptyMessage />
      ) : (
        <ul className='jobs-list'>
          {filteredJobsList.map((job) => {
            function parseDate(dateStr) {
              const [day, month, year] = dateStr.split('.')
              return new Date(`${year}-${month}-${day}`)
            }

            const daysAgo = Math.floor(
              (new Date() - parseDate(job.postedDate)) / (1000 * 60 * 60 * 24),
            )

            return (
              <JobCard
                job={job}
                daysAgo={daysAgo}
                key={job.id}
                addToFavorites={addToFavorites}
              />
            )
          })}
        </ul>
      )}
    </div>
  )
}
