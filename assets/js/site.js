/* Shared header + footer. Edit LINKS here once; every page picks it up.
   Links left as "" still show as buttons but go nowhere until filled in. */
(function () {
  var LINKS = {
    email: 'abdullohkariyev9@gmail.com',
    github: 'https://github.com/abdullohkariev',
    linkedin: 'https://www.linkedin.com/in/abdullohkariev',
    telegram: 'https://t.me/abdullohkariev',
    instagram: 'https://www.instagram.com/abdullohkariev9/'
  };
  var root = document.body.getAttribute('data-root') || '';
  var page = document.body.getAttribute('data-page') || '';

  var nav = [
    ['about', 'About', 'about.html'],
    ['projects', 'Projects', 'projects.html'],
    ['journey', 'Journey', 'journey.html'],
    // Writing is hidden until the first post is published. To show it again, add:
    // ['writing', 'Writing', 'writing.html'],
    ['resume', 'Resume', 'resume.html']
  ];

  var navHtml = nav.map(function (n) {
    return '<a href="' + root + n[2] + '"' + (page === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>';
  }).join('') + '<a class="cta" href="' + root + 'contact.html"' + (page === 'contact' ? ' aria-current="page"' : '') + '>Get in touch</a>';

  var header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML =
    '<a class="logo" href="' + root + 'index.html" aria-label="Abdulloh Kariev, home">AK<span>.</span></a>' +
    '<button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>' +
    '<nav class="nav" id="site-nav" aria-label="Main">' + navHtml + '</nav>';
  document.body.insertBefore(header, document.body.firstChild);
  var toggle = header.querySelector('.nav-toggle'), navEl = header.querySelector('.nav');
  toggle.addEventListener('click', function () {
    var open = navEl.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
    toggle.textContent = open ? 'Close' : 'Menu';
  });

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
      '<div class="foot"><span>© ' + new Date().getFullYear() + ' Abdulloh Kariev</span><a href="#top">Back to top ↑</a></div>' +
    '</div>';
  if (page === 'contact') footer.querySelector('h2').innerHTML = 'Say hello.';
  document.body.appendChild(footer);

  // Contact page: method cards + a form that opens the visitor's mail app.
  var host = document.querySelector('[data-contact]');
  if (host) {
    var methods = [['Email', LINKS.email, 'mailto:' + LINKS.email]].concat(ext.map(function (l) {
      return [l[0], l[1].replace(/^https?:\/\/(www\.)?/, ''), l[1]];
    }));
    var cards = methods.map(function (m) {
      var isExt = m[2].indexOf('http') === 0;
      return '<a class="method" href="' + m[2] + '"' + (isExt ? ' target="_blank" rel="noopener"' : '') + '><div><b>' + m[0] + '</b><span>' + m[1] + '</span></div><i>' + (isExt ? '↗' : '→') + '</i></a>';
    }).join('');
    host.innerHTML =
      '<div class="contact-methods">' + cards + '</div>' +
      '<form class="contact-form" id="cf">' +
        '<h2>Send a message</h2>' +
        '<div class="field"><label for="cf-name">Your name</label><input id="cf-name" name="name" autocomplete="name" required></div>' +
        '<div class="field"><label for="cf-email">Your email</label><input id="cf-email" name="email" type="email" autocomplete="email" inputmode="email" required></div>' +
        '<div class="field"><label for="cf-topic">Topic</label><select id="cf-topic" name="topic"><option>Admissions</option><option>Collaboration</option><option>Project</option><option>Question</option></select></div>' +
        '<div class="field"><label for="cf-msg">Message</label><textarea id="cf-msg" name="msg" required></textarea></div>' +
        '<button class="btn btn-primary" type="submit">Send message</button>' +
        '<p class="form-note">Opens your email app with the message ready to send.</p>' +
      '</form>';
    host.querySelector('#cf').addEventListener('submit', function (e) {
      e.preventDefault();
      var f = e.target;
      var body = f.msg.value + '\n\n- ' + f.name.value + ' (' + f.email.value + ')';
      location.href = 'mailto:' + LINKS.email + '?subject=' + encodeURIComponent(f.topic.value + ' - ' + f.name.value) + '&body=' + encodeURIComponent(body);
    });
  }
})();
