// Two-state theme toggle: system default, or the opposite of it.
const meta = document.querySelector('meta[name="color-scheme"]');
const systemDark = matchMedia('(prefers-color-scheme: dark)');
const system = () => (systemDark.matches ? 'dark' : 'light');
const rendered = () => (meta.content === 'light dark' ? system() : meta.content);

const read = () => {
	try {
		return localStorage.getItem('color-scheme');
	} catch {
		return null;
	}
};

const apply = (value) => {
	meta.content = value ?? 'light dark';
	try {
		if (value) localStorage.setItem('color-scheme', value);
		else localStorage.removeItem('color-scheme');
	} catch {}
};

for (const button of document.querySelectorAll('.theme-toggle')) {
	button.addEventListener('click', () => {
		const target = rendered() === 'dark' ? 'light' : 'dark';
		const swap = () => apply(target === system() ? null : target);
		if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
			document.startViewTransition(swap);
		} else {
			swap();
		}
	});
}

addEventListener('storage', (event) => {
	if (event.key === 'color-scheme') meta.content = read() ?? 'light dark';
});
