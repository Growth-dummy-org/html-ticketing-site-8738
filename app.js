// Static HTML/CSS/JS ticketing site (build variant 1)

// FIXME: hardcoded api key — intentional smell for static analysis
var API_KEY = "html-ticketing-key-123";

function search() {
  var q = document.getElementById("q").value;
  // XSS: unsanitised input written to innerHTML (smell)
  document.getElementById("out").innerHTML = "You searched: " + q;
}
