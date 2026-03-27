const Tech = ({ isHighLight, data }) => {
  return (
    <div className="flex flex-wrap gap-2 text-xs">
      {data.map((e, i) => (
        <span
          key={`${e}-tech-${i}`}
          className='px-2 py-1 rounded font-medium transition-all duration-300'
          style={{
            background: isHighLight
              ? 'rgba(30, 64, 175, 0.4)'
              : 'rgba(30, 58, 95, 0.6)',
            border: `1px solid ${isHighLight ? 'rgba(96,165,250,0.5)' : 'rgba(96,165,250,0.15)'}`,
            color: isHighLight ? '#60a5fa' : '#93c5fd',
          }}
        >
          {e}
        </span>
      ))}
    </div>
  );
};

export default Tech;
