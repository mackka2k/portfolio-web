import Image from "next/image";
import type { TechCardItem } from "../_lib/constants";

interface TechCardProps {
	cardInfo: TechCardItem;
}

const TechCard = ({ cardInfo }: TechCardProps) => {
	const { name, description, imageUrl, bgColor } = cardInfo;

	return (
		<div className="flex h-full min-w-0 items-center gap-2.5 rounded-lg border border-neutral-200 bg-white p-2.5 transition-colors hover:border-green-500/60 dark:border-dark-300 dark:bg-dark-200 dark:hover:border-green-400/50 sm:gap-3 sm:p-3">
			<div className={`p-2 ${bgColor} rounded-md w-fit shrink-0`}>
				<Image
					src={imageUrl}
					width={32}
					height={32}
					alt={`${name} logo`}
					className={`size-6 sm:size-7 ${["Next.js", "Express", "Flask", "Rust", "Expo"].includes(name) ? "dark:invert" : ""}`}
					loading="lazy"
				/>
			</div>
			<div className="min-w-0">
				<h3 className="break-words text-sm font-semibold sm:text-base">
					{name}
				</h3>
				<p className="text-xs leading-snug text-dark-200/70 dark:text-stone-400">
					{description}
				</p>
			</div>
		</div>
	);
};

export default TechCard;
