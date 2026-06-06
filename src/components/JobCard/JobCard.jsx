import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock, faHeart } from '@fortawesome/free-regular-svg-icons'
import { faHeart as faFilledHeart } from '@fortawesome/free-solid-svg-icons'
import {
  faBriefcase,
  faDollarSign,
  faLocationDot,
} from '@fortawesome/free-solid-svg-icons'
import './job-card.css'
import { useContext } from 'react'
import Context from '../../context'

export default function JobCard({ job, daysAgo }) {
  const { favoriteJobs, addToFavorites } = useContext(Context)

  return (
    <li className='job' key={job.id}>
      <Link to={`/job/${job.id}`}>
        <div className='job-card'>
          <div className='job-name'>
            <div className='job-name__left'>
              <div className='job-avatar'>
                {job.company.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h3>
                  {job.title.slice(0, 10)}
                  {job.title.slice(0, 10).length >= job.title.length
                    ? ''
                    : '...'}
                </h3>
                <div className='company-title'>{job.company}</div>
              </div>
            </div>

            <button
              className='like-btn'
              onClick={(e) => addToFavorites(e, job.id)}
            >
              <FontAwesomeIcon
                icon={
                  favoriteJobs.some((j) => j.id === job.id)
                    ? faFilledHeart
                    : faHeart
                }
                color={favoriteJobs.some((j) => j.id === job.id) ? 'red' : ''}
              />
            </button>
          </div>

          <div className='job-details'>
            <div className='job-location'>
              <FontAwesomeIcon icon={faLocationDot} />
              &nbsp;
              {job.city}
            </div>

            <div className='job-salary'>
              <FontAwesomeIcon icon={faDollarSign} />
              &nbsp;
              {`$${job.minSalary}k - $${job.maxSalary}k`}
            </div>

            <hr />

            <div className='job-requirements'>
              <div className='work-type'>
                <FontAwesomeIcon icon={faBriefcase} />
                &nbsp;
                {job.workTypes.slice(0, 1).join``}
              </div>

              <div className='job-level'>{job.level}</div>

              <div className='posted-date'>
                <FontAwesomeIcon icon={faClock} />
                &nbsp;
                {daysAgo === 0
                  ? 'Today'
                  : `${daysAgo} day${daysAgo === 1 ? '' : 's'} ago`}
              </div>
            </div>
          </div>
        </div>
      </Link>
    </li>
  )
}
