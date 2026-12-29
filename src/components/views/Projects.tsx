import { memo } from 'react';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '../ui/card';
import { Label } from '../ui/label';

const PROJECTS_DATA = [
	{
		title: 'GrayPorter',
		link: 'https://grayporter.com',
		role: 'Project Lead',
		description:
			'An e-commerce platform designed for purchasing affordable electronics globally',
		points: [
			'Architected the entire e-commerce platform and admin panel, and built the backend from scratch',
			'Built product variants, an image library and inventory tracking, with Shiprocket integrated for warehousing',
			'Integrated Stripe, PayPal, Affirm and Klarna payments, along with express checkout',
			'Coordinated with the frontend and design teams to deliver a smooth user experience',
		],
		technologies: [
			'NestJS',
			'Postgres',
			'Redis',
			'AWS',
			'Payment Integration',
		],
	},
	{
		title: 'BrandNiti',
		link: 'https://brandniti.drreddys.com',
		role: 'Fullstack developer',
		description:
			"An internal tool for Dr. Reddy's brand managers to identify high-value doctors and plan marketing campaigns",
		points: [
			'Built data ingestion jobs for over 10 million monthly sales records, along with prescription audit (RCPA), doctor and sales hierarchy data',
			'Built a matching engine that finds doctors for each campaign using ranked criteria such as RCPA, speciality, quadrant and brand, relaxing lower-priority ones when there is no exact match',
			'Developed campaign management and spend tracking across divisions',
			'Built dashboards to measure the impact of marketing efforts',
			'Strengthened application security with rate limiting, strict input validation and HTTP security headers such as CSP, and passed an independent penetration test (VAPT)',
		],
		technologies: ['NestJS', 'Postgres', 'Redis', 'React', 'Docker', 'AWS'],
	},
	{
		title: 'SonyLIV',
		link: 'https://www.sonyliv.com',
		role: 'Backend developer',
		description:
			'A popular Indian content streaming platform used by millions',
		points: [
			'Worked on the middleware layer, providing one set of APIs to multiple frontend platforms',
			'Integrated partner platforms for login, subscriptions, content and analytics',
			'Built layout APIs that served content trays configured for each platform, enriched with data from a CMS',
			'Led the upgrade from Node.js 10 to 18 and the adoption of OpenTelemetry for distributed tracing, from POC to production',
			'Worked with user data to enhance personalization and engagement',
		],
		technologies: ['Node.js', 'Redis (Cache + DB)', 'AWS', 'OpenTelemetry'],
	},
	{
		title: 'ACadru',
		link: 'https://acadru.com',
		role: 'Fullstack developer',
		description:
			'An Ed-Tech platform offering learning articles and subscription-based mentoring for students',
		points: [
			'Designed and implemented core features across four codebases',
			'Improved search using OpenSearch, with fuzzy matching and a custom-built synonym list to surface related topics',
			'Developed the user hierarchy of students, mentors, super mentors and admins, with course assignment and one-to-one session scheduling',
			'Optimized query performance for MySQL + Elasticsearch',
			'Debugged regression issues and provided scalable fixes',
		],
		technologies: [
			'NestJS',
			'MySQL',
			'Redis',
			'React',
			'AWS',
			'Elasticsearch',
			'OpenSearch',
		],
	},
	{
		title: 'BrokerBuk',
		link: 'https://play.google.com/store/apps/details?id=com.brokerbuk.app',
		role: 'Backend developer',
		description:
			'A real estate app for brokers and owners to manage and share properties',
		points: [
			'Led technical solutioning, mentoring, and code reviews',
			'Developed dynamic forms for each property type using Backend For Frontend (BFF) architecture',
			'Developed broker teams, property sharing and an access request flow',
			'Used Elasticsearch to search and filter properties',
		],
		technologies: [
			'NestJS',
			'Postgres',
			'Redis',
			'Google Maps',
			'AWS',
			'Elasticsearch',
			'Docker',
		],
	},
	{
		title: 'Habitat Automations',
		link: 'https://habitatautomations.com',
		role: 'Freelancer (CSS + React Optimizations)',
		description: 'A startup based around home automations and security',
		points: [
			'Refactored and optimized the existing React codebase',
			'Ensured responsiveness across all pages',
			'Reduced page load times with performance improvements',
		],
		technologies: ['React', 'Bootstrap'],
	},
];

const Projects = memo(() => {
	return (
		<div className='flex flex-col mb-4 mx-auto w-full max-w-2xl lg:max-w-4xl'>
			<Label className='text-center text-xl mb-4'>
				Cool stuff I have worked on
			</Label>

			<div className='grid grid-cols-1 gap-4'>
				{PROJECTS_DATA.map((proj) => (
					<Card className='w-full flex flex-col' key={proj.title}>
						<CardHeader className='pb-2'>
							<CardTitle
								className={`flex text-green-500 ${
									proj.link && 'hover:text-lime-300'
								}`}
							>
								<a
									href={proj?.link}
									target='_blank'
									rel='noreferrer'
									aria-label={proj.title}
								>
									{proj.title}
								</a>
							</CardTitle>
							<CardDescription>
								{proj.description}
							</CardDescription>
						</CardHeader>
						<CardContent>
							{proj.points?.length > 0 && (
								<ol className='ml-6 list-decimal mb-2'>
									{proj.points?.map((point, pointIndex) => (
										<li
											key={`${proj.title}-point-${pointIndex}`}
										>
											{point}
										</li>
									))}
								</ol>
							)}

							{proj.role && (
								<div className='mb-2'>
									<b>Role:</b> {proj.role}
								</div>
							)}

							{proj.technologies?.length > 0 && (
								<div>
									<b>Technologies Used:</b>{' '}
									{proj.technologies?.join(', ')}
								</div>
							)}
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
});

Projects.displayName = 'Projects';

export default Projects;
