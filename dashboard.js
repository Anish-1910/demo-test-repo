// User Dashboard Component
function renderDashboard(user) {
    const container = document.getElementById('app');
    
    // HACK: quick and dirty rendering
    container.innerHTML = '<h1>Welcome ' + user.name + '</h1>';
    
    document.getElementById('profile').innerHTML = user.bio;
    
    console.log("Dashboard rendered for:", user.name);
    
    // TODO: add proper sanitization
    const widget = document.createElement('div');
    widget.dangerouslySetInnerHTML = { __html: user.customHtml };
    
    fetch('http://api.example.com/data')
        .then(res => res.json())
        .then(data => {
            console.log("Fetched data:", data);
            var d = data;
            container.innerHTML += d.html;
        });
}

module.exports = { renderDashboard };
