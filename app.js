document.addEventListener('DOMContentLoaded', () => {
	initCountdown();
	initModal();
	initFilter();
	initSmoothScroll();
});

function initCountdown() {
	const targetDate = new Date();
	targetDate.setDate(targetDate.getDate() + 5);
	targetDate.setHours(targetDate.getHours() + 11);
	targetDate.setMinutes(targetDate.getMinutes() + 23);

	const daysEl = document.getElementById('days');
	const hoursEl = document.getElementById('hours');
	const minutesEl = document.getElementById('minutes');
	const secondsEl = document.getElementById('seconds');

	if (!daysEl) return;

	function updateTimer() {
		const now = new Date().getTime();
		const distance = targetDate.getTime() - now;

		if (distance < 0) {
			clearInterval(timerInterval);
			return;
		}

		const d = Math.floor(distance / (1000 * 60 * 60 * 24));
		const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
		const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
		const s = Math.floor((distance % (1000 * 60)) / 1000);

		daysEl.textContent = d.toString().padStart(2, '0');
		hoursEl.textContent = h.toString().padStart(2, '0');
		minutesEl.textContent = m.toString().padStart(2, '0');
		secondsEl.textContent = s.toString().padStart(2, '0');
	}

	updateTimer();
	const timerInterval = setInterval(updateTimer, 1000);
}

function initModal() {
	const cartBtn = document.getElementById('cart-btn');
	const cartModal = document.getElementById('cart-modal');
	const closeCart = document.querySelector('#cart-modal .close-modal');

	const productModal = document.getElementById('product-modal');
	const closeProduct = document.getElementById('close-product-modal');
	const modalImg = document.getElementById('modal-img');
	const productCards = document.querySelectorAll('.product-card');

	if (cartBtn && cartModal) {
		cartBtn.addEventListener('click', () => {
			cartModal.style.display = 'flex';
			document.body.style.overflow = 'hidden';
		});

		closeCart.addEventListener('click', () => {
			cartModal.style.display = 'none';
			document.body.style.overflow = 'auto';
		});
	}

	if (productModal && productCards.length > 0) {
		productCards.forEach(card => {
			const img = card.querySelector('img');
			if (img) {
				img.style.cursor = 'zoom-in';
				img.addEventListener('click', () => {
					modalImg.src = img.src;
					productModal.style.display = 'flex';
					document.body.style.overflow = 'hidden';
				});
			}
		});

		closeProduct.addEventListener('click', () => {
			productModal.style.display = 'none';
			document.body.style.overflow = 'auto';
		});
	}

	window.addEventListener('click', (e) => {
		if (e.target === cartModal) {
			cartModal.style.display = 'none';
			document.body.style.overflow = 'auto';
		}
		if (e.target === productModal) {
			productModal.style.display = 'none';
			document.body.style.overflow = 'auto';
		}
	});
}

function initFilter() {
	const filterBtns = document.querySelectorAll('.filter-btn');
	const productCards = document.querySelectorAll('.product-card');

	filterBtns.forEach(btn => {
		btn.addEventListener('click', () => {
			filterBtns.forEach(b => b.classList.remove('active'));
			btn.classList.add('active');

			const filterValue = btn.getAttribute('data-filter');

			productCards.forEach(card => {
				const category = card.getAttribute('data-category');

				if (filterValue === 'all' || category === filterValue) {
					card.style.display = 'block';
					setTimeout(() => {
						card.style.opacity = '1';
						card.style.transform = 'scale(1)';
					}, 10);
				} else {
					card.style.opacity = '0';
					card.style.transform = 'scale(0.8)';
					setTimeout(() => {
						card.style.display = 'none';
					}, 300);
				}
			});
		});
	});
}

function initSmoothScroll() {
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function (e) {
			e.preventDefault();
			const target = document.querySelector(this.getAttribute('href'));
			if (target) {
				target.scrollIntoView({
					behavior: 'smooth'
				});
			}
		});
	});
}
