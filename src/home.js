function createHomePage() {
    const container = document.createElement('div');

    const heading = document.createElement('h1');
    heading.textContent = "Alex's fabulous restaurant!";
    container.appendChild(heading);

    const text = document.createElement('p');
    text.textContent = `You can get anything you want at Alex's Restaurant. 
    You can get anything you want at Alex's Restaurant. 
    Walk right in it's around the back. 
    Just a half a mile from the railroad track. 
    You can get anything you want at Alex's Restaurant`
    container.appendChild(text);

    return container;
}

export default createHomePage;
