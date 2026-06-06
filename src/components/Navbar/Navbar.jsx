import { Link } from 'react-router'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faBriefcase, faSearch } from '@fortawesome/free-solid-svg-icons'
import { faHeart, faSun } from '@fortawesome/free-regular-svg-icons'
import './navbar.css'

export default function Navbar() {
  return (
    <div className='site-nav'>
      <div className='container'>
        <div className='nav-wrapper'>
          <Link to='/' className='site-logo'>
            <FontAwesomeIcon icon={faBriefcase} className='site-icon' />
            <h3>JobFinder</h3>
          </Link>

          <div className='search-form'>
            <FontAwesomeIcon icon={faSearch} />

            <input
              type='text'
              placeholder='Search job titles or companies...'
            />
          </div>
          <div className='nav-actions'>
            <Link to='/favorites' className='favs-link'>
              <FontAwesomeIcon icon={faHeart} />
            </Link>

            <button className='theme-btn'>
              <FontAwesomeIcon icon={faSun} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
