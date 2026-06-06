import { useContext } from 'react'
import Context from '../../context'
import JobCard from '../JobCard/JobCard'
import './favorite-jobs-list.css'

export default function FavoriteJobsList() {
  const { favoriteJobs } = useContext(Context)

  return (
    <div className='favs-list'>
      {favoriteJobs.map((favJob) => {
        function parseDate(dateStr) {
          const [day, month, year] = dateStr.split('.')
          return new Date(`${year}-${month}-${day}`)
        }

        const daysAgo = Math.floor(
          (new Date() - parseDate(favJob.postedDate)) / (1000 * 60 * 60 * 24),
        )

        return <JobCard job={favJob} daysAgo={daysAgo} />
      })}
    </div>
  )
}
