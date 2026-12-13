import './Loader.css'

function Loader({ message = 'Loading employees...' }) {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader-spinner" aria-hidden="true" />
      <span className="loader-message">{message}</span>
    </div>
  )
}

export default Loader