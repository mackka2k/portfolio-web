const ProjectPlaceholder = () => (
	<div className="relative isolate grid aspect-[8/5] w-full place-items-center overflow-hidden bg-[#05070b]">
		<div
			aria-hidden
			className="project-preview-sky absolute -inset-[8%] bg-cover bg-center"
		/>
		<p className="relative z-10 rounded-md bg-black/20 px-4 py-2 text-center text-sm font-medium tracking-wide text-stone-300 sm:text-base">
			No preview available yet
		</p>
	</div>
);

export default ProjectPlaceholder;
