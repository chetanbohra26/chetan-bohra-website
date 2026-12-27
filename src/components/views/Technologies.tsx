import { memo } from 'react';
import { Label } from '../ui/label';
import { IconCloud } from '../ui/icon-cloud';
import { Badge } from '../ui/badge';
import { Icons } from '../icons';

const TECHNOLOGIES_DATA = [
	{ label: 'AWS', icon: Icons.aws },
	{ label: 'Azure', icon: Icons.azure },
	{ label: 'NestJS', icon: Icons.nestjs },
	{ label: 'NodeJS', icon: Icons.nodejs },
	{ label: 'Typescript', icon: Icons.ts },
	{ label: 'PostgreSQL', icon: Icons.postgres },
	{ label: 'MySQL', icon: Icons.mysql },
	{ label: 'MongoDB', icon: Icons.mongo },
	{ label: 'ExpressJS', icon: Icons.express },
	{ label: 'React', icon: Icons.react },
	{ label: 'Redis', icon: Icons.redis },
	{ label: 'Kafka', icon: Icons.kafka },
	{ label: 'Elasticsearch', icon: Icons.elasticsearch },
	{ label: 'Kubernetes', icon: Icons.kubernetes },
	{ label: 'NGINX', icon: Icons.nginx },
	{ label: 'Docker', icon: Icons.docker },
	{ label: 'Git', icon: Icons.github },
	{ label: 'Socket.IO', icon: Icons.socketio },
	{ label: 'HTML', icon: Icons.html },
	{ label: 'CSS', icon: Icons.css },
	{ label: 'JavaScript', icon: Icons.js },
	{ label: 'Bootstrap', icon: Icons.bootstrap },
	{ label: 'TailwindCSS', icon: Icons.tailwind },
	{ label: 'Stripe', icon: Icons.stripe },
	{ label: 'PayPal', icon: Icons.paypal },
	{ label: 'Android', icon: Icons.android },
	{ label: 'Go', icon: Icons.go },
];

// Computed once at module level — these are static and never change
const ICON_ELEMENTS = TECHNOLOGIES_DATA.map(({ label, icon: Icon }) => (
	<Icon key={label} aria-hidden='true' />
));

const Technologies = memo(() => {
	return (
		<div className='flex flex-col mb-8 w-full max-w-2xl lg:max-w-4xl mx-auto'>
			<Label className='text-center text-xl pb-4'>
				These are few of my magic ingredients
			</Label>

			<div className='w-full pb-4'>
				<div className='flex flex-wrap justify-center gap-2'>
					{TECHNOLOGIES_DATA.map(({ label }) => (
						<Badge key={label} variant='secondary'>
							{label}
						</Badge>
					))}
				</div>
			</div>

			<div className='flex w-full justify-center'>
				<div className='w-full aspect-square max-w-[280px] sm:max-w-[360px] md:max-w-[480px] lg:max-w-[600px]'>
					<IconCloud icons={ICON_ELEMENTS} />
				</div>
			</div>
		</div>
	);
});

Technologies.displayName = 'Technologies';

export default Technologies;
