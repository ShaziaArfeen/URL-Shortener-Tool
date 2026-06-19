function shortenUrl() {
  let longUrl = document.getElementById("longUrl").value;
  let result = document.getElementById("result");

  if (!longUrl) {
    result.innerHTML = "⚠️ Please enter a URL!";
    return;
  }

  // readable slug generator
  let words = ["fast", "link", "go", "open", "click", "safe", "web", "short"];
  let slug = words[Math.floor(Math.random() * words.length)] +
             "-" +
             Math.random().toString(36).substring(2, 6);

  // save original URL
  localStorage.setItem("url_" + slug, longUrl);

  let shortLink = window.location.origin + window.location.pathname + "?u=" + slug;

  result.innerHTML = `
    <div class="result-box">
      <p>✨ Your Short Link:</p>
      <a href="${shortLink}" target="_blank">${shortLink}</a>
      <button onclick="copyLink('${shortLink}')">Copy</button>
    </div>
  `;
}

// copy function
function copyLink(link) {
  navigator.clipboard.writeText(link);
  alert("Link copied!");
}

// redirect system
window.onload = function () {
  let params = new URLSearchParams(window.location.search);
  let slug = params.get("u");

  if (slug) {
    let originalUrl = localStorage.getItem("url_" + slug);

    if (originalUrl) {
      window.location.href = originalUrl;
    } else {
      document.body.innerHTML = "<h2>❌ Link expired or not found</h2>";
    }
  }
};