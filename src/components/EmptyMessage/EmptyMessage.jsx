import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlassMinus } from '@fortawesome/free-solid-svg-icons'
import './empty-message.css'

export default function EmptyMessage() {
  return (
    <div className='empty-msg-box'>
      <FontAwesomeIcon
        icon={faMagnifyingGlassMinus}
        style={{ marginBottom: '40px' }}
        size='2x'
        color='rgb(148 163 184)'
      />
      <h3>No saved jobs yet</h3>
      <p>
        Jobs you save will appear here. Click the heart icon on any job card to
        save it for later.
      </p>
    </div>
  )
}
