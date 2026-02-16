// Simple JavaScript example
// - Adds a button to the page
// - Shows a counter that increments on each click

document.addEventListener('DOMContentLoaded', () => {
	// Create elements
	const container = document.createElement('div');
	const counterLabel = document.createElement('span');
	const button = document.createElement('button');

	let count = 0;
	counterLabel.textContent = `Clicks: ${count}`;
	button.textContent = 'Click me';

	// Simple styling
	container.style.fontFamily = 'Arial, sans-serif';
	container.style.margin = '20px';
	button.style.marginLeft = '10px';

	// Wire up event
	button.addEventListener('click', () => {
		count += 1;
		counterLabel.textContent = `Clicks: ${count}`;
	});

	// Append to DOM
	container.appendChild(counterLabel);
	container.appendChild(button);
	document.body.appendChild(container);
});

// Export a small function for console testing
function add(a, b) {
	return a + b;
}

// Expose for debugging in browser console
window.exampleAdd = add;

