document.addEventListener('DOMContentLoaded',()=>{
	// header interactions
	const navToggle = document.querySelector('.nav-toggle');
	const nav = document.querySelector('.site-nav');
	navToggle?.addEventListener('click',()=>nav.classList.toggle('show'));

	// theme toggle
	const themeBtn = document.querySelector('.theme-toggle');
	const root = document.documentElement;
	const saved = localStorage.getItem('theme');
	if(saved==='light') root.style.setProperty('--bg','#f7f9fc');
	themeBtn?.addEventListener('click',()=>{
		if(root.style.getPropertyValue('--bg')===''){
			root.style.setProperty('--bg','#f7f9fc');
			localStorage.setItem('theme','light');
		} else {
			root.style.removeProperty('--bg');
			localStorage.removeItem('theme');
		}
	});

	// year
	const year = document.getElementById('year');
	if(year) year.textContent = new Date().getFullYear();

	// smooth scroll for internal links
	document.querySelectorAll('a[href^="#"]').forEach(a=>{
		a.addEventListener('click',(e)=>{
			const href = a.getAttribute('href');
			if(href && href.startsWith('#')){
				const el = document.querySelector(href);
				if(el){ e.preventDefault(); el.scrollIntoView({behavior:'smooth'}); nav.classList.remove('show'); }
			}
		});
	});

	// project modal
	const modal = document.getElementById('projectModal');
	const modalTitle = document.getElementById('modalTitle');
	const modalDesc = document.getElementById('modalDesc');
	const modalLink = document.getElementById('modalLink');
	document.querySelectorAll('.open-project').forEach(btn=>{
		btn.addEventListener('click',()=>{
			const card = btn.closest('.card');
			if(!card) return;
			modalTitle.textContent = card.dataset.title || 'Project';
			modalDesc.textContent = card.dataset.desc || '';
			modalLink.setAttribute('href', card.dataset.link || '#');
			modal.setAttribute('aria-hidden','false');
		});
	});
	document.querySelectorAll('.modal-close, .modal').forEach(el=>{
		el.addEventListener('click',(e)=>{
			if(e.target===el || el.classList.contains('modal-close')) modal.setAttribute('aria-hidden','true');
		});
	});

	// contact form (demo - no backend)
	const form = document.getElementById('contactForm');
	form?.addEventListener('submit',(e)=>{
		e.preventDefault();
		alert('Thanks — this demo form does not submit. Replace with your backend or mailto link.');
		form.reset();
	});
});

