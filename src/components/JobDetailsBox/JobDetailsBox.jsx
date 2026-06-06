import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faClock } from '@fortawesome/free-regular-svg-icons'
import {
  faBriefcase,
  faDollarSign,
  faLocationDot,
  faShareNodes,
} from '@fortawesome/free-solid-svg-icons'
import { faHeart } from '@fortawesome/free-regular-svg-icons'
import './jobdetails-box.css'
import RequirementsList from '../RequirementsList/RequirementsList'

export default function JobDetailsBox({ job }) {
  return (
    <div className='job-details__box'>
      <div className='job-details__header'>
        <div className='job-header__top'>
          <div className='avatar'>{job.company.slice(0, 2).toUpperCase()}</div>
          <div className='job-summary'>
            <h1 className='job-title'>{job.title}</h1>
            <div className='company-name'>{job.company}</div>
            <div className='summary-bottom'>
              <div className='job-city'>
                <FontAwesomeIcon
                  icon={faLocationDot}
                  color='rgb(148 163 184)'
                />
                &nbsp;
                {job.city}
              </div>
              <div className='job-salary'>
                <FontAwesomeIcon icon={faDollarSign} color='rgb(148 163 184)' />
                &nbsp; ${job.minSalary}k - ${job.maxSalary}k
              </div>
              <div className='job-posted__date'>
                <FontAwesomeIcon icon={faClock} color='rgb(148 163 184)' />
                &nbsp; Posted {''}
                {job.postedDate}
              </div>
            </div>
          </div>

          <div className='job-actions'>
            <button className='apply-btn'>Apply Now</button>
            <div className='actions-bottom'>
              <button className='save-btn'>
                <FontAwesomeIcon icon={faHeart} />
                Save
              </button>
              <button className='share-btn'>
                <FontAwesomeIcon icon={faShareNodes} />
              </button>
            </div>
          </div>
        </div>
        <div className='job-header__bottom'>
          <div className='work-types'>
            {job.workTypes.map((workType) => {
              return (
                <div className='type'>
                  <FontAwesomeIcon icon={faBriefcase} />
                  {workType}
                </div>
              )
            })}
            <div className='level'>{job.level} Level</div>
          </div>
        </div>
      </div>

      <div className='job-description'>
        <h2 className='description-title'>About the role</h2>
        {job.aboutRole.map((text) => (
          <p className='description-text'>{text}</p>
        ))}

        <h2 className='requirements-title'>Requirements</h2>

        <RequirementsList requirements={job.requirements} />
      </div>
    </div>
  )
}
