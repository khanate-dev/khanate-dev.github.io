import type { ImageMetadata } from 'astro';
import escape from '../assets/tethered/escape.webp';
import gate from '../assets/tethered/gate.webp';
import haul from '../assets/tethered/haul.webp';
import step from '../assets/tethered/step.webp';
import swing from '../assets/tethered/swing.webp';
import water from '../assets/tethered/water.webp';

export const playStoreUrl = 'https://play.google.com/store/apps/details?id=pk.khanate.tethered';
export const contactEmail = 'tethered@khanate.pk';

export interface Screenshot {
	src: ImageMetadata;
	alt: string;
}

export const screenshots: Screenshot[] = [
	{ src: haul, alt: 'Pip hauling Plum across a meadow' },
	{ src: step, alt: 'Plum pinned in place as a step' },
	{ src: swing, alt: 'Pip swinging Plum across a gap' },
	{ src: escape, alt: 'Pip running from a wall of rumbling earth' },
	{ src: gate, alt: 'Plum on a pressure plate holding a gate open' },
	{ src: water, alt: 'Swimming through the Coral Reef' },
];

export const worlds = [
	'Meadow',
	'Crystal Caves',
	'Sunset Ruins',
	'Candy Clouds',
	'Gearworks',
	'Frost Peaks',
	'Mushroom Grove',
	'Ember Forge',
	'Jungle Canopy',
	'Dune Sea',
	'Haunted Hollow',
	'Clocktower',
	'Coral Reef',
	'Sky Harbor',
	'Toy Factory',
	'Autumn Orchard',
	'Storm Peaks',
	'Moonlit Marsh',
	'Starlight Summit',
	'Tide Pools',
];

export type Feature = { title: string } & ({ points: string[] } | { text: string });

export const features: Feature[] = [
	{
		title: 'Made for phones',
		points: [
			'Simple touch controls: move, jump, anchor',
			'Left-handed layout and adjustable buttons',
			'Stuck? Skip a level and come back later',
		],
	},
	{
		title: 'More to do',
		points: [
			'Up to 3 stars per level for par and gold times',
			'New looks for Pip and Plum in the Wardrobe',
			'An original chiptune soundtrack for every world',
		],
	},
	{
		title: 'Free to play',
		text: 'Every level can be played and finished without paying or watching an ad. Premium is a one-time purchase that removes ads and adds extra looks. No subscription.',
	},
];
