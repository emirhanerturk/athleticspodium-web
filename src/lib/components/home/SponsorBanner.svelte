<script lang="ts">
	import ArrowRightIcon from '#lib/components/ui/icons/ArrowRightIcon.svelte';
	import { PAGES } from '#lib/routing/urls.js';
</script>

<div class="page-container pb-12">
	<a
		href={PAGES.sponsorship}
		class="flex items-center justify-between gap-5 rounded-[22px] bg-brand px-6 py-5 text-ink hover:bg-brand-hover sm:px-9 sm:py-7"
	>
		<strong class="font-display text-[32px] leading-[0.94] font-bold uppercase sm:text-[56px]">
			We’re looking for a sponsor
		</strong>
		<span
			aria-hidden="true"
			class="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-brand sm:size-14"
		>
			<ArrowRightIcon class="nudge-on-link-hover size-5 sm:size-6" />
		</span>
	</a>
</div>
