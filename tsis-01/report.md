# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:** Жағыпар Дидар Қанатұлы
**Group:** CSCI-2208
**Date:** 2026-12-09

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | |
| Assistant (tool) | Codex for the adaptation. The original draft tool is unconfirmed. |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | HTML, CSS and vanilla JavaScript |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (kk), Russian (ru), English (en) |
| Hosting (InfinityFree, the subdomain) | InfinityFree, seddd.infinityfreeapp.com |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | |
| User goals | |
| Scope | |
| Constraints | |
| Risks | |
| Exclusions | |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | |
| FR-02 | |
| FR-03 | |
| FR-04 | |
| FR-05 | |
| FR-06 | |
| FR-07 | |
| FR-08 | |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | | |
| NFR-02 | | |
| NFR-03 | | |
| NFR-04 | | |
| NFR-05 | | |
| NFR-06 | | |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | |
| US-02 | |
| US-03 | |
| US-04 | |
| US-05 | |
| US-06 | |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | | | |
| AC-02 | US-02 | | | |
| AC-03 | US-03 | | | |
| AC-04 | US-04 | | | |
| AC-05 | US-05 | | | |
| AC-06 | US-06 | | | |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |

### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | | | | |
| CP2 Design | 2026-12-09 | 2991daa | | Saved desktop and mobile wireframes, component diagram and language sequence diagram. |
| CP3 Prototype | 2026-12-09 | 702eea2 | | Adapted the draft to Didar's portfolio and verified it locally. |
| CP4 Quality | 2026-12-09 | 0ab7ff7 | | Recorded local Chrome and Edge results and the draft submission status. |
| CP5 Launch | 2026-12-09 | c22beff | | Published the corrected candidate after the peer review and verified it over HTTPS. |

**Draft repository history**

The author supplied this Git log for the personal draft in `sandbox/sample_proj`. The exported folder has no Git metadata, so the dates and file contents at those commits could not be verified from the export.

| Draft commit | Recorded change |
| --- | --- |
| `2768d45` | Added repository guidance and the decision log. |
| `b7a174f` | Added design notes, wireframes and UML diagrams. |
| `2f431c9` | Added initial semantic HTML and local SVG assets. |
| `09635a4` | Added responsive CSS. |
| `65e7447` | Added the three translations and language switcher. |
| `d609949` | Added the mobile menu and active-section tracking. |
| `8551ec3` | Added QA tests, screenshots, drafts and AI evidence. |
| `6cf3c65` | Added draft submission artifacts and an audit. |
| `0bdefbd` | Filled commit and AI metadata in the draft report and PDF. |

---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

### 3.2 Personal details

**Decision:** `public`, `private` (behind real authentication) or `omitted`. At least one `omitted`.

| Detail | Decision | Why |
| --- | --- | --- |
| | | |
| | | |
| | | |
| | | |
| | | |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | | |
| Copyright | | |
| False claims | | |
| Bias in generated text | | |
| Account security | | |

### 3.4 Contact method

The contact section links to the public GitHub profile and exposes no phone number or email address.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
/
├── #home
├── #education
├── #subjects
├── #projects
├── #interests
├── #goals
└── #contact
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | design/wireframe-desktop.puml |
| Mobile | design/wireframe-mobile.puml |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | sequence | design/language-sequence.mmd |
| Structure | component | design/components.puml |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | A shared semantic HTML page with seven anchored sections and cards. |
| Navigation | Native fragment links, active-section tracking and a mobile menu. |
| Language switching | The controller reads translations from a JavaScript dictionary and updates text, labels and metadata in place. |
| Storage | localStorage stores only the language preference. A valid query parameter takes priority over storage. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

### 4.5 Reused components

A template, a CSS framework, an icon set, a font, a library. Write `none` in the first cell if there
is none.

| Component | Where it is used | Licence |
| --- | --- | --- |
| | | |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** Unverified. In the supplied draft log, `2f431c9` is the first HTML commit and `d609949` follows the responsive, language and mobile navigation work. The first working adaptation in the submission branch is `702eea2`.

The exact initial prompt:

```text
(paste here)
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Removed example-only sections, their translation entries, and the superseded hero asset. |
| Placeholder text | Replaced the supplied example's student profile and project cards with Didar's coursework and confirmed projects. |
| Fabricated claims | Removed example projects and biographical claims that could not be confirmed for Didar. |
| Exposed secrets | The assignment checker found no key-like strings in the deployable site. No Telegram credentials are included. |
| Unnecessary packages | The site has no runtime dependencies or package manifest. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Education | navigation | Білім | Образование | Education |
| Subjects | navigation | Пәндер | Предметы | Subjects |
| Projects | navigation | Жобалар | Проекты | Projects |
| Interests | navigation | Қызығушылықтар | Хобби и интересы | Interests |
| Goals | navigation | Мақсаттар | Цели | Goals |
| Contact | navigation | Байланыс | Контакты | Contact |
| Main project link | button | Жобаларды көру | Смотреть проекты | View projects |
| Document title | metadata | Жағыпар Дидар — Жеке портфолио | Жагипар Дидар — Персональное портфолио | Zhagypar Didar — Personal Portfolio |
| Technical project | content | Таңғы дайджест | Утренний дайджест | Morning digest |

The site has no form. Browser checks cover the supported-language whitelist and fallback for an invalid language value.

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | The controller updates text and uses history.replaceState on the language parameter while retaining the fragment. |
| `lang` attribute per language | The page sets document.documentElement.lang to kk, ru or en when applying translations. |
| UTF-8 and Kazakh letters checked on the deployed site | Verified Kazakh project titles and Cyrillic rendering on HTTPS. The three language screenshots are in evidence/. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | navigation | Resolve all fragment links | Every target exists | All fragments resolved | PASS | Chrome and Edge, local HTTP |
| T-02 | navigation | Open Projects from the desktop menu | Fragment and active link match | Both indicate Projects after scroll | PASS | Chrome and Edge, local HTTP |
| T-03 | language switching | Request kk, ru and en separately | Language and metadata match each locale | Three distinct titles and languages | PASS | Chrome and Edge, local HTTP |
| T-04 | language switching | Change language from the Subjects anchor | Same anchor, changed language in URL and storage | Anchor retained with en in query and storage | PASS | Chrome and Edge, local HTTP |
| T-05 | language switching | Load the same origin without the query parameter | Saved language selected | English loaded from localStorage | PASS | Chrome and Edge, local HTTP |
| T-06 | responsive layout | Measure widths 320, 375, 768, 960 and 1440 px | No horizontal overflow | Scroll width stayed within viewport at each width | PASS | Chrome and Edge, local HTTP |
| T-07 | accessibility | Open mobile menu and send Escape | Menu closes and returns focus | aria-expanded false with toggle focused | PASS | Chrome and Edge, local HTTP |
| T-08 | links | Inspect the GitHub contact anchor | Correct destination and new tab protections | Profile URL, target and both rel values matched | PASS | Chrome and Edge, local HTTP |
| T-09 | forms | Inspect contact controls | Site requests no personal data through a form | No form, input or textarea | PASS | Chrome and Edge, local HTTP |
| T-10 | accessibility | Press Tab on initial load | Skip link receives focus | Localised skip link focused | PASS | Chrome and Edge, local HTTP |
| T-11 | error handling | Load unsupported language after clearing saved preference | Fall back to Russian | ru became active | PASS | Chrome and Edge, local HTTP |
| T-12 | browser compatibility | Compare locale dictionaries and rendered bindings in both engines | All keys present across languages and browsers | Same key sets and complete DOM bindings in both browsers | PASS | Chrome and Edge, local HTTP |
| T-13 | deployed-site | Open the supplied InfinityFree URL over HTTPS and compare the page with the candidate | Updated portfolio is live | HTTPS loaded a previous version with example project cards | FAIL | InfinityFree, browser |
| T-14 | deployed-site | Reopen the updated release on HTTPS in kk, ru and en | Four populated project cards in every language and consistent ZD initials | All project titles appeared in each locale and the ZD monogram rendered | PASS | InfinityFree, browser |

### 7.3 Automated checks

| Tool | What it checked | Result |
| --- | --- | --- |
| Browser automation | Fragment navigation, language selection and fallback, responsive layout, keyboard interaction, contact and translation bindings | 12/12 for each browser on local HTTP |

```text
Chrome T-01 through T-12: all true; scroll widths 305, 360, 753, 945, 1425.
Edge T-01 through T-12: all true; scroll widths 305, 360, 753, 945, 1425.
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Peer reviewer (friend) | Reviewed the English desktop screenshot, navigation labels, Subjects, Projects and Contact | Praised the readability and privacy note. Flagged blank project cards, conflicting hero initials and a lone subject card in a two-column grid. | Added default project copy and versioned assets, matched the hero initials to ZD and let the subject card fill its row. Verified the release after uploading. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Active | The corrected release loaded over HTTPS and showed all four translated project cards. |
| Input validation | Language allowlist | T-11 exercises the unsupported language fallback. The site has no form or server endpoint. |
| Secret handling | Client bundle checked | W2 and W3 passed. No credentials or student identifier in the static bundle. |
| Authentication (`none`, or the threat model) | none | The public portfolio serves static files. The separate Library project is described as coursework. |
| Graceful failure | Language fallback and noscript notice | T-11 passes. Storage reads and writes handle browser exceptions. |
| Backup of source files | Git worktree | The corrected candidate is saved in commit c22beff and tagged tsis-01-release. |

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://seddd.infinityfreeapp.com/ |
| Final commit | c22beff |
| Release tag | tsis-01-release |
| Launch date | 2026-12-09 |
| Hosting limitations | Static assets on the free InfinityFree plan. Asset URLs were versioned when republishing so cached scripts would be refreshed. |
| Known limitations | Contact uses the GitHub profile. The independent review was based on screenshots and did not cover a physical phone. |

### 9.2 Checks on the deployed site

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | All four project headings appeared in Kazakh, Russian and English. |
| Every navigation path | PASS | All fragment links resolved to existing sections. The Projects deep link loaded over HTTPS. |
| Every asset (images, fonts, styles) | PASS | Verified deployed assets over FTPS and checked rendered stylesheet, favicon and JavaScript output in the browser. |
| Every form | PASS | Confirmed the expected zero forms. The Contact section links to the public GitHub profile. |
| Mobile layout | PASS | Live narrow viewport used the collapsed navigation without horizontal overflow. Phone widths down to 320 px were verified locally. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L1 | section 1 needs: vibe-coding platform |
| L2 | section 2.1: target audience, user goals, scope, constraints, risks, exclusions; 2.2: 0 FR, 8 needed; 2.2: 0 NFR, 6 needed |
| L3 | section 2.3: 0 stories, 6 needed |
| L4 | section 2.4: 3+ items with must / should / could and an iteration number, 2+ iterations (found 0 items, 0 iterations); 2.5: the date, the commit hash and what changed for CP1 |
| L5 | section 3.1: 5+ items, each with its source and owner and its licence or permission (found 0); 3.2: 5+ details as public / private / omitted, at least one omitted (found 0); 3.3: oversharing, copyright, false claims, bias, account security |
| L6 | section 4.4: 2+ decisions with the alternative and the trade-off (found 0); 4.5: each reused component with its licence, or none |
| L7 | section 5.1: the commit hash of the first output; 5.1: the exact initial prompt (30+ words) |
| L8 | section 6.1: no element of kind validation; 6.2: how i reviewed |
| L9 | section 7.1: no acceptance criteria in 2.3 to trace |
| L13 | section 8.1: requirements, repository map, constraints, relevant files; 8.2: the review prompt (15+ words); 8.3: 3 accepted, 1 corrected, 1 rejected with reasons and evidence (found 0 / 0 / 0) |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->

While adapting the initial draft, I decided to completely remove the template cards featuring someone else's work and replace them with my own projects: the Library web application and the morning digest service. This was necessary so that the portfolio reflected my actual development experience rather than placeholder content. After migrating the data with AI assistance, I personally double-checked every phrasing and technical detail by comparing the descriptions against my repository code. I was confident the cards truly represented my work once they included accurate names of implemented features, and the actual tech stack. The contact section links to my GitHub profile.
I paid special attention to honestly separating the current status of my projects from future plans. In the Library card, I clearly stated that GitHub OAuth login is already implemented and functional, whereas for the morning digest, I divided the description into two parts: the 24-hour message collection module is ready, while analytics and the web interface are still in development. This approach builds trust with visitors and recruiters because it immediately shows real progress without exaggeration. I verified these boundaries by proofreading the copy across all three languages and ensuring no planned module was described in the past tense as completed.
Working on trilingual support (kk, ru, en), I realized that website localization goes beyond translating visible strings—it is crucial to preserve the user's interaction context on the page. Instead of creating three separate HTML files, I chose to store all texts in a single dictionary and configured the script so that when switching languages, the visitor stays in their current section, such as #projects, while the browser simultaneously updates the tab title and the lang attribute on the html tag. This simplified markup maintenance and improved accessibility. I tested this mechanism in two browsers by switching languages from different page sections and checking the fallback language when entering an invalid ?lang= parameter.
I took personal responsibility for choosing the communication channel in the contact section: instead of a standard contact form or publishing my personal phone number and email, I decided to leave only a public link to my GitHub profile. The reason was to protect my personal data from spam and avoid connecting a server-side form handler for a static website. The trade-off is that visitors without a GitHub account may find it harder to message me quickly, though this channel is sufficient for showcasing code and professional communication. The local checks verified that the link points to my GitHub profile and is configured to open in a new tab.
Before deployment, I ran 12 local checks in Chrome and Edge, testing responsiveness without horizontal scrolling and closing the mobile menu with the Escape key, but noticed that the public InfinityFree address still showed the previous version of the site. Therefore, after uploading the updated HTML, CSS and JavaScript to the hosting server, I will repeat the language-switching and anchor-preservation checks on the live domain. As my next measurable step, I will open the published site on my smartphone, test every link, and ask a classmate without any hints to find the Library card and switch the interface language.
