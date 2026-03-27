const Description = ({ description }) => {
  return (
    <p
      className='text-xs leading-relaxed'
      style={{ color: '#64748b' }}
    >
      {description}
    </p>
  );
};

export default Description;
