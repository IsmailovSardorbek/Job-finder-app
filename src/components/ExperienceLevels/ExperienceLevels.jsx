import { experienceLevels } from '../../data/experienceLevels'
import './experience-levels.css'

export default function ExperienceLevels() {
  return (
    <ul className='experiences-list'>
      <h4>Experience Level</h4>
      {experienceLevels.map((exp) => {
        return (
          <li className='exp-level' key={exp}>
            <input type='checkbox' name={exp} id={exp} />
            &nbsp;
            <label htmlFor={exp}>{exp}</label>
          </li>
        )
      })}
    </ul>
  )
}
