import fileResume from '../../assets/resume.pdf';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowDown } from '@fortawesome/free-solid-svg-icons'
import { data } from '../../contents/header'
import Picture from "../../components/Picture";

const Header = () => {
  return (
    <div className="flex flex-col gap-2">

      <Picture image={data.image} title={data.name} />

      <div className="text-left text-3xl text-primaryTitle">
        {data.name}
      </div>

      <div className="text-left text-primaryAccent">
        {data.title}
      </div>

      <div className="text-left text-sm w-5/6">
        {data.caption}
      </div>

      <div className="text-left mt-4">
        <a href={data.link} target="_blank">
          <span className="rounded-md bg-primaryTitle text-gray-200 py-2 px-4">
            {data.btnText}
          </span>
        </a>
      </div>

    </div>
  )
}

export default Header;