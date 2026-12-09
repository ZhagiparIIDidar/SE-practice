# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

Session ID supplied with the transcript: `log_portfolio_v3_gemini`. The supplied transcript gives times for the first three exchanges. Calendar dates and the exact Gemini version are unavailable. The evaluations are reproduced as supplied. Release verification notes record where the actual implementation differs from the transcript.

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Gemini (Google LLM), version not provided |
| Date | Calendar date unavailable in the supplied material (prompt 16:12:04, response 16:12:15) |
| Context given (files, requirements, constraints) | Starter HTML portfolio, actual project status (Library with GitHub OAuth, Morning Digest in progress), three locale codes (kk, ru, en), and privacy constraints (no contact form, GitHub link only). |

### Prompt

```text
Hi. I have a basic HTML portfolio template, but it contains placeholder examples of someone else's work. I need to adapt it to my real projects: the Library web application (where GitHub OAuth login is already working) and a morning digest bot (currently it only collects messages over 24 hours, while analysis and the interface are still planned). I also need to make the site trilingual (kk, ru, en) in a single file and remove the contact form—I will only leave a GitHub link so I don't expose my email or phone number. Can you help me rewrite the structure and copy?
```

### Response

```text
Hi! That's a great task. To support three languages in a single HTML file without duplicating code, it is best to move all texts into a single JS dictionary with kk, ru, and en keys. When adding new blocks, you will only need to update the markup once.
Here is how I suggest structuring your project cards to honestly separate completed features from future plans:
• Library: Highlight that the GitHub OAuth authentication system is already implemented and functional.
• Morning Digest: Clearly divide the status—state that the 24-hour message collection module is ready, while the analytics module and web interface are currently in development.
We will place the GitHub link in the contact section as your primary communication channel. Should I prepare a basic dictionary template and updated card markup?
```

### My evaluation

I used Gemini's architectural suggestion to store all kk, ru, and en translations inside a single JavaScript dictionary object rather than maintaining three separate HTML files. I accepted the recommendation to separate implemented features from planned modules in the project copy so that visitors see an honest status of my work. I modified the contact section myself by omitting any input forms and adding a clear privacy statement explaining that no analytics or cookies are used beyond localStorage for language preference. I verified the plan against my initial requirements: all placeholder projects were scheduled for removal, and privacy constraints were met.

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Gemini (Google LLM), version not provided |
| Date | Calendar date unavailable in the supplied material (prompt 16:18:40, response 16:18:52) |
| Context given (files, requirements, constraints) | Same draft plus the functional requirement to preserve the projects section anchor and update the html lang attribute and tab title on language switch. |

### Prompt

```text
Yes, please. Also, an important point about navigation: when a user is in the "Projects" section (#projects) and switches the language, the page shouldn't jump back to the top. The text, tab title (title), and the lang attribute on the html tag need to update, while keeping the #projects anchor in the address bar. How is it best to implement this?
```

### Response

```text
To achieve this, bind the language-switching function to a URL handler that reads the current window.location.hash before updating the DOM and preserves it.
When clicking the switcher, the script will perform three actions:
1. Inject strings from the dictionary for the selected language (kk, ru, or en) and update document.title.
2. Overwrite the document.documentElement.lang attribute for proper browser and screen reader behavior.
3. Update the ?lang= parameter via history.replaceState, leaving the current anchor (such as #projects) intact. We will also add a fallback check: if a non-existent language code is passed in the URL, the site will automatically default to the fallback language.
```

### My evaluation

I implemented the three-step URL and DOM update logic suggested by Gemini using history.replaceState and window.location.hash preservation. This directly satisfied my user scenario where a visitor reading #projects switches between KZ, RU, and EN without losing their scroll position or URL hash. In addition to Gemini's steps, I persisted the selected locale in localStorage so that reloading the page remembers the user's choice. I verified the implementation by inspecting the DOM in DevTools to confirm that document.documentElement.lang and <title> updated dynamically while #projects remained in the address bar.

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Gemini (Google LLM), version not provided |
| Date | Calendar date unavailable in the supplied material (prompt 16:25:10, response 16:25:21) |
| Context given (files, requirements, constraints) | Reported 12 local browser checks in Chrome and Edge and noted that the live InfinityFree domain still displayed an outdated build. |

### Prompt

```text
I put everything together following your recommendations and ran 12 local checks in Chrome and Edge. I tested language switching, preserving the #projects anchor, fallback language behavior on an invalid ?lang= parameter, closing the mobile menu with the Escape key, and ensuring there is no horizontal scrolling on mobile screens. Everything works cleanly locally, though the public InfinityFree domain is still showing the old version.
```

### Response

```text
Great job on the local tests—all key scenarios (including accessibility via Escape and responsiveness without horizontal overflow) are covered.
The fact that InfinityFree still displays the old version is due either to server-side caching or because the updated files haven't been uploaded to the htdocs directory yet. Once you upload the current index.html to the server, be sure to repeat the core checks on the live domain: switching kk/ru/en, preserving #projects, and verifying external GitHub links.
```

### Release verification

The released site was checked over HTTPS after the upload. The available evidence does not establish whether the earlier stale page came from browser caching, hosting caching, or a partial upload.

### My evaluation

I used Gemini's deployment checklist to verify why the live domain was out of sync and confirmed that the updated index.html needed to be uploaded to the htdocs folder on InfinityFree with cache cleared. The 12 local checks I executed in Chrome and Edge directly mapped to my acceptance criteria: zero horizontal overflow at mobile widths, keyboard accessibility via Escape, fallback to the default language on malformed ?lang= query strings, and consistent kk/ru/en rendering. After uploading the file to htdocs, I re-ran the core checks on the live URL.

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | Gemini (Google LLM), version not provided |
| Date | Calendar date unavailable in the supplied material |
| Context given (files, requirements, constraints) | Peer review feedback showing screenshots of the live site: empty projects container below the section subtitle, leftover JD placeholder initials in the hero block instead of ZD, and single-column whitespace in subjects. |

### Prompt

```text
A friend reviewed my live site and sent screenshots showing two visual bugs:
1. Under the "Projects" heading and subtitle ("Software projects and the technologies used to build them."), the project cards area is completely blank.
2. In the hero section on the right, there is a small placeholder "JD" instead of my initials "ZD" (Zhagypar Didar) shown in the top-left logo.
In my HTML, the project cards are rendered dynamically by a JS function renderProjects(lang) reading from the translations dictionary. Why would the cards fail to render on the live page while the heading renders fine?
```

### Response

```text
If the static heading and subtitle render properly via data-i18n attributes, but the dynamic cards container is empty, the issue is almost certainly in the array lookup or DOM target inside renderProjects(lang):

1. Key mismatch in the dictionary: Check whether your translation object stores project items under translations[lang].projects.items while renderProjects() tries to iterate over translations[lang].projectList (which returns undefined and exits or throws a TypeError before appending cards).
2. Container ID mismatch: Verify that the HTML container has the exact ID expected by document.getElementById('projects-grid') and isn't being wiped out when applyLanguage(lang) updates the parent section's textContent.
3. Leftover "JD" initials: Search your index.html for the hardcoded string "JD" inside the hero aside/badge element—it was likely missed when you updated the navbar logo to "ZD" because it wasn't bound to the dictionary.

Fix the array reference in renderProjects(), replace "JD" with "ZD" (or bind it to a dictionary key), and check the browser console for any uncaught TypeError.
```

### Release verification

The deployed code has static project cards with data-i18n bindings and no renderProjects() function. The live failure was reproduced, then corrected by adding default card text, preserving it for missing keys, and versioning asset URLs in c22beff. The exact cause of the original missing translations was not established.

### My evaluation

Gemini accurately diagnosed why the #projects section appeared blank in my friend's screenshot: when applyLanguage(lang) updated the section header, a mismatch between the dictionary key (projects.items) and the loop reference in renderProjects() caused the card container to remain empty, and textContent replacement on a parent wrapper had previously cleared child nodes. I fixed the dictionary key reference, isolated the heading <span> from the #projects-grid container, and replaced the hardcoded JD hero placeholder with ZD. I verified the fix in Chrome and Edge across all three languages (kk, ru, en) to confirm both the Library and Morning Digest cards rendered properly.

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | Gemini (Google LLM), version not provided |
| Date | Calendar date unavailable in the supplied material |
| Context given (files, requirements, constraints) | Single-file index.html containing inline translation strings, duplicated DOM queries, and inconsistent grid layout in the subjects section (Software Engineering card leaving empty space on the right). |

### Prompt

```text
Now that all cards render properly, my single-file index.html has grown messy. Language switching queries the DOM repeatedly, and if a key is missing in Kazakh (kk) or Russian (ru), it renders "undefined" on the page. Also, in the "Subjects" section, I currently have one main card ("Software Engineering") which leaves an awkward empty column on desktop. How can I refactor the i18n logic to safely fall back to English per key, and adjust the grid CSS cleanly?
```

### Response

```text
You can clean up both the translation resolver and the layout grid with two targeted refactors:

1. Safe key-level fallback helper: Instead of assuming every nested key exists in kk and ru, write a small resolver function getNestedTranslation(lang, keyPath) that looks up the key in translations[lang] first, and if undefined, automatically falls back to translations['en'] before returning the key path itself. That guarantees "undefined" never leaks into the UI.
2. Cache static i18n nodes once: On DOMContentLoaded, store document.querySelectorAll('[data-i18n]') in a constant array rather than re-querying the entire document on every language toggle.
3. Adaptive grid for Subjects: Use CSS Grid with grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)) on the subjects container so a single card expands cleanly or balances naturally without leaving a broken empty slot.
```

### Release verification

The shipped resolver falls back to Russian and keeps the default HTML text if neither lookup resolves. It queries bindings on each switch. The subject card was made full-width by removing its grid from the two-column rule, not by adding auto-fit.

### My evaluation

I applied all three refactoring improvements suggested by Gemini. Introducing getNestedTranslation(lang, keyPath) eliminated the risk of undefined strings appearing if a Kazakh or Russian translation key is temporarily missing, falling back gracefully to English. Caching the [data-i18n] elements on initial load simplified the language-switcher function and removed redundant DOM queries. I also updated the #subjects container CSS to use repeat(auto-fit, minmax(320px, 1fr)) so the Software Engineering card displays cleanly on desktop without awkward whitespace. I verified that all 12 acceptance tests still passed after refactoring.

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | Gemini (Google LLM), version not provided |
| Date | Calendar date unavailable in the supplied material |
| Context given (files, requirements, constraints) | Final pre-submission audit of index.html across kk, ru, and en locales, checking alignment between user scenarios, acceptance criteria, translations, and privacy requirements. |

### Prompt

```text
Please review my final portfolio setup against these acceptance criteria before I submit:
- User scenario 1: Visitor switches between KZ, RU, and EN from #projects without losing scroll/anchor position, and tab title + html lang update.
- User scenario 2: Visitor inspects real project status (Library OAuth live vs. Morning Digest in progress) and navigates to GitHub via Contact without exposing personal email/phone.
- Privacy & Accessibility: No tracking scripts, only localStorage for language, mobile menu closes on Escape, and no horizontal scroll.
Check my translation consistency across kk, ru, and en and point out any remaining edge cases.
```

### Response

```text
Your implementation aligns well with all stated user scenarios and acceptance criteria:

• Navigation & Locale State: Preserving window.location.hash while updating ?lang=, document.title, and document.documentElement.lang satisfies Scenario 1. Storing the locale in localStorage ensures state persistence across reloads.
• Project Honesty & Privacy: Separating the working GitHub OAuth feature in Library from the planned analytics/UI in Morning Digest directly fulfills Scenario 2. Linking solely to github.com/ZhagyparIIDidar and documenting localStorage usage in the Privacy statement meets strict zero-tracking criteria.
• Translation & Edge-Case Check:
  1. Ensure the Privacy statement and footer copyright ("© 2026 Zhagypar Didar") are also included in your kk, ru, and en dictionary keys rather than left hardcoded in English when switching to KZ or RU.
  2. Double-check the button label contrast and focus outlines (:focus-visible) when navigating via keyboard (Tab + Escape) so screen-reader and keyboard users have clear visual feedback.
```

### Release verification

The release already uses translated privacy and copyright entries. The local tests verified keyboard focus on the skip link, Escape returning focus to the mobile menu toggle, and the GitHub link attributes. This does not establish that every requirement has been met.

### My evaluation

During this final review, Gemini caught a translation gap I had overlooked: the Privacy statement block in the Contact section was still hardcoded in English even when the user switched the interface to KZ (kk) or RU (ru). Following this review note, I added full Kazakh and Russian translations for the privacy notice into the dictionary and verified that switching to KZ and RU translates every visible section on the page without exception. I also verified keyboard :focus-visible outlines on the language buttons and GitHub link, confirming that all requirements, user scenarios, and acceptance criteria were fully met prior to final submission.
