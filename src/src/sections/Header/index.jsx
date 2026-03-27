import fileResume from '../../assets/resume.pdf';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown, faCode } from '@fortawesome/free-solid-svg-icons'
import { data } from '../../contents/header'
import Picture from "../../components/Picture";

const Header = () => {
  return (
    <div className="flex flex-col gap-3 animate-fadeInUp">

      {/* Profile picture with blue ring */}
      <div className="relative w-fit">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'linear-gradient(135deg, #1e40af, #60a5fa)',
            padding: '2px',
            borderRadius: '9999px',
          }}
        />
        <div className="relative" style={{ padding: '3px' }}>
          <Picture image={data.image} title={data.name} />
        </div>
        {/* Online indicator */}
        <span
          className="absolute bottom-1 right-1 w-3 h-3 rounded-full border-2"
          style={{ background: '#22d3ee', borderColor: '#0a0f1e' }}
        />
      </div>

      {/* Name */}
      <div className="text-left">
        <div className="text-3xl font-bold cursor-blink" style={{ color: '#e2e8f0', fontFamily: "'Space Mono', monospace" }}>
          {data.name}
        </div>
      </div>

      {/* Title badge */}
      <div className="flex items-center gap-2">
        <FontAwesomeIcon icon={faCode} style={{ color: '#60a5fa' }} className="text-xs" />
        <span className="text-sm" style={{ color: '#60a5fa' }}>{data.title}</span>
      </div>

      {/* Caption */}
      <div
        className="text-left text-xs leading-relaxed w-5/6 mt-1"
        style={{
          color: '#64748b',
          borderLeft: '2px solid rgba(96,165,250,0.3)',
          paddingLeft: '10px',
        }}
      >
        {data.caption}
      </div>

      {/* Resume Button */}
      <div className="text-left mt-3">
        <a href={data.link} target="_blank" rel="noreferrer">
          <span
            className="inline-flex items-center gap-2 rounded text-sm py-2 px-5 font-medium transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #1e3a8a, #1e40af)',
              color: '#bfdbfe',
              border: '1px solid rgba(96,165,250,0.3)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = '0 0 20px rgba(96,165,250,0.3)';
              e.currentTarget.style.borderColor = 'rgba(96,165,250,0.6)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.borderColor = 'rgba(96,165,250,0.3)';
            }}
          >
            <FontAwesomeIcon icon={faArrowDown} className="text-xs" />
            {data.btnText}
          </span>
        </a>
      </div>

    </div>
  )
}

export default Header;
