import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedin, faMedium } from '@fortawesome/free-brands-svg-icons'
import { faFacebook } from '@fortawesome/free-brands-svg-icons/faFacebook';

const Contact = () => {
    return (
        <div className='flex items-end gap-4 text-2xl'>
              <FontAwesomeIcon className='hover:scale-125 hover:text-primaryTitle transition-all' icon={faGithub} />
              <FontAwesomeIcon className='hover:scale-125 hover:text-primaryTitle transition-all' icon={faFacebook} />
        </div>
    )
}

export default Contact;