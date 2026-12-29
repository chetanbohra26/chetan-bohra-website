import { memo } from 'react';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '../ui/card';
import { Label } from '../ui/label';

const EXPERIENCE_DATA = [
	{
		company: 'Squareboat',
		link: 'https://squareboat.com',
		position: 'Senior Software Engineer (SDE 2)',
		location: 'Gurugram',
		points: [
			'Led the development of GrayPorter, an e-commerce platform for electronics',
			'Built a doctor-matching engine and data ingestion for a pharmaceutical client, handling over 10 million sales records a month',
			'Conducted interviews and code reviews, and guided co-workers in building solutions',
		],
	},
	{
		company: 'Tata Consultancy Services Limited',
		link: 'https://www.tcs.com',
		position: 'Systems Engineer',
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

			<div className='grid grid-cols-1 gap-4'>
				{EXPERIENCE_DATA.map((job) => (
					<Card className='w-full flex flex-col' key={job.company}>
						<CardHeader className='pb-2'>
							<CardTitle>{job.position}</CardTitle>
							<a
								className='w-fit font-semibold text-green-500 hover:text-lime-300'
								href={job.link}
								target='_blank'
								rel='noreferrer'
							>
								{job.company}
							</a>
							<CardDescription>{job.location}</CardDescription>
						</CardHeader>
						<CardContent>
							<ol className='ml-6 list-decimal'>
								{job.points.map((point) => (
									<li key={point}>{point}</li>
								))}
							</ol>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
});

Experience.displayName = 'Experience';

export default Experience;
