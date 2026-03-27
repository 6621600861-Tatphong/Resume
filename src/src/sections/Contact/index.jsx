import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faFacebook, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'

const contacts = [
  { icon: faGithub, link: 'https://github.com/6621600861-Tatphong', label: 'GitHub' },
  { icon: faFacebook, link: '#', label: 'Facebook' },
  { icon: faLinkedin, link: '#', label: 'LinkedIn' },
  { icon: faEnvelope, link: 'mailto:', label: 'Email' },
];

const Contact = () => {
  return (
    <div className='flex items-center gap-3 pb-2'>
      {contacts.map(({ icon, link, label }) => (
        <a
          key={label}
          href={link}
          target='_blank'
          rel='noreferrer'
          title={label}
          className='flex items-center justify-center w-8 h-8 rounded transition-all duration-300'
          style={{
            background: 'rgba(30,58,95,0.5)',
            border: '1px solid rgba(96,165,250,0.2)',
            color: '#64748b',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.color = '#60a5fa';
            e.currentTarget.style.borderColor = 'rgba(96,165,250,0.6)';
            e.currentTarget.style.boxShadow = '0 0 12px rgba(96,165,250,0.25)';
            e.currentTarget.style.transform = 'translateY(-2px)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = '#64748b';
            e.currentTarget.style.borderColor = 'rgba(96,165,250,0.2)';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <FontAwesomeIcon icon={icon} className='text-sm' />
        </a>
      ))}
    </div>
  )
}

export default Contact;
