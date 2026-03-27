import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

const TitleLink = ({ isHighLight, title, link }) => {
  if (!link) {
    return (
      <div
        className='font-medium text-sm transition-all duration-300'
        style={{ color: isHighLight ? '#60a5fa' : '#93c5fd' }}
      >
        {title}
      </div>
    );
  }

  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className='group inline-flex items-center gap-2 font-medium text-sm transition-all duration-300'
      style={{ color: isHighLight ? '#60a5fa' : '#93c5fd' }}
    >
      {title}
      <FontAwesomeIcon
        icon={faArrowUpRightFromSquare}
        className='text-xs opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
      />
    </a>
  );
};

export default TitleLink;
