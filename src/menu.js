function createMenuPage() {
    const container = document.createElement('div');

    const heading = document.createElement('h1');
    heading.textContent = "Alex's fabulous menu!";
    container.appendChild(heading);

    const menuList = document.createElement('ul');
    menuList.innerHTML = `
        <li>Pizza - $12</li>
        <li>Burger - $10</li>
        <li>Salad - $8</li>
    `;
    container.appendChild(menuList);

    return container;
}

export default createMenuPage;
