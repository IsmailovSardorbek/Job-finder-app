import { useContext, useState } from 'react'
import ExperienceLevels from '../ExperienceLevels/ExperienceLevels'
import JobTypes from '../JobTypes/JobTypes'
import Context from '../../context'
import './filters-panel.css'

export default function FiltersPanel() {
  const { rangeValue, setRangeValue, filterByLocation, filterBySalary } =
    useContext(Context)

  const [locationValue, setLocationValue] = useState('')

  return (
    <div className='filters-panel'>
      <div className='filters-heading'>
        <h3>Filters</h3>
        <button className='clear-filters__btn'>Clear all</button>
      </div>
      <div className='location-search__form'>
        <label htmlFor='location'>Location</label>
        <input
          type='text'
          id='location'
          name='location'
          placeholder='e.g. New York, Remote'
          className='location-input'
          value={locationValue}
          onChange={(e) => {
            setLocationValue(e.target.value)
            filterByLocation(e.target.value)
          }}
        />
      </div>

      <div className='salary-search__form'>
        <div className='salary-heading'>
          <h5>Minimum Salary</h5>
          <div className='salary-amount'>
            {rangeValue === 0 ? 'Any' : `$${rangeValue}k+`}
          </div>
        </div>

        <input
          type='range'
          min={0}
          max={200}
          step={10}
          value={rangeValue}
          className='range-input'
          onChange={(e) => {
            setRangeValue(e.target.value)
            filterBySalary(rangeValue)
          }}
        />

        <div className='salary-range'>
          <div className='min-salary'>$0</div>
          <div className='max-salary'>$200k+</div>
        </div>
      </div>

      <JobTypes />
      <ExperienceLevels />
    </div>
  )
}
