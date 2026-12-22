const projectData = {
  solego: {
    name: "Solego", category: "Solo Travel & Community App",
    image: "assets/17991d7f86248583.png", alt: "A hand holding a phone with the Solego travel app",
    tagline: "Explore Together, Connect Forever.", summary: "Travel with ease, anywhere you go.",
    url: "https://www.behance.net/gallery/249962475/SOLEGO-Travel-Community-App-Case-Study"
  },
  balancers: {
    name: "Balancers", category: "Personal Financial App",
    image: "assets/f9922ea4901138e2.png", alt: "A hand holding a phone with the Balancers finance dashboard",
    tagline: "Balance your money, Perfectly.", summary: "Balance your money, perfectly.",
    url: "https://www.behance.net/gallery/242167589/Balancers-Your-Personal-Finance-Apps"
  },
  whitelab: {
    name: "Official Website", category: "Website Concept for Skincare Brand",
    image: "assets/8e51d98ccd260df7.png", alt: "WhiteLab’s skincare website on a desktop monitor and phone",
    tagline: "Find Beauty in Simplicity.", summary: "Skincare, smarter with science.",
    url: "https://www.behance.net/gallery/250429579/Official-Skincare-E-Commerce-Website-Concept"
  }
};

const dialog = document.querySelector("#detail-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogEyebrow = document.querySelector("#dialog-eyebrow");
const dialogContent = document.querySelector("#dialog-content");

function openProject(key) {
  const project = projectData[key];
  if (!project) return;
  dialogEyebrow.textContent = "01 / WORK";
  dialogTitle.textContent = project.name;
  dialogContent.innerHTML = `
    <p class="dialog-category">${project.category}</p>
    <img class="dialog-image" src="${project.image}" alt="${project.alt}">
    <p class="dialog-tagline">${project.tagline}</p>
    <p class="dialog-summary">${project.summary}</p>
    <a class="pill pill-dark dialog-link" href="${project.url}" target="_blank" rel="noopener noreferrer">View case study on Behance ↗</a>`;
  dialog.showModal();
}

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => openProject(button.dataset.project));
});

document.querySelector("[data-about]").addEventListener("click", () => {
  dialogEyebrow.textContent = "02 / ABOUT";
  dialogTitle.textContent = "About Me";
  dialogContent.innerHTML = `
    <div class="dialog-about">
      <div>
        <p>I’m a UI/UX Designer who loves turning ideas into intuitive and delightful experiences. I enjoy exploring new places, learning new things, and finding beauty in the little moments.</p>
        <p>I’m based in Indonesia and passionate about creating simple, meaningful, and user-centered experiences.</p>
      </div>
      <img src="assets/babec66c9559ebd6.png" alt="Nanda seated at a café">
    </div>`;
  dialog.showModal();
});

document.querySelector(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
