function createContactPage() {
    const container = document.createElement('div');

    const heading = document.createElement('h1');
    heading.textContent = "Contact Alex!";
    container.appendChild(heading);

    const phone = document.createElement('p');
    phone.textContent = 'Phone: (555) 123-4567';
    container.appendChild(phone);

    const address = document.createElement('p');
    address.textContent = 'Address: 123 Main St, Stockbridge, MA';
    container.appendChild(address);

    return container;
}

export default createContactPage;
