# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

Session ID supplied with the transcript: `log_portfolio_v3_gemini`. The transcript includes times but no calendar date or exact Gemini version.

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | Gemini (Google LLM), version not provided |
| Date | Calendar date not supplied (prompt 16:12:04, response 16:12:15) |
| Context given (files, requirements, constraints) | Starter HTML portfolio, actual project status, three locale codes and privacy constraints. |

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

<!-- Add your own evaluation of what you used, changed and verified. Write below this line -->

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | Gemini (Google LLM), version not provided |
| Date | Calendar date not supplied (prompt 16:18:40, response 16:18:52) |
| Context given (files, requirements, constraints) | Same draft plus the requirement to preserve the project anchor and update the page language and tab title. |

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

<!-- Add your own evaluation of what you used, changed and verified. Write below this line -->

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | Gemini (Google LLM), version not provided |
| Date | Calendar date not supplied (prompt 16:25:10, response 16:25:21) |
| Context given (files, requirements, constraints) | Reported local Chrome and Edge checks and the previous version visible on the public domain. |

### Prompt

```text
I put everything together following your recommendations and ran 12 local checks in Chrome and Edge. I tested language switching, preserving the #projects anchor, fallback language behavior on an invalid ?lang= parameter, closing the mobile menu with the Escape key, and ensuring there is no horizontal scrolling on mobile screens. Everything works cleanly locally, though the public InfinityFree domain is still showing the old version.
```

### Response

```text
Great job on the local tests—all key scenarios (including accessibility via Escape and responsiveness without horizontal overflow) are covered.
The fact that InfinityFree still displays the old version is due either to server-side caching or because the updated files haven't been uploaded to the htdocs directory yet. Once you upload the current index.html to the server, be sure to repeat the core checks on the live domain: switching kk/ru/en, preserving #projects, and verifying external GitHub links.
```

### My evaluation

<!-- Add your own evaluation of what you used, changed and verified. Write below this line -->

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->
