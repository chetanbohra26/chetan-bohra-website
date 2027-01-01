import { memo } from 'react';
import squareboatLogo from '@/assets/squareboat.svg';
import tcsLogo from '@/assets/tcs.svg';
import { Label } from '../ui/label';

const EXPERIENCE_DATA = [
	{
		company: 'Squareboat',
		logo: squareboatLogo,
		link: 'https://squareboat.com',
		position: 'Senior Software Engineer (SDE 2)',
		period: 'Jun 2023 - May 2025',
		location: 'Gurugram',
		points: [
			'Led the development of GrayPorter, an e-commerce platform for electronics',
			'Built a doctor-matching engine and data ingestion for a pharmaceutical client, handling over 10 million sales records a month',
			'Conducted interviews and code reviews, and guided co-workers in building solutions',
		],
	},
	{
		company: 'Tata Consultancy Services Limited',
		logo: tcsLogo,
		link: 'https://www.tcs.com',
		position: 'Systems Engineer',
		period: 'Nov 2020 - Jun 2023',
		location: 'Gurugram',
		points: [
			'Worked on the API layer of SonyLIV, an OTT platform with millions of users, using Node.js',
			"Led the platform's upgrade to Node.js 18 and its adoption of OpenTelemetry",
			'Worked with various AWS services, Redis, Elasticsearch and BigQuery',
		],
	},
];

const Experience = memo(() => {
	return (
		<div className='flex flex-col mb-4 mx-auto w-full max-w-2xl lg:max-w-4xl'>
			<Label className='text-center text-xl mb-4'>
				Professional Experience
			</Label>

			<ol>
				{EXPERIENCE_DATA.map((job) => (
					<li
						className='group relative pl-17 sm:pl-19 pb-10 last:pb-0'
						key={job.company}
					>
						{/* Joins this logo to the next one, so the last job has no line */}
						<span
							aria-hidden='true'
							className='absolute left-[27px] top-14 bottom-0 w-0.5 bg-slate-700 group-last:hidden'
						/>
						<span className='absolute left-0 top-0 flex h-14 w-14 items-center justify-center rounded-full border-2 border-green-500 bg-white'>
							<img
								src={job.logo}
								alt=''
								className='h-10 w-10 object-contain'
							/>
						</span>
						<h3 className='text-lg sm:text-xl font-semibold leading-6 tracking-tight text-green-500'>
							{job.position}
						</h3>
						<a
							className='mt-1 inline-block font-semibold text-white hover:text-lime-300'
							href={job.link}
							target='_blank'
							rel='noreferrer'
						>
							{job.company}
						</a>
						<p className='text-sm text-slate-400'>
							{job.period} | {job.location}
						</p>
						<ul className='mt-3 ml-4 list-disc space-y-1 marker:text-slate-500'>
							{job.points.map((point) => (
								<li key={point}>{point}</li>
							))}
						</ul>
					</li>
				))}
			</ol>
		</div>
	);
});

Experience.displayName = 'Experience';

export default Experience;
