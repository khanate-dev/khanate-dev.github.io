// Drag the pieces of the K anywhere; they spring home when released.
// Purely decorative (the SVG is aria-hidden), so it's pointer-only by design.
const svg = document.querySelector('.k');
const mark = document.querySelector('.mark');

for (const piece of svg?.querySelectorAll('.piece') ?? []) {
	let start = null;

	piece.addEventListener('pointerdown', (event) => {
		if (event.button !== 0) return;
		piece.getAnimations().forEach((animation) => animation.finish());
		start = { x: event.clientX, y: event.clientY };
		piece.setPointerCapture(event.pointerId);
		piece.classList.add('dragging');
		mark.classList.add('played');
	});

	piece.addEventListener('pointermove', (event) => {
		if (!start || !piece.hasPointerCapture(event.pointerId)) return;
		// screen px -> SVG user units
		const scale = svg.viewBox.baseVal.width / svg.getBoundingClientRect().width;
		const dx = (event.clientX - start.x) * scale;
		const dy = (event.clientY - start.y) * scale;
		piece.style.translate = `${dx}px ${dy}px`;
		piece.style.rotate = `${Math.max(-40, Math.min(40, dx * 0.6))}deg`;
	});

	piece.addEventListener('lostpointercapture', () => {
		start = null;
		piece.classList.remove('dragging');
		piece.classList.add('thrown');
		piece.style.translate = '';
		piece.style.rotate = '';
		setTimeout(() => piece.classList.remove('thrown'), 900);
	});
}
