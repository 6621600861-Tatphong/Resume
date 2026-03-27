const FormattedDate = ({ isHighLight, children }) => {
  return (
    <div>
      <span
        className='text-xs font-mono transition-all duration-300'
        style={{ color: isHighLight ? '#60a5fa' : '#475569' }}
      >
        {children}
      </span>
    </div>
  );
};

export default FormattedDate;
