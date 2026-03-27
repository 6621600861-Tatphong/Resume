import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Material = ({ icon, link }) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className='flex items-center justify-center w-7 h-7 rounded transition-all duration-300'
      style={{
        background: 'rgba(30,58,95,0.5)',
        border: '1px solid rgba(96,165,250,0.2)',
        color: '#64748b',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.color = '#60a5fa';
        e.currentTarget.style.borderColor = 'rgba(96,165,250,0.5)';
        e.currentTarget.style.transform = 'translateY(-2px)';
        e.currentTarget.style.boxShadow = '0 0 10px rgba(96,165,250,0.2)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.color = '#64748b';
        e.currentTarget.style.borderColor = 'rgba(96,165,250,0.2)';
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      <FontAwesomeIcon icon={icon} className='text-sm' />
    </a>
  );
};

export default Material;
