// Instead of setting the URL directly:
// frame.src = targetUrl;

// Route it through a proxy wrapper:
const proxyPrefix = "https://api.allorigins.win/raw?url=";
frame.src = proxyPrefix + encodeURIComponent(targetUrl);