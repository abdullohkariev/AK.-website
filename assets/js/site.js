/* Shared header + footer. Edit LINKS here once; every page picks it up.
   Links left as "" still show as buttons but go nowhere until filled in. */
(function () {
  var LINKS = {
    email: 'abdullohkariyev9@gmail.com',
    github: '',    // e.g. 'https://github.com/yourname'
    linkedin: '',  // e.g. 'https://www.linkedin.com/in/yourname'
    telegram: '',  // e.g. 'https://t.me/yourname'
    instagram: ''  // e.g. 'https://instagram.com/yourname'
  };
  var root = document.body.getAttribute('data-root') || '';
  var page = document.body.getAttribute('data-page') || '';

  var nav = [
    ['about', 'About', 'about.html'],
    ['projects', 'Projects', 'projects.html'],
    ['journey', 'Journey', 'journey.html'],
    ['writing', 'Writing', 'writing.html'],
    ['resume', 'Resume', 'resume.html']
  ];

  var navHtml = nav.map(function (n) {
    return '<a href="' + root + n[2] + '"' + (page === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
  }).join('') + '<a class="cta" href="' + root + 'contact.html"' + (page === 'contact' ? ' aria-current="page"' : '') + '>Get in touch</a>';

  var header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML =
    '<a class="logo" href="' + root + 'index.html" aria-label="Abdulloh Kariyev, home">AK<span>.</span></a>' +
    '<nav class="nav" aria-label="Main">' + navHtml + '</nav>';
  document.body.insertBefore(header, document.body.firstChild);

  var skip = document.createElement('a');
  skip.className = 'skip'; skip.href = '#main'; skip.textContent = 'Skip to content';
  document.body.insertBefore(skip, document.body.firstChild);

  // All four always show; a link left empty points to "#" until you add the URL.
  var ext = [['GitHub', LINKS.github || '#'], ['LinkedIn', LINKS.linkedin || '#'], ['Telegram', LINKS.telegram || '#'], ['Instagram', LINKS.instagram || '#']];

  // Social links on pages that ask for them: <div data-social></div>
  Array.prototype.forEach.call(document.querySelectorAll('[data-social]'), function (el) {
    var items = [['Email', 'mailto:' + LINKS.email]].concat(ext.map(function (l) { return [l[0], l[1]]; }));
    el.innerHTML = items.map(function (l) {
      return '<a href="' + l[1] + '"' + (l[1].indexOf('http') === 0 ? ' target="_blank" rel="noopener"' : '') + '>' + l[0] + (l[1].indexOf('http') === 0 ? ' ↗' : '') + '</a>';
    }).join('');
  });

  var chips = ext.map(function (l) {
    var live = l[1] !== '#';
    return '<a href="' + l[1] + '"' + (live ? ' target="_blank" rel="noopener"' : '') + '>' + l[0] + ' ↗</a>';
  }).join('');

  var footer = document.createElement('footer');
  footer.className = 'dark';
  footer.id = 'contact';
  footer.innerHTML =
    '<div class="contact-inner">' +
      '<div class="eyebrow">Let’s connect</div>' +
      '<h2>Let’s build<br>something.</h2>' +
      '<a class="mail" href="mailto:' + LINKS.email + '">' + LINKS.email + '</a>' +
      '<div class="chips">' + chips + '</div>' +
      '<div class="foot"><span>© ' + new Date().getFullYear() + ' Abdulloh Kariyev</span><a href="#top">Back to top ↑</a></div>' +
    '</div>';
  if (page === 'contact') footer.querySelector('h2').innerHTML = 'Say hello.';
  document.body.appendChild(footer);
})();
