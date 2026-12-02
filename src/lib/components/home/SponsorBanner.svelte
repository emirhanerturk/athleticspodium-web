<script lang="ts">
	import ArrowRightIcon from '#lib/components/ui/icons/ArrowRightIcon.svelte';
	import { PAGES } from '#lib/routing/urls.js';

	const WIDTH = 1280;
	const HEIGHT = 112;
	const SLANT_DEGREES = 14;
	const SLANT = Math.tan((SLANT_DEGREES * Math.PI) / 180);
	const LANE_WIDTH = 82;
	const NUMBER_BASELINE = 82;
	// The art is anchored to the right edge, so lane 1 lies under the arrow at every width
	// and carries no number.
	const LANE_ONE_CENTRE = 1226;
	const TRACK = '#b8462e';
	const GRASS = '#3b6e3a';

	const lanes = [1, 2, 3, 4, 5, 6, 7, 8].map((number) => ({
		number,
		centre: LANE_ONE_CENTRE - (number - 1) * LANE_WIDTH
	}));
	const laneLines = lanes.map((lane) => lane.centre - LANE_WIDTH / 2);
	const kerb = LANE_ONE_CENTRE + LANE_WIDTH / 2;
	const outerEdge = laneLines.at(-1)!;

	function xAt(middleX: number, y: number) {
		return middleX + (HEIGHT / 2 - y) * SLANT;
	}

	function paintedAt(centre: number) {
		return `translate(${xAt(centre, NUMBER_BASELINE)} ${NUMBER_BASELINE}) skewX(-${SLANT_DEGREES})`;
	}
</script>

<div class="page-container pb-12">
	<a
		href={PAGES.sponsorship}
		class="group relative flex items-center justify-between gap-5 overflow-hidden rounded-[22px] px-6 py-5 text-ink sm:px-9 sm:py-7"
	>
		<svg
			viewBox="0 0 {WIDTH} {HEIGHT}"
			preserveAspectRatio="xMaxYMid slice"
			aria-hidden="true"
			class="absolute inset-0 size-full zoom-on-link-hover"
		>
			<defs>
				<filter id="sponsor-track-grain" x="0" y="0" width="100%" height="100%">
					<feTurbulence
						type="fractalNoise"
						baseFrequency="0.85"
						numOctaves="2"
						stitchTiles="stitch"
					/>
					<feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1.2 -0.45" />
				</filter>
				<linearGradient id="sponsor-track-light" x1="0" y1="0" x2="1" y2="1">
					<stop offset="0" stop-color="#fff" stop-opacity="0.14" />
					<stop offset="0.55" stop-color="#fff" stop-opacity="0" />
					<stop offset="1" stop-color="#000" stop-opacity="0.18" />
				</linearGradient>
			</defs>
			<rect width={WIDTH} height={HEIGHT} fill={TRACK} />
			<polygon
				points="{xAt(kerb, 0)},0 {WIDTH},0 {WIDTH},{HEIGHT} {xAt(kerb, HEIGHT)},{HEIGHT}"
				fill={GRASS}
			/>
			<g stroke="#fff">
				<line x1={xAt(kerb, 0)} y1="0" x2={xAt(kerb, HEIGHT)} y2={HEIGHT} stroke-width="5" />
				{#each laneLines as x (x)}
					<line x1={xAt(x, 0)} y1="0" x2={xAt(x, HEIGHT)} y2={HEIGHT} stroke-width="2.6" />
				{/each}
				<line x1={xAt(outerEdge, 16)} y1="16" x2={xAt(kerb, 16)} y2="16" stroke-width="4" />
			</g>
			{#each lanes.slice(1) as lane (lane.number)}
				<text
					transform={paintedAt(lane.centre)}
					text-anchor="middle"
					font-size="54"
					fill="#fff"
					class="font-display font-bold max-md:hidden">{lane.number}</text
				>
			{/each}
			<rect width={WIDTH} height={HEIGHT} filter="url(#sponsor-track-grain)" opacity="0.35" />
			<rect width={WIDTH} height={HEIGHT} fill="url(#sponsor-track-light)" />
		</svg>
		<strong
			class="relative font-display text-[32px] leading-[0.94] font-bold uppercase sm:text-[56px]"
		>
			<span
				aria-hidden="true"
				class="absolute -inset-x-3 -inset-y-2 -skew-x-14 bg-brand shadow-[0_6px_18px_rgb(0_0_0/0.3)] group-hover:bg-brand-hover sm:-inset-x-4 sm:-inset-y-2.5"
			></span>
			<span class="relative">We’re looking for a sponsor</span>
		</strong>
		<span
			aria-hidden="true"
			class="relative grid size-11 shrink-0 place-items-center rounded-full bg-brand text-ink shadow-[0_4px_14px_rgb(0_0_0/0.3)] sm:size-14"
		>
			<ArrowRightIcon class="nudge-on-link-hover size-5 sm:size-6" />
		</span>
	</a>
</div>
