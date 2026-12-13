// Drag a piece of the K; CSS springs it home when it's let go.
// CSS can't follow the pointer, so this only sets the offset while dragging.
// The K is decorative (aria-hidden), so it's pointer-only by design.
const k = document.querySelector('.k');

k.addEventListener('pointerdown', (event) => {
	const piece = event.target.closest('.piece');
	if (!piece || event.button !== 0) return;
	event.preventDefault(); // stop the browser's own drag (it kicks in when a selection covers the K)

	piece.getAnimations().forEach((animation) => animation.finish()); // skip the entrance if it's still playing
	piece.setPointerCapture(event.pointerId);
	const start = { x: event.clientX, y: event.clientY };
	const scale = k.viewBox.baseVal.width / k.getBoundingClientRect().width; // screen px -> SVG units

	const move = (event) => {
		const dx = (event.clientX - start.x) * scale;
		const dy = (event.clientY - start.y) * scale;
		piece.style.translate = `${dx}px ${dy}px`;
		piece.style.rotate = `${Math.max(-40, Math.min(40, dx * 0.6))}deg`;
	};

	piece.addEventListener('pointermove', move);
	piece.addEventListener('lostpointercapture', () => {
		piece.removeEventListener('pointermove', move);
		piece.style.translate = piece.style.rotate = '';
	}, { once: true });
});
