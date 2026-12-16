/* Optional decorative enhancement. This is not an AI model. */
(() => {
    'use strict';
    const background = document.getElementById('neuralBg');
    if (!background || !window.matchMedia) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

    function drawNetwork() {
        background.replaceChildren();
        if (motion.matches) return;
        const { width, height } = background.getBoundingClientRect();
        if (!width || !height) return;
        const fragment = document.createDocumentFragment();
        const nodes = Array.from({ length: 20 }, () => ({
            x: Math.random() * width,
            y: Math.random() * height
        }));
        const limit = Math.min(width, height) * 0.4;
        nodes.forEach((a, i) => {
            nodes.slice(i + 1).forEach(b => {
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const distance = Math.hypot(dx, dy);
                if (distance >= limit) return;
                const line = document.createElement('div');
                line.className = 'neural-connection';
                Object.assign(line.style, {
                    left: `${a.x}px`, top: `${a.y}px`,
                    width: `${distance}px`,
                    transform: `rotate(${Math.atan2(dy, dx)}rad)`
                });
                fragment.appendChild(line);
            });
        });
        nodes.forEach(({ x, y }) => {
            const node = document.createElement('div');
            node.className = 'neural-node';
            Object.assign(node.style, { left: `${x}px`, top: `${y}px` });
            fragment.appendChild(node);
        });
        background.appendChild(fragment);
    }

    drawNetwork();
    let pending;
    window.addEventListener('resize', () => {
        clearTimeout(pending);
        pending = setTimeout(drawNetwork, 150);
    });
    if (motion.addEventListener) motion.addEventListener('change', drawNetwork);
})();
