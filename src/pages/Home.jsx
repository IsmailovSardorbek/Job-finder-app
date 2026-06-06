import FiltersPanel from '../components/FiltersPanel/FiltersPanel'
import JobsList from '../components/JobsList/JobsList'

export default function Home() {
  return (
    <div className='home'>
      <div className='container'>
        <div className='home-wrapper'>
          <FiltersPanel />
          <JobsList />
        </div>
      </div>
    </div>
  )
}
