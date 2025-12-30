var tabLinks = document.querySelectorAll(".tab-links");
var tabContents = document.querySelectorAll(".tab-contents");

function openTab(tabname, event) {
    tabLinks.forEach(function(tab) {
        tab.classList.remove("active-link");
    });
    tabContents.forEach(function(content) {
        content.classList.remove("active-tab");
    });
    event.currentTarget.classList.add("active-link");
    document.getElementById(tabname).classList.add("active-tab");
}
const scriptURL = 'https://script.google.com/macros/s/AKfycbzTH2Wxwkv-feZXJikg4OJ-awHZrtWKh0zUe5pbrIJh9aBp0UzgGBLuVgplnlh_QSS-/exec'; // Replace with your Google Apps Script URL
const form = document.forms['submit-to-google-sheet'];



form.addEventListener('submit', e => {
  e.preventDefault(); 

  fetch(scriptURL, { method: 'POST', body: new FormData(form) })
    .then(response => alert('Message sent successfully!'))
    .catch(error => alert('Error sending message: ' + error.message));
});

