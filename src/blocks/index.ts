import type { BlockValue } from "emdash/ui";
import { defineBlockComponents } from "emdash/ui";
import CallToAction from "./CtaBand.astro";
import Callout from "./Callout.astro";
import CardGrid from "./CardGrid.astro";
import Divider from "./Divider.astro";
import Faq from "./Faq.astro";
import FeatureStrip from "./FeatureStrip.astro";
import Form from "./Form.astro";
import Grades, { type Grade } from "./Grades.astro";
import HomeHero from "./HomeHero.astro";
import JumpLinks from "./JumpLinks.astro";
import Letter from "./Letter.astro";
import OpenRoles from "./OpenRoles.astro";
import PageHero from "./PageHero.astro";
import PhotoStrip from "./PhotoStrip.astro";
import Pricing from "./Pricing.astro";
import Prose from "./Prose.astro";
import Quotes from "./Quotes.astro";
import Schedule from "./Schedule.astro";
import Seats from "./Seats.astro";
import Section from "./Section.astro";
import Teachers from "./Teachers.astro";
import Video from "./Video.astro";
import WeekPlans from "./WeekPlans.astro";

/** One component per block type in the seed. `grades` is the render-time group of consecutive `grade` blocks. */
export const blocks = defineBlockComponents<BlockValue>({
	page_hero: PageHero,
	home_hero: HomeHero,
	section: Section,
	feature_strip: FeatureStrip,
	photo_strip: PhotoStrip,
	teachers: Teachers,
	card_grid: CardGrid,
	week_plans: WeekPlans,
	schedule: Schedule,
	letter: Letter,
	quotes: Quotes,
	cta_band: CallToAction,
	pricing: Pricing,
	callout: Callout,
	faq: Faq,
	seats: Seats,
	form: Form,
	prose: Prose,
	video: Video,
	grades: Grades,
	divider: Divider,
	jump_links: JumpLinks,
	open_roles: OpenRoles,
} as never);

/** Editors add one "Grade tab" block per grade; visitors see consecutive ones as a single tab set. */
export function groupGrades(layout: readonly BlockValue[]): BlockValue[] {
	const out: BlockValue[] = [];
	for (const block of layout) {
		const last = out.at(-1) as (BlockValue & { tabs?: Grade[] }) | undefined;
		if (block._type !== "grade") out.push(block);
		else if (last?._type === "grades") last.tabs!.push(block as unknown as Grade);
		else out.push({ _type: "grades", _version: 1, _key: block._key, tabs: [block as unknown as Grade] } as BlockValue);
	}
	return out;
}
