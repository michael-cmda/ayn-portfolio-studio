const projects = [
  ['k9','K9 Mania · Board & Train','Funnels','GoHighLevel · Google Ads','#ccdce4','The original WordPress page sometimes failed to submit its embedded form. I rebuilt the page and form together in GoHighLevel, kept the campaign offer intact, and made the next step clearer for dog owners. Compare the two versions below.'],
  ['cozy','The Cozy Side','Websites','WordPress · Elementor','#e7dcca','I planned and built this bedroom design site in a day. I grouped decorating ideas by style and color so readers could browse visually. I used ChatGPT for images and copy, then built the layouts in Elementor.'],
  ['local','173 local service pages','Websites','WordPress · Elementor · ACF','#d8ded3','I built one Elementor template with custom fields for each location. That let me publish 173 local pages for K9 Mania in one to three days and keep the service information consistent across towns.'],
  ['denim','Vale Thread','Websites','WordPress · Art direction','#d9ddea','I designed this denim style guide around outfit photography. Alternating editorial layouts and product grids give readers a way to explore a look before diving into individual pieces. I used AI for the images and copy and built the site in Elementor.'],
  ['camp','IGP Helper Camp','Funnels','GoHighLevel · Event registration','#ead5ce','Dog handlers needed to understand the training camp and reserve a spot. I organized the schedule, registration and payment steps on one page, using custom CSS to highlight key details.'],
  ['find','FindITFast','UI/UX','Figma · Web application','#ded8e6','I prototyped a lost-and-found service in Figma. The screens show how someone can report a missing item, browse listings, and check the details of a possible match.'],
  ['stitch','Bramble & Thread','Websites','WordPress · Elementor','#ebdbc3','I organized an embroidery resource around the questions beginners ask first. I mapped out tools, stitch guides and starter projects, then built the pages in Elementor with AI-assisted copy and illustrations.'],
  ['dogs','Dog Care','UI/UX','Mobile design · Figma','#d4e1df','I designed a mobile experience for Davao City dog owners looking for daycare or veterinary services. The screens show how users can explore providers and review care options.']
];
const filters = document.querySelector('#filters');
const gallery = document.querySelector('#projects');
const modal = document.querySelector('dialog');
const detail = document.querySelector('#detail');
function openProject([id,name,category,tools,color,description]) {
  document.querySelector('#title').textContent = name;
  detail.innerHTML = '<p>' + description + '</p>';
  const image = new Image();
  function display(key) {
    image.src = 'assets/' + key + '.webp';
    image.alt = name + (key === 'before' ? ' original design' : ' project preview');
    for (const button of detail.querySelectorAll('button')) button.setAttribute('aria-pressed',button.value === key);
  }
  if (id === 'k9') {
    for (const key of ['before','k9']) {
      const toggle = document.createElement('button');
      toggle.value = key;
      toggle.textContent = key === 'before' ? 'Before' : 'After';
      toggle.onclick = () => display(key);
      detail.append(toggle);
    }
  }
  display(id);
  detail.append(image);
  modal.showModal();
  modal.scrollTop = 0;
}
for (const category of ['All','Websites','Funnels','UI/UX']) {
  const button = document.createElement('button');
  button.textContent = category;
  button.onclick = () => {
    for (const item of filters.children) item.setAttribute('aria-pressed',item === button);
    gallery.replaceChildren();
    for (const project of projects) {
      const [id,name,type,tools,color] = project;
      if (category !== 'All' && type !== category) continue;
      const card = document.createElement('button');
      card.className = 'project';
      card.style.setProperty('--bg',color);
      card.innerHTML = `<span class="preview"><img loading="lazy" alt="" src="assets/${id}.webp"></span><b>${name}</b><span>${tools}</span>`;
      card.onclick = () => openProject(project);
      gallery.append(card);
    }
  };
  filters.append(button);
}
filters.firstElementChild.click();
document.querySelector('#close').onclick = () => modal.close();
modal.onclick = event => {
  if (event.target === modal) {
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  }
};
