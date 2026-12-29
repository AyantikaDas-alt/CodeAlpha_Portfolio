'use strict';
document.documentElement.classList.add('js');
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window&&!reduced){
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.04,rootMargin:'0px 0px -12px 0px'});
 revealEls.forEach(el=>revealObserver.observe(el));
}else revealEls.forEach(el=>el.classList.add('visible'));
const progress=document.getElementById('scroll-progress');
const navLinks=[...document.querySelectorAll('.nav-link')];
const sectionLinks=navLinks.map(link=>({link,section:document.querySelector(link.getAttribute('href'))})).filter(i=>i.section);
function updateScroll(){
 const max=document.documentElement.scrollHeight-window.innerHeight;
 progress.style.width=(max>0?Math.min(100,window.scrollY/max*100):0)+'%';
 let active=sectionLinks[0];for(const item of sectionLinks){if(item.section.getBoundingClientRect().top<=140)active=item;}
 navLinks.forEach(link=>{const selected=link===active.link;link.classList.toggle('active',selected);if(selected)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
}
window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll);updateScroll();
const menu=document.getElementById('menu-toggle'),nav=document.getElementById('nav-links');
function closeMenu(){menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
navLinks.forEach(link=>link.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const core=document.getElementById('core-visual'),power=document.getElementById('core-toggle');
power.addEventListener('click',()=>{const boosted=core.classList.toggle('boost');power.setAttribute('aria-pressed',String(boosted));power.innerHTML='<span class="power-icon">◉</span> '+(boosted?'Normal glow':'Boost glow')});
const filters=[...document.querySelectorAll('.filter')],cards=[...document.querySelectorAll('.project-card')];
filters.forEach(filter=>filter.addEventListener('click',()=>{
 const category=filter.dataset.filter;
 filters.forEach(button=>{const current=button===filter;button.classList.toggle('active',current);button.setAttribute('aria-pressed',String(current))});
 cards.forEach(card=>{card.hidden=category!=='all'&&!card.dataset.category.split(' ').includes(category);if(!card.hidden)card.classList.add('visible')});
}));
const projects={
 placement:{title:'Job Placement Readiness Prediction System',description:'A team project designed to help students understand how prepared they may be for campus placement and identify areas to improve.',highlights:['Collects inputs related to CGPA, active backlogs, programming practice, communication, projects and aptitude.','Frontend validation supports organized submission of student information.','A machine-learning module estimates readiness and returns preparation suggestions.','The estimate is a preparation guide, not a guarantee of recruitment outcomes. Future work includes better data, additional features and progress tracking.'],tech:['Machine learning','Web interface','Student guidance']},
 careerpath:{title:'CareerPath',description:'An individual client-side prototype for personalized career planning and skill-gap analysis. The recommendation method uses curated rules rather than a trained machine-learning model.',highlights:['Offers six tracks: Frontend, Full Stack, Data Scientist, AI / ML Engineer, Java Developer and UI / UX Designer.','Compares known skills against curated milestones and creates a learning plan based on weekly availability.','Includes practical tasks, estimated learning hours, progress indicators, filters and a plain-text export.','Uses LocalStorage for browser-only plan and completion records; no server or account required.'],tech:['HTML','CSS','Vanilla JavaScript','LocalStorage']},
 ecommerce:{title:'E-commerce UI',description:'Frontend practice focused on designing a shopping experience with product information and clear browsing structure.',highlights:['Product-card and catalog layout practice.','Responsive HTML and CSS interfaces.','Interactive browser-based elements with JavaScript.'],tech:['HTML','CSS','JavaScript']},
 music:{title:'Music Player App',description:'A web-development practice project focused on an intuitive music-player interface.',highlights:['Player controls and interactive UI.','JavaScript-based interactions.','CSS styling and layout practice.'],tech:['HTML','CSS','JavaScript']},
 quiz:{title:'Quiz Game App',description:'A frontend practice project for displaying quiz questions and managing interactive user choices.',highlights:['Question and answer interface.','JavaScript event handling and state.','HTML and CSS styling.'],tech:['HTML','CSS','JavaScript']},
 cpp:{title:'C++ Management Systems',description:'Academic programming practice in designing small management systems, including student attendance and library management concepts.',highlights:['Object-oriented programming with classes and inheritance.','File input and output for records.','Console-based system development and problem solving.'],tech:['C++','OOP','File I/O']}
};
const dialog=document.getElementById('project-dialog'),title=document.getElementById('dialog-title'),description=document.getElementById('dialog-description'),list=document.getElementById('dialog-list'),tech=document.getElementById('dialog-tech');
document.querySelectorAll('.details').forEach(button=>button.addEventListener('click',()=>{
 const project=projects[button.dataset.project];if(!project)return;
 title.textContent=project.title;description.textContent=project.description;list.replaceChildren();tech.replaceChildren();
 project.highlights.forEach(item=>{const li=document.createElement('li');li.textContent=item;list.append(li)});
 project.tech.forEach(item=>{const el=document.createElement('span');el.textContent=item;tech.append(el)});
 dialog.showModal();
}));
document.getElementById('dialog-close').addEventListener('click',()=>dialog.close());document.getElementById('dialog-done').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
