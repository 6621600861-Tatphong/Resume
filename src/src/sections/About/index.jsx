import { data } from '../../contents/about';

const About = () => {
  return (
    <div id='about' className='space-y-6 animate-fadeInUp' style={{ animationDelay: '0.1s' }}>

      {/* Section label */}
      <div className='flex items-center gap-3'>
        <span
          className='text-xs font-bold tracking-widest uppercase'
          style={{ color: '#60a5fa' }}
        >
          {data.title}
        </span>
        <div
          className='flex-1 h-px'
          style={{ background: 'linear-gradient(90deg, rgba(96,165,250,0.3), transparent)' }}
        />
      </div>

      {/* Description */}
      <p className='text-sm leading-relaxed' style={{ color: '#94a3b8' }}>
        {data.description}
      </p>

      {/* Skills */}
      <div className='space-y-3'>
        <div className='text-xs uppercase tracking-widest' style={{ color: '#475569' }}>
          Tech Stack
        </div>
        <div className='flex flex-wrap gap-2'>
          {data.skills.map((skill, index) => (
            <span key={index} className='skill-badge'>
              {skill}
            </span>
          ))}
        </div>
      </div>

    </div>
  );
};

export default About;
