import { useContext } from 'react'
import Context from '../context'
import JobsList from '../components/JobsList/JobsList'
import FavoriteJobsList from '../components/FavoriteJobsList/FavoriteJobsList'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHeart } from '@fortawesome/free-solid-svg-icons'
import EmptyMessage from '../components/EmptyMessage/EmptyMessage'

export default function Favorites() {
  const { favoriteJobs } = useContext(Context)

  return (
    <>
      <div id='fav-jobs'>
        <div className='container'>
          <div className='fav-jobs__header'>
            <div className='favs-icon'>
              <FontAwesomeIcon icon={faHeart} fontSize={22} />
            </div>
            <div className='header-text'>
              <h1>Saved Jobs</h1>
              <p>
                {favoriteJobs.length} job{favoriteJobs.length === 1 ? '' : 's'}{' '}
                saved
              </p>
            </div>
          </div>
          {favoriteJobs.length > 0 ? <FavoriteJobsList /> : <EmptyMessage />}
        </div>
      </div>
    </>
  )
}
