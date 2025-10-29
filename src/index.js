import createHomePage from "./home.js";
import createMenuPage from "./menu.js";
import createContactPage from "./contact.js";
import './style.css';


function loadContent(contentFunction) {
    const contentDiv = document.getElementById('content');
    contentDiv.innerHTML = '';
    contentDiv.appendChild(contentFunction());
}

const homeBtn = document.getElementById('home-btn');
const menuBtn = document.getElementById('menu-btn');
const contactBtn = document.getElementById('contact-btn');

loadContent(createHomePage);
homeBtn.addEventListener('click', () => loadContent(createHomePage));
menuBtn.addEventListener('click', () => loadContent(createMenuPage));
contactBtn.addEventListener('click', () => loadContent(createContactPage));
