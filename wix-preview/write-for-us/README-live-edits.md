# Live edits to /write-for-us made directly on the static site (not via main.html)

The live write-for-us.html has drifted from main.html in this folder (the live page has the plans,
form and FAQ merged in on 10 Dec 2026). deploy.js keeps the live page as it is unless
prerender/wfu-main.html is passed, so these edits persist.

- 14 Dec 2026 (owner's request): intro line now says "looking for a **write for us** page or a website
  that accepts **guest posts**"; added the section "How to find guest post websites: search strings that
  work" (id `find-guest-post-sites`: Google search-string table, how to choose a site, tips to get
  accepted) before "Why write for Knewspaper?"; added 2 FAQs ("How do I find websites that accept guest
  posts?", "What does "write for us" mean on a website?") before "How do I contact the editors?", and
  the same 2 entries in the page's FAQPage JSON-LD (ld-wfu).
- 14 Dec 2026: assets/styles.css gained `.prose a.btn:not(.btn--quiet){color: #fff;text-decoration: none}`
  after `.prose a{...}`: `.prose a` was overriding `.btn` and made the "Submit your article" button's
  text navy on navy. Same rule added to wix-preview/site/assets/styles.css.
