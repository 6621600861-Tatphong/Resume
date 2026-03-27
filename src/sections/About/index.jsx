import { data } from '../../contents/about';

const About = () => {
    return (
        <div className='space-y-4'>
            <div className='text-primaryAccent font-medium'>
                {data.title}
            </div>

            <div>{data.description}</div>

            {/* 🔥 Skills Section */}
            <div className='pt-4'>
                <div className='text-primaryAccent font-medium mb-2'>
                    Skills
                </div>

                <div className='flex flex-wrap gap-2'>
                    {data.skills.map((skill, index) => (
                        <span
                            key={index}
                            className='bg-[#9fb7b3] text-[#1f3d3a] px-3 py-1 rounded-md text-sm'
                        >
                            {skill}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;