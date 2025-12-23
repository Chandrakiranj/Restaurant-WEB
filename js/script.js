const $ = (sel, root=document) => root.querySelector(sel);

const hamburger = $("#hamburger");
const mobileMenu = $("#mobileMenu");
if(hamburger && mobileMenu){
  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", mobileMenu.classList.contains("open") ? "true" : "false");
  });
}

const year = $("#year");
if(year) year.textContent = new Date().getFullYear();

// Fake contact submit (static site)
const contactForm = $("#contactForm");
if(contactForm){
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = $("#contactSubmit");
    if(btn){
      const old = btn.textContent;
      btn.textContent = "Submitted ✓";
      btn.disabled = true;
      setTimeout(()=>{ btn.textContent = old; btn.disabled=false; }, 2500);
    }
    alert("Thanks! This is a static demo form. When you add a backend later, we’ll connect it to email/SMS.");
    contactForm.reset();
  });
}
