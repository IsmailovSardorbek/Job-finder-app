import { jobTypes } from '../../data/jobtypes'
import './job-types.css'

export default function JobTypes() {
  return (
    <ul className='job-types__list'>
      <h4>Job Type</h4>
      {jobTypes.map((type) => {
        return (
          <li className='job-type' key={type}>
            <input type='checkbox' name={type} id={type} />
            &nbsp;
            <label htmlFor={type}>{type}</label>
          </li>
        )
      })}
    </ul>
  )
}
