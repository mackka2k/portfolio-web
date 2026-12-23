import { techCardsItems } from "../_lib/constants";
import TechCard from "./TechCard";

const Skills = () => (
	<section
		id="about"
		aria-labelledby="skills-heading"
		className="relative z-10 scroll-mt-24 border-t border-neutral-200 py-16 dark:border-dark-300 sm:py-24"
	>
		<div className="mb-8">
			<h2
				id="skills-heading"
				className="text-4xl font-bold tracking-tight sm:text-5xl"
			>
				Current technologies
				<span className="text-green-600 dark:text-green-400">.</span>
			</h2>
		</div>
		<ul className="grid auto-rows-fr grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
			{techCardsItems.map((cardItem) => (
				<li key={cardItem.name}>
					<TechCard cardInfo={cardItem} />
				</li>
			))}
		</ul>
	</section>
);

export default Skills;
