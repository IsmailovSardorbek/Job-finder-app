import { Link, useParams } from 'react-router'
import { jobsList } from '../data/jobsList'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft } from '@fortawesome/free-solid-svg-icons'
import JobDetailsBox from '../components/JobDetailsBox/JobDetailsBox'

export default function JobDetails() {
  const { id } = useParams()

  const job = jobsList.find((j) => j.id === +id)

  return (
    <div className='job-details'>
      <div className='container'>
        <div className='job-details__content'>
          <Link to='/' className='home-link'>
            <FontAwesomeIcon icon={faArrowLeft} className='arrow-icon' />
            &nbsp; Back to search
          </Link>

          <JobDetailsBox job={job} />
        </div>
      </div>
    </div>
  )
}
