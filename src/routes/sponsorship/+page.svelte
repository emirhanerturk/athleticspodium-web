<script lang="ts">
	import SeoHead from '#lib/components/seo/SeoHead.svelte';
	import ArrowRightIcon from '#lib/components/ui/icons/ArrowRightIcon.svelte';
	import { CONTACT_EMAIL, PAGES } from '#lib/routing/urls.js';

	const EMAILS = [CONTACT_EMAIL, 'athleticspodium@gmail.com'];

	const PROPOSAL = [
		'We primarily seek partnerships with companies in professional and recreational sports equipment, services, and health products.',
		'We are willing to expand and diversify our road running section in line with our sponsor’s interests and needs.',
		'We publish promotional news about our sponsors; however, we do not produce separate advertorial content.',
		'We do not accept sponsorship from betting companies.',
		'We refuse to collaborate with large corporations associated with toxic insects such as Musk and similar figures.'
	];

	const PARAGRAPH = 'text-[17.5px] leading-[1.7] text-ink-2';
</script>

<SeoHead
	title="We’re looking for a sponsor"
	description="Athletics Podium is looking for a sponsor: five advertising placements and a “Powered by” label next to our logo, while the site stays free for everyone."
	path={PAGES.sponsorship}
/>

<section class="page-container pt-11 pb-8 sm:pt-14 sm:pb-12">
	<div class="flex max-w-[880px] flex-col gap-[18px]">
		<span class="font-data text-[12.5px] tracking-[0.16em] text-ink-3 uppercase">Sponsorship</span>
		<h1 class="font-display text-[56px] leading-[0.88] font-bold sm:text-[96px]">
			We’re looking for a
			<span class="inline-block rounded-lg bg-brand px-2.5 pb-[0.06em] leading-[0.84]">sponsor</span
			>
		</h1>
		<p class="max-w-[720px] text-[17px] leading-[1.6] text-ink-2 sm:text-[19px]">
			Since May 10, 2020, AthleticsPodium.com has been serving the public as an open-access
			athletics knowledge base. As we enter a new chapter, we are looking for a sponsor to support
			our continued development.
		</p>
	</div>
</section>

<section class="page-container pb-[72px]">
	<div class="grid grid-cols-1 items-start gap-10 md:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
		<div class="flex max-w-[760px] flex-col gap-12">
			<div class="flex flex-col gap-5">
				<p class={PARAGRAPH}>
					Since our launch, rising technical costs and the significant amount of human effort
					involved in producing content for our website have made financial support necessary.
				</p>
				<p class={PARAGRAPH}>
					AthleticsPodium.com will remain freely accessible to everyone. In return for sponsorship,
					we offer our partner <strong class="font-semibold text-ink"
						>five different advertising placement options</strong
					>
					on our website, along with an integrated
					<strong class="font-semibold text-ink">“Powered by” label</strong> alongside our logo.
				</p>
			</div>

			<div class="flex flex-col gap-5">
				<h2 class="font-display text-[30px] leading-[0.94] font-bold sm:text-[44px]">
					What you need to know about our sponsorship proposal
				</h2>
				<ol class="border-b border-line">
					{#each PROPOSAL as point, index (point)}
						<li class="grid grid-cols-[48px_minmax(0,1fr)] gap-3 border-t border-line py-4">
							<span class="font-display text-[28px] leading-none font-bold text-brand-ink">
								{String(index + 1).padStart(2, '0')}
							</span>
							<span class="text-[16.5px] leading-[1.6] text-ink-2">{point}</span>
						</li>
					{/each}
				</ol>
			</div>
		</div>

		<aside
			aria-labelledby="sponsorship-contact"
			class="flex flex-col gap-5 rounded-[20px] bg-ink p-6 text-night-ink sm:p-7 md:sticky md:top-6"
		>
			<p id="sponsorship-contact" class="font-display text-[26px] leading-[1.02] font-bold">
				For further information about our sponsorship offers, please get in touch with us:
			</p>
			<ul>
				{#each EMAILS as email (email)}
					<li>
						<a
							href="mailto:{email}"
							class="flex items-center justify-between gap-3 border-t border-night-line-2 py-3.5 font-semibold hover:text-brand"
						>
							<span class="min-w-0 [overflow-wrap:anywhere]">{email}</span>
							<ArrowRightIcon class="nudge-on-link-hover size-[18px] shrink-0 text-brand" />
						</a>
					</li>
				{/each}
			</ul>
		</aside>
	</div>
</section>
