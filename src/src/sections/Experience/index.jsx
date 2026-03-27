import { useState } from 'react';
import FormattedDate from '../../components/FormattedDate';
import Picture from '../../components/Picture';
import TitleLink from '../../components/TitleLink';
import Material from '../../components/Material';
import Description from '../../components/Description';
import Tech from '../../components/Tech';
import { data } from '../../contents/experience';

const SECTION_ID = 'experience';

const Experience = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div id={SECTION_ID} className='space-y-2 animate-fadeInUp' style={{ animationDelay: '0.2s' }}>

      {/* Section label */}
      <div className='flex items-center gap-3 mb-6'>
        <span
          className='text-xs font-bold tracking-widest uppercase'
          style={{ color: '#60a5fa' }}
        >
          Experience
        </span>
        <div
          className='flex-1 h-px'
          style={{ background: 'linear-gradient(90deg, rgba(96,165,250,0.3), transparent)' }}
        />
      </div>

      {data.map(({
        date = '',
        title = '',
        link = '',
        materials = [],
        descriptions = [],
        skills = [],
        image = '',
      }, index) => (
        <div
          key={`${SECTION_ID}-${index}-${title.replaceAll(' ', '')}`}
          className='exp-card'
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Left column: date + image */}
          <div className='flex flex-col gap-3 pr-3'>
            <FormattedDate isHighLight={hoveredIndex === index}>
              {date}
            </FormattedDate>
            {image && (
              <Picture image={image} title={title} />
            )}
          </div>

          {/* Right column: content */}
          <div className='grid gap-y-3'>
            <TitleLink
              isHighLight={hoveredIndex === index}
              title={title}
              link={link}
            />

            {/* Material links (GitHub etc.) */}
            {materials.length > 0 && (
              <div className='flex gap-4 text-lg'>
                {materials.map((e, i) => (
                  <Material key={`${SECTION_ID}-material-${i}`} icon={e.type} link={e.link} />
                ))}
              </div>
            )}

            {/* Descriptions */}
            {descriptions.map((e, i) => (
              <Description key={`${SECTION_ID}-desc-${i}`} description={e} />
            ))}

            {/* Skills */}
            {skills.map((e, i) => (
              <Tech
                key={`${SECTION_ID}-skill-${i}`}
                isHighLight={hoveredIndex === index}
                data={e}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Experience;
