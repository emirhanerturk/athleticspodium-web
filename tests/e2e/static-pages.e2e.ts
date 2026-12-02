import { expect, test } from './fixtures.js';

test('renders the about, database notes and missing information pages', async ({ page }) => {
	for (const [path, heading] of [
		['/about', /Every podium,\s*in one open place\./],
		['/how-to-read-the-database', 'How to read the database'],
		['/missing-information', 'Missing information']
	]) {
		const response = await page.goto(path);
		expect(response?.status()).toBe(200);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
	}

	await expect(
		page.getByRole('navigation', { name: 'Lists' }).getByRole('link', { name: /Relays/ })
	).toHaveAttribute('href', '/missing-information?tab=relays');
});

test('gives info@athleticspodium.com as the contact address', async ({ page }) => {
	for (const path of ['/about', '/missing-information']) {
		await page.goto(path);
		const links = page.getByRole('link', { name: 'info@athleticspodium.com' });

		await expect(links.first()).toHaveAttribute('href', 'mailto:info@athleticspodium.com');
		await expect(page.getByText('athleticspodium@gmail.com')).toHaveCount(0);
	}
});

test('gives both addresses for sponsorship enquiries', async ({ page }) => {
	const response = await page.goto('/sponsorship');

	expect(response?.status()).toBe(200);
	for (const email of ['info@athleticspodium.com', 'athleticspodium@gmail.com']) {
		await expect(page.getByRole('link', { name: email })).toHaveAttribute(
			'href',
			`mailto:${email}`
		);
	}
});

test('moves the simple notes address to the database notes page', async ({ request }) => {
	const response = await request.get('/simple-notes', { maxRedirects: 0 });

	expect(response.status()).toBe(301);
	expect(response.headers().location).toBe('/how-to-read-the-database');
});

test('marks the section in view in the page contents', async ({ page }) => {
	await page.goto('/how-to-read-the-database', { waitUntil: 'networkidle' });
	const contents = page.getByRole('navigation', { name: 'On this page' });

	await expect(contents.getByRole('link', { name: /Olympic champions/ })).toHaveAttribute(
		'aria-current',
		'location'
	);
	await contents.getByRole('link', { name: /Stripped medals/ }).click();
	await expect(contents.getByRole('link', { name: /Stripped medals/ })).toHaveAttribute(
		'aria-current',
		'location'
	);
	await expect(page.getByRole('heading', { name: 'Stripped medals' })).toBeInViewport();
});

test('shows live numbers and the credited team on the about page', async ({ page }) => {
	await page.goto('/about');

	await expect(
		page.locator('dl').filter({ hasText: 'people credited' }).getByRole('definition')
	).toHaveText(['395,929', '6', '253', '37', '10 May 2020']);
	await expect(page.getByText('28 people · 21 countries')).toBeVisible();
	await expect(page.getByRole('link', { name: /Relays/ })).toHaveAttribute(
		'href',
		'/missing-information?tab=relays'
	);
	await expect(page.getByRole('link', { name: /sferbay/ })).toHaveCount(0);
});

test('explains invalid contact fields and sends a message on a topic', async ({ page }) => {
	await page.goto('/about', { waitUntil: 'networkidle' });
	const form = page.locator('#contact');
	const send = form.getByRole('button', { name: 'Send', exact: true });

	await send.click();
	await expect(page.getByText('Enter your name (up to 100 characters).')).toBeVisible();

	await form.getByText('Photo', { exact: true }).click();
	await expect(form.getByRole('radio', { name: 'Photo' })).toBeChecked();
	const message = form.getByRole('textbox', { name: 'What the photo shows and who took it' });
	await expect(message).toHaveAttribute('placeholder', /upload link/);

	await form.getByRole('textbox', { name: 'Name' }).fill('Ana');
	await form.getByRole('textbox', { name: 'Email' }).fill('ana@example.org');
	await message.fill('A podium photo from 1987.');
	await send.click();

	await expect(page.getByRole('status')).toContainText('Your message has been sent.');
});

test('opens the contact form on the topic in the address', async ({ page }) => {
	await page.goto('/about?topic=other#contact');

	await expect(page.getByRole('radio', { name: 'Other' })).toBeChecked();
	await expect(page.getByRole('textbox', { name: 'Message' })).toBeVisible();
});

test('accepts the contact form without JavaScript', async ({ browser }) => {
	const context = await browser.newContext({ javaScriptEnabled: false });
	const page = await context.newPage();
	await page.goto('/missing-information');

	await page.getByRole('textbox', { name: 'Name' }).fill('Ana');
	await page.getByRole('textbox', { name: 'Email' }).fill('ana@example.org');
	await page.getByRole('textbox', { name: 'Message' }).fill('Relay members for 1957.');
	await page.getByRole('button', { name: 'Send', exact: true }).click();

	await expect(page.getByRole('status')).toContainText('Your message has been sent.');
	await context.close();
});
