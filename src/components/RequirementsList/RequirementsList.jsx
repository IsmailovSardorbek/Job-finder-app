import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCircleCheck } from '@fortawesome/free-regular-svg-icons'
import './requirements-list.css'

export default function RequirementsList({ requirements }) {
  return (
    <ul className='requirements-list'>
      {requirements.map((req) => (
        <li className='req-item'>
          <FontAwesomeIcon
            icon={faCircleCheck}
            color='rgb(59 130 246)'
            fontSize={18}
          />
          &nbsp; &nbsp;
          {req}
        </li>
      ))}
    </ul>
  )
}
