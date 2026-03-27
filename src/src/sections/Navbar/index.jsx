import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faUser, faBriefcase, faFolder, faNewspaper } from '@fortawesome/free-solid-svg-icons'

const navItems = [
  { id: 'about', label: 'About', icon: faUser },
  { id: 'experience', label: 'Experience', icon: faBriefcase },
  { id: 'project', label: 'Project', icon: faFolder },
  { id: 'article', label: 'Article', icon: faNewspaper },
];

const Navbar = () => {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className='flex flex-col gap-1 mt-2'>
      {navItems.map(({ id, label, icon }) => (
        <div
          key={id}
          onClick={() => scrollTo(id)}
          className='nav-item'
        >
          <FontAwesomeIcon icon={icon} className='text-xs w-4' style={{ color: '#60a5fa' }} />
          <span className='tracking-widest text-xs uppercase'>{label}</span>
        </div>
      ))}
    </nav>
  )
}

export default Navbar;
