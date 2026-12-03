const button = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');

button?.addEventListener('click', () => {
	const open = nav.classList.toggle('open');
	button.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.dropdown-toggle').forEach(button => {
	button.addEventListener('click', () => {
		const open = button.parentElement.classList.toggle('open');
		button.setAttribute('aria-expanded', String(open));
	});
});

const current = location.pathname.split('/').pop() || 'index.html';

document.querySelectorAll('nav a').forEach(link => {
	if (link.getAttribute('href') === current) {
		link.classList.add('active');
		link.setAttribute('aria-current', 'page');
	}
});

const year = document.querySelector('#year');

if (year) {
	year.textContent = new Date().getFullYear();
}

const photos = document.querySelectorAll('.photo-link');

if (photos.length && typeof HTMLDialogElement !== 'undefined') {
	const lightbox = document.createElement('dialog');
	lightbox.className = 'photo-lightbox';
	lightbox.setAttribute('aria-label', 'Enlarged photograph');

	const closeButton = document.createElement('button');
	closeButton.textContent = 'Close ×';

	const photo = document.createElement('img');
	lightbox.append(closeButton, photo);
	document.body.append(lightbox);

	photos.forEach(link => {
		link.addEventListener('click', event => {
			event.preventDefault();
			photo.src = link.href;
			photo.alt = link.querySelector('img').alt;
			lightbox.showModal();
		});
	});

	closeButton.addEventListener('click', () => lightbox.close());
	lightbox.addEventListener('click', event => {
		if (event.target === lightbox) {
			lightbox.close();
		}
	});
}
