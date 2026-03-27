import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'

const Navbar = () => {
  const [active, setActive] = useState('about')

  const scrollTo = (id) => {
    setActive(id)

    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth'
    })
  }

  return (
    <div className='flex flex-col gap-4'>

      {/* About */}
      <div
        onClick={() => scrollTo('about')}
        className='cursor-pointer flex items-center'
      >
        {active === 'about' && (
          <FontAwesomeIcon className='mr-2' icon={faArrowRight} />
        )}
        About
      </div>

      {/* Project */}
      <div
        onClick={() => scrollTo('project')}
        className='cursor-pointer flex items-center'
      >
        {active === 'project' && (
          <FontAwesomeIcon className='mr-2' icon={faArrowRight} />
        )}
        Project
      </div>

    </div>
  )
}

export default Navbar