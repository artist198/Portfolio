document.addEventListener("DOMContentLoaded", () => {
  const data = window.PORTFOLIO || { projects: [], skills: [], credentials: [] };

  // Render repeatable content from data.js so updates do not require editing layout markup.
  const projectGrid = document.querySelector("#project-grid");
  if (projectGrid) projectGrid.innerHTML = (data.projects || []).map(p => `
    <article class="project-card reveal">
      <div class="project-top"><span>PROJECT / ${p.number}</span><span>${p.status}</span></div>
      <div class="project-art" aria-hidden="true"><span class="art-code">&lt;SECURE_SYSTEM / ${p.number}&gt;</span><span class="art-symbol">⌘</span><span class="art-lines"></span></div>
      <p class="kicker">${p.type}</p><h3>${p.title}</h3><p class="project-description">${p.description}</p>
      <div class="tag-list">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
      <a class="project-link" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel}</a>
    </article>`).join("");

  const skillsGrid = document.querySelector("#skills-grid");
  if (skillsGrid) skillsGrid.innerHTML = (data.skills || []).map(s => `
    <article class="skill-group reveal"><h3>${s.group}</h3><div class="skill-items">${s.items.map(i => `<span>${i}</span>`).join("")}</div></article>`).join("");
  const domainGrid = document.querySelector("#domain-grid");
  if (domainGrid) domainGrid.innerHTML = (data.domains || []).map((d,i) => `
    <article class="domain-card ${d.tone || ""} reveal"><span>DOMAIN / 0${i+1}</span><h3>${d.name}</h3><p>${d.detail}</p></article>`).join("");

  const certList = document.querySelector("#cert-list");
  if (certList) certList.innerHTML = (data.credentials || []).map((c,i) => `
    <article class="credential-item"><div><b>0${i+1}</b><strong>${c.name}</strong><small>${c.issuer} · ${c.detail}</small></div>
    ${c.verify ? `<a href="${c.verify}" target="_blank" rel="noopener">VERIFY ↗</a>` : ""}</article>`).join("");

  const labGroups = document.querySelector("#lab-groups");
  if (labGroups) labGroups.innerHTML = (data.labGroups || []).map((group,i) => `
    <section class="lab-group reveal"><div class="lab-group-title"><span>LAB / 0${i+1}</span><h3>${group.title}</h3></div>
    <div class="lab-items">${group.items.map(item => `<article><h4>${item[0]}</h4><p>${item[1]}</p></article>`).join("")}</div></section>`).join("");

  const platformGrid = document.querySelector("#platform-grid");
  if (platformGrid) platformGrid.innerHTML = (data.platforms || []).map(p => `
    <a class="platform-card" href="${p.url}" target="_blank" rel="noopener"><strong>${p.name}</strong><span>${p.label}</span></a>`).join("");


  // Certificate gallery: image previews, PDF downloads and verification links.
  const certificateGallery = document.querySelector("#certificate-gallery");
  if (certificateGallery) certificateGallery.innerHTML = (data.certificates || []).map((c,i) => `
    <article class="certificate-card reveal" style="--card-index:${i}">
      <button class="certificate-image-button" type="button" data-image="${c.image}"
        data-title="${c.title}" aria-label="View ${c.title}">
        <img src="assets/certificates/${c.image}" alt="${c.title} certificate issued by ${c.issuer}" loading="lazy">
        <span class="certificate-view">VIEW CERTIFICATE ↗</span>
      </button>
      <div class="certificate-card-info">
        <span class="certificate-index">CREDENTIAL / 0${i+1}</span>
        <h3>${c.title}</h3><p>${c.issuer} · ${c.date}</p>
        <div class="certificate-actions">
          ${c.pdf ? `<a href="assets/certificates/${c.pdf}" target="_blank" rel="noopener">OPEN PDF ↗</a>` : ""}
          ${c.verify ? `<a href="${c.verify}" target="_blank" rel="noopener">VERIFY ↗</a>` : ""}
        </div>
      </div>
    </article>`).join("");

  const certificateModal = document.querySelector("#certificate-modal");
  const certificateModalImage = document.querySelector("#certificate-modal-image");
  const certificateModalTitle = document.querySelector("#certificate-modal-title");
  if (certificateGallery && certificateModal && certificateModalImage && certificateModalTitle) certificateGallery.addEventListener("click", event => {
    const button = event.target.closest(".certificate-image-button");
    if (!button) return;
    certificateModalImage.src = `assets/certificates/${button.dataset.image}`;
    certificateModalImage.alt = `${button.dataset.title} certificate`;
    certificateModalTitle.textContent = button.dataset.title;
    if (typeof certificateModal.showModal === "function") certificateModal.showModal();
    else certificateModal.setAttribute("open", "");
  });
  const closeCertificateModal = document.querySelector("#certificate-modal-close");
  if (closeCertificateModal && certificateModal) closeCertificateModal.addEventListener("click", () => certificateModal.close());
  if (certificateModal) certificateModal.addEventListener("click", event => {
    if (event.target === certificateModal) certificateModal.close();
  });

  // Responsive navigation.
  const menu = document.querySelector(".menu-toggle");
  if (menu) menu.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    menu.setAttribute("aria-expanded", String(open));
    menu.querySelector("span").textContent = open ? "×" : "＋";
  });
  document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => {
    document.body.classList.remove("menu-open"); if (menu) { menu.setAttribute("aria-expanded","false"); menu.querySelector("span").textContent = "＋"; }
  }));

  // Scroll progress indicator.
  const progress = document.querySelector(".scroll-progress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    if (progress) progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener("scroll", updateProgress, {passive:true}); updateProgress();

  // Scroll reveal: GSAP ScrollTrigger where available, native observer fallback.
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = document.querySelectorAll(".reveal");
  if (!reducedMotion && window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    revealEls.forEach((el, index) => {
      gsap.fromTo(el, {y:42, opacity:0}, {
        y:0, opacity:1, duration:.8, delay:(index % 3) * .06, ease:"power3.out",
        scrollTrigger:{trigger:el, start:"top 88%", once:true},
        onComplete:() => el.classList.add("is-visible")
      });
    });
    gsap.to(".portrait-frame", {y:-34, ease:"none", scrollTrigger:{trigger:".hero", start:"top top", end:"bottom top", scrub:true}});
  } else if (!reducedMotion && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), {threshold:.12});
    revealEls.forEach(el => observer.observe(el));
  } else revealEls.forEach(el => el.classList.add("is-visible"));

});