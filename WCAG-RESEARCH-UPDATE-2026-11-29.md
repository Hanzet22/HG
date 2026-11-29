# WCAG research update — 2026-11-29

**Repository:** `Hanzet22/HG`  
**Branch:** `portfolio-setup`  
**Scope:** Direct web-interface evidence for cognitive accessibility, CVD-aware charts and display modes, plus practical WCAG 2.2 mapping.  
**Evidence boundary:** This is an engineering research synthesis, not medical advice, diagnosis, treatment, or a WCAG conformance certification.

## 1. Direct cognitive-accessibility evidence

### Savolainen & Kujala (2024): online symptom checkers
[Testing Two Online Symptom Checkers With Vulnerable Groups](https://doi.org/10.2196/45275), *JMIR Human Factors*. A qualitative usability study tested two Finnish public-primary-care symptom checkers with 13 participants: four older adults (75–79), four people with mild intellectual disability, and five non-native Finnish speakers. Each participant tested both services using standardized hypothetical symptom vignettes. The researchers used think-aloud, observation, questionnaires and interviews and identified 65 usability problems. Recurring problems involved complex terminology, unclear answer choices, too much text, long lists, and unclear input or navigation. There was no clear overall preference for either service.  
**HG implication:** keep labels specific and understandable, avoid dense blocks and oversized choice lists, show clear focus/next steps, and test task completion with people who use the interface. This is health-service evidence, not a portfolio usability trial.

### Dam et al. (2023): web prototype co-designed with people with intellectual disabilities
[Bridging the gap in healthcare](https://doi.org/10.3389/fpubh.2023.1194892), *Frontiers in Public Health*. Two focus groups included 20 adults with mild-to-moderate intellectual disabilities recruited from one sheltered-workshop facility. Participants helped select topics and review comprehension of written/pictorial content and prototype usability. The prototype used easy-to-read text, pictures, familiar navigation symbols, home/search controls and font-size controls. The authors describe feasibility, not a controlled improvement in knowledge or health outcomes.  
**HG implication:** involve users directly when deciding whether labels, instructions and imagery are understandable; avoid assuming a designer's “simple” layout is automatically simple to navigate.

### Raymaker et al. (2019): AASPIRE autistic web accessibility guidelines
[Development of the AASPIRE Web Accessibility Guidelines for Autistic Web Users](https://doi.org/10.1089/aut.2018.0020), *Autism in Adulthood*. The alpha-site usability study included eight people (three autistic adults, three supporters and two primary-care providers). All completed tasks, but the team found navigation and default-page problems and revised the interface. A later evaluation is described as having 170 participants; however, the participation counts printed in the table (123 independent, 18 with support and 34 proxy) sum to 175. Preserve this source-level discrepancy rather than silently reconciling it. The paper reports high perceived ease-of-use and ease-of-understanding ratings, but proxy participation is not equivalent to 170 independent autistic-user evaluations.  
**HG implication:** keep navigation consistent, make headings and labels explicit, avoid hiding important functions in dropdowns, use concrete wording/examples, and distinguish direct user participation from proxy feedback.

### Reen et al. (2019): adolescent health-information websites
[Usability of Health Information Websites Designed for Adolescents](https://doi.org/10.2196/11584), *Journal of Medical Internet Research*. The systematic review included 25 studies, 25 health-information website evaluations and 2,621 participants aged 11–25 (the included age range extended beyond 13–17). Recurring barriers included continuous text, clutter, slow loading and difficult login/navigation. Adolescents often valued interactive and multimedia content and peer stories, but preferences varied. The review used narrative synthesis and did not assess medical-content accuracy.  
**HG implication:** chunk long content, keep navigation and loading predictable, and make multimedia optional and controllable. Do not assume a portfolio needs games, social features or autoplay media just because some adolescent health-site users preferred them.

### Kous & Polančič (2019): user-controlled website adjustments for dyslexia
[Empirical Insights of Individual Website Adjustments for People with Dyslexia](https://doi.org/10.3390/s19102235), *Sensors*. Six adults with medically confirmed dyslexia compared a default website with one allowing changes to font size, font type and text/background colors. Average task success was 81% in both versions; mean task time was 47.31 seconds default versus 54.52 seconds customized. Mean satisfaction (SUS) was 54 default versus 62 customized; all six reported a better experience with the customized version, but their chosen settings varied.  
**HG implication:** user-controlled text/display settings can support preference and satisfaction, but do not claim that one font or palette improves performance for everyone. The sample is very small and the tested settings limited.

### Alonso-Virgós et al. (2026): web usability testing with adolescents with ADHD
[Exploring Web Accessibility and Usability for Users with ADHD](https://doi.org/10.9781/ijimai.2026.3563), *International Journal of Interactive Multimedia and Artificial Intelligence*. The paper reports testing 26 adolescents aged 14–16 with combined ADHD using prototype websites and tasks covering multimedia, sound, backgrounds, terminology, links, timers and iconography. The PDF reports average task times, but does not report inferential tests, p-values or confidence intervals. Some “temporal gain” descriptions contradict the reported condition labels or times; several design factors were bundled, some participants did not complete every test, and recruitment/diagnostic procedures are not adequately described.  
**HG implication:** treat the results as exploratory, task-specific evidence only. Clear definitions, spelling out unfamiliar terms, visible links and restrained backgrounds are sensible hypotheses to test—not universal ADHD design rules.

### Alzahrani et al. (2022): irrelevant animation during ordinary web tasks
[Impact of Animated Objects on Autistic and Non-autistic Users](https://doi.org/10.1145/3510458.3513007), *ICSE-SEIS 2022*. This is direct web-task HCI evidence, not a clinical visual-motion trial. Participants completed six ordinary website tasks with or without an irrelevant rotating logo/image. Of 50 people who completed pre-screening, 38 consented (26 non-autistic and 12 autistic); one autistic participant withdrew because rotating images caused significant medical problems, and one non-autistic participant was excluded from group comparisons after screening. The final autistic comparison group was small and consisted of speaking participants diagnosed at support level 1. Across pooled tasks, mean duration was 146.82 seconds with animation versus 107.13 seconds without it (reported p=.001); completion was 0.97 vs 0.99 (reported p=.04), while error count differences were not significant. The reading task showed a particularly large duration difference (280.57 vs 163.42 seconds, p<.001). The authors report inconsistent non-autistic duration values between prose and table, and no significant differences between animation speed/size variants. This supports removing irrelevant decorative rotation and avoiding non-essential moving objects; it does not prove that every purposeful animation or all website motion is harmful.

### Karreman et al. (2007): easy-to-read content on a website
[Accessible Website Content Guidelines for Users with Intellectual Disabilities](https://doi.org/10.1111/J.1468-3148.2006.00353.X). A 2×2 study compared adapted and non-adapted versions of one Dutch care-provider website with 40 experienced computer users: 20 people with intellectual disabilities who could read to some extent and 20 without identified intellectual disabilities. The adapted text used everyday words, short sentences, practical examples and consistent wording. The intellectual-disability group answered more questions correctly on the adapted site (9.25 vs 6.90 out of 14), including better inference scores, but reading time did not improve and assistance was not reduced. The control group’s effectiveness was not reduced. Small sample, one website, and exclusion of people unable to read limit generalization.

### Wessel et al. (2021): dyslexia-friendly website search
[WCAG and Dyslexia — Improving the Search Function of Websites for Users With Dyslexia](https://doi.org/10.1145/3473856.3473867). An online preference study included 102 participants (31 with dyslexia, 71 without) and compared mock-ups of search interfaces, not live search performance. Both groups preferred autocomplete, spelling-tolerant search, an indicator that a query had been corrected, a search-term summary, and avoiding all-caps. Wider line spacing was not significantly preferred by the dyslexic group and was disliked by the comparison group, supporting optional rather than forced spacing changes. Treat these as stated preferences requiring live-site validation, not proven performance gains.

### Petrie & Mahtar (2019): menu organization and dyslexia
[Effects of Menu Organization and Visibility on Web Navigation for People with Dyslexia](https://doi.org/10.1007/978-3-030-29381-9_8). An eye-tracking study compared 32 dyslexic and 32 non-dyslexic participants navigating one tourism website. Unified top-level menus reduced scanpaths and revisits compared with fragmented menus, although menu organization did not significantly change task performance. Menu visibility (always visible versus hover-revealed) showed no general performance advantage. One website and a student-heavy sample limit transferability.

## 2. CVD, charts and display-mode evidence

### Alcaraz-Martínez et al. (2024/2025): accessible web charts
[Enhancing statistical chart accessibility for people with low vision](https://doi.org/10.1007/s10209-024-01111-4), *Universal Access in the Information Society*. A moderated remote test compared accessible and default versions of horizontal bar, stacked-bar and line charts with 12 people with varied low-vision profiles; four participants had CVD, alongside other overlapping visual conditions. The accessible charts included keyboard navigation, screen-reader support, patterns, focus indication, long descriptions and a data table. Participants preferred the accessible version in 86.11% of chart comparisons and generally rated it easier; time and task-completion results varied by chart type. The study did not report separate results for the four CVD participants, so it is mixed low-vision evidence, not a CVD-only effect estimate.  
**HG implication if charts are added later:** provide a data-table equivalent; use labels and patterns as well as color; keep legends visible; ensure tooltips do not obscure data and can be dismissed; use scalable/vector output; preserve labels and focus at zoom; and support keyboard navigation.

### Andrew & Tigwell (2025): alternative color modes
[Understanding the Experiences of People With and Without Vision Impairments When Using Mobile User Interface Alternative Color Modes](https://doi.org/10.1145/3743704), *Proceedings of the ACM on Human-Computer Interaction*. Interviews with 29 mobile users (13 with vision impairments and 16 without) found that flexibility and choice mattered. Dark mode and high contrast were not universally suitable; some participants described glare or discomfort with high-contrast displays, while others benefited from them. This was a small qualitative interview study, not an experimental comparison or clinical assessment.  
**HG implication:** retain user choice and consistent theme application; do not label one mode as universally accessible or infer user needs from a diagnosis.

### Geddes, Flatla & Connelly (2023): limitations of global recoloring
[30 Years of Solving the Wrong Problem](https://doi.org/10.1145/3597638.3608407), *ASSETS '23*. The work analyzed 235 Reddit posts/1,442 comments and conducted a qualitative study with 21 people with CVD using Windows full-screen color filters. Fifteen of 21 participants used filters in ways other than keeping one filter always on. Filters could help distinguish some colors but also disrupt familiar color names and lightness cues.  
**HG implication:** do not add a global hue filter as a supposed CVD correction. Keep display support optional and reversible, preserve familiar non-color cues, and test targeted interface components with CVD users.

### Geddes et al. (2025): CVD design resource scoping review
[Designing for Colour Vision Deficiency](https://doi.org/10.1145/3663547.3746370), *ASSETS '25*. The scoping review included 113 academic papers: 46 tool papers, 55 guideline papers and 12 simulation-algorithm papers. Only five of the 46 tool papers and 13 of the 55 guideline papers included people with CVD in their evaluations. Simulation and contrast-checking tools were more common than tools that generate accessible palettes or explain how to fix a color problem. The authors support redundant encoding, while warning that symbols should communicate meaning rather than merely replace a color with an arbitrary icon.  
**HG implication:** combine color with direct text labels, shapes or patterns; use simulation only as one diagnostic aid; evaluate actual UI tasks with CVD users.

## 3. WCAG 2.2 and COGA mapping

| Engineering practice | Relevant WCAG 2.2 criteria | Supplemental W3C COGA direction |
|---|---|---|
| Don't rely on color alone for status, links, charts or categories | 1.4.1 Use of Color (A); 1.4.3 Contrast (Minimum) (AA); 1.4.11 Non-text Contrast (AA) | Make information and controls clear; use meaningful, redundant cues |
| Clear headings, link labels, consistent navigation and identifiable controls | 2.4.6 Headings and Labels (AA); 2.4.5 Multiple Ways (AA); 3.2.3 Consistent Navigation (AA); 3.2.4 Consistent Identification (AA); 3.2.6 Consistent Help (A) | Use a familiar hierarchy; make page purpose and each step clear |
| Labels, instructions, and actionable error messages | 3.3.1 Error Identification (A); 3.3.2 Labels or Instructions (A); 3.3.3 Error Suggestion (AA) | Use clear visible labels and step-by-step instructions; make errors easy to correct |
| Readable text, zoom, spacing and reflow | 1.4.3 Contrast (AA); 1.4.4 Resize Text (AA); 1.4.10 Reflow (AA); 1.4.12 Text Spacing (AA) | Support personalization, clear language and adequate whitespace |
| Keyboard access, visible focus and non-drag alternatives | 2.1.1 Keyboard (A); 2.4.7 Focus Visible (AA); 2.5.7 Dragging Movements (AA); 2.5.8 Target Size (Minimum) (AA) | Clearly identify controls and how to use them |
| Accessible images and prerecorded media | 1.1.1 Non-text Content (A); 1.2.2 Captions (Prerecorded) (A); 1.2.3 Audio Description or Media Alternative (Prerecorded) (A) | Offer understandable alternatives and structure media clearly |

**Important distinctions:**
- WCAG 2.2 success criteria are normative; COGA is supplemental guidance and is not itself a WCAG conformance checklist.
- WCAG 3.1.5 Reading Level is Level AAA, not A or AA.
- A WCAG luminance contrast pass does not prove that every color pair is distinguishable to every person with CVD.
- User-controlled dark/high-contrast modes are not substitutes for baseline WCAG contrast and non-color cues.
- The research does not support one universal setting for autism, ADHD, dyslexia, intellectual disability, CVD or low vision.

W3C sources: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [COGA usable content](https://www.w3.org/TR/coga-usable/), [COGA design guide](https://www.w3.org/TR/coga-usable/design_guide.html).

## 4. Implications for the current HG implementation

- The current P00–P09 display-support panel remains preference-based; P01–P06 are not clinical correction profiles and do not apply global hue transformations. This is consistent with the evidence against blanket recoloring.
- Keep status labels and shape cues; preserve underlined inline links.
- Keep theme and display adjustments user-controlled and consistent across all interface elements.
- The current portfolio source tree does not contain a dedicated data-visualization/chart component; chart-specific implementation is a future requirement if charts are introduced, not a claim about existing functionality.
- The Astro portfolio's page-entry/reveal animations are one-shot and have reduced-motion overrides; the shared runtime listens for live system preference changes and stops in-flight GSAP motion.
- The Next companion's basic entrance effects are one-shot. Its more intensive, repeating Advanced FX pack is opt-in and off by default; the final `prefers-reduced-motion: reduce` rule disables all CSS animations and minimizes transitions regardless of the toggle.
- Added `scripts/audit-motion-accessibility.mjs` and `npm run check:motion`; CI now verifies Astro live reduced-motion handling, known page/dialog overrides, Next reduced-motion overrides, and opt-in Advanced FX.
- The media source inventory is separate: markup checks do not replace inspection of actual audio and video content.

## 5. Research method and limitations

- Exa and Parallel were used for discovery and cross-checking.
- Firecrawl's scholarly index and Alexandria life-sciences literature providers were used earlier in this session for paper discovery and PubMed/Europe PMC records. A subsequent additional Firecrawl request was blocked before any provider ran because the connected account had exhausted its credits.
- Undermind full-text PDF reads were used for Sav24, Dam23, Ray19b, Kou19, Ree18, Alo26, Alc24, Ged23b and Ged25. Study details and limitations above were checked against their methods/results passages.
- PubMed and Europe PMC broad searches produced irrelevant records as well as relevant studies; exact titles/DOIs and abstracts were used to qualify the retained papers. Database hit counts are not counts of relevant studies.
- Clinical visual-motion and photosensitivity evidence remains separate from direct website usability evidence; it should not be used to invent website motion or flashing thresholds.

## 6. Next engineering validation

1. Manually test the P00–P09 dialog with keyboard, screen readers, browser zoom and forced-colors mode.
2. Conduct task-based checks of navigation, labels, display settings and error recovery with people who choose to participate.
3. If charts are added, build an accessible chart/data-table pattern before adding visualizations to project pages.
4. Inspect all five unique error-page MP4 files for meaningful audio, captions/transcripts and frame flashing at the largest display size.
5. Record real-user feedback without collecting diagnoses or medical histories unless strictly necessary and explicitly consented to.
