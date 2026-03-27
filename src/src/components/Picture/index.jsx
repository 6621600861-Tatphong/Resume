const Picture = ({ image, title }) => {
  return (
    <div
      className='overflow-hidden rounded-md'
      style={{
        border: '1px solid rgba(96,165,250,0.15)',
        width: '5rem',
        height: '5rem',
      }}
    >
      <img
        src={image}
        alt={title}
        className='w-full h-full object-cover transition-transform duration-300 hover:scale-105'
      />
    </div>
  );
};

export default Picture;
