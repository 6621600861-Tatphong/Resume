const Picture = ({ image, title }) => {
  return (
    <img
      src={image}
      alt={title}
      className="w-32 h-30 object-cover rounded-md"
    />
  )
}

export default Picture;