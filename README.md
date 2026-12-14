# OpenLearning Tools

**An open-source, local-first toolkit for digital learning quality assurance, authoring, analytics and localization.**

[Open the central portal](https://aghani801.github.io/openlearning-tools/)  · [Getting started](docs/GETTING_STARTED.md) · [Machine-readable catalog](catalog.json)

![OpenLearning Tools ecosystem diagram](docs/ecosystem.svg)

## Purpose

Educators, instructional designers and smaller learning teams often need targeted utilities for recurring technical checks without a paid service or complex installation. This collection provides five independent browser-based applications. It is newly launched (v0.1.0); community adoption and external contribution metrics are not yet established.

## Applications

| Tool | Purpose | Live application | Source | Test evidence |
| --- | --- | --- | --- | --- |
| **OpenSCORM Toolkit** | Inspect ZIP packages and manifest references before LMS deployment. Find missing files and export structural findings. | [Launch](https://aghani801.github.io/open-scorm-toolkit/) | [Repository](https://github.com/aghani801/open-scorm-toolkit) | [6/6 passed](https://github.com/aghani801/open-scorm-toolkit/actions/runs/49203266126) |
| **LearnAccess** | Review HTML for common accessibility issues and calculate WCAG color contrast ratios. | [Launch](https://aghani801.github.io/open-elearning-accessibility/) | [Repository](https://github.com/aghani801/open-elearning-accessibility) | [5/5 passed](https://github.com/aghani801/open-elearning-accessibility/actions/runs/49205507429) |
| **OpenInteract** | Author quizzes, flashcards and matching practice, preview learner feedback and export portable activities. | [Launch](https://aghani801.github.io/open-learning-interactions/) | [Repository](https://github.com/aghani801/open-learning-interactions) | [9/9 passed](https://github.com/aghani801/open-learning-interactions/actions/runs/49205519179) |
| **OpenxAPI Lab** | Build and validate a subset of xAPI statements, detect duplicate IDs and explore synthetic learning events. | [Launch](https://aghani801.github.io/open-xapi-lab/) | [Repository](https://github.com/aghani801/open-xapi-lab) | [7/7 passed](https://github.com/aghani801/open-xapi-lab/actions/runs/49205513868) |
| **LearnLocalize** | Compare translation strings, preserve placeholders and review WebVTT subtitle timing. | [Launch](https://aghani801.github.io/open-elearning-localization/) | [Repository](https://github.com/aghani801/open-elearning-localization) | [8/8 passed](https://github.com/aghani801/open-elearning-localization/actions/runs/49205510891) |

All five linked applications have successful GitHub Pages deployment records: [OpenSCORM Toolkit](https://github.com/aghani801/open-scorm-toolkit/actions/runs/49203264993) · [LearnAccess](https://github.com/aghani801/open-elearning-accessibility/actions/runs/49207787565) · [OpenInteract](https://github.com/aghani801/open-learning-interactions/actions/runs/49207798893) · [OpenxAPI Lab](https://github.com/aghani801/open-xapi-lab/actions/runs/49207809938) · [LearnLocalize](https://github.com/aghani801/open-elearning-localization/actions/runs/49207819624). These are historical workflow results, not live uptime monitoring or independent browser or security certification.

## Central portal

The hub includes a searchable directory, category filtering, a downloadable JSON catalog and shared user and contributor documentation. All cards and links are available even when JavaScript is disabled. No application data is sent to the hub, and no runtime libraries or API keys are required.

To serve locally: run `python3 -m http.server 8000 --bind 127.0.0.1` in this repository, then open http://127.0.0.1:8000. Node.js 22+: `npm test` and `npm run check`.

## Shared principles

- Use synthetic samples and protect client information.
- Prefer accessible native controls and local processing.
- Document limitations and maintain regression tests.
- Separate structural or heuristic findings from official conformance claims.
- Never describe unverified community reach, security certifications or test results as facts.

## Contribute

Read [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), the [shared roadmap](ROADMAP.md) and the [MIT license](LICENSE). Report tool-specific issues in the corresponding repository. The hub and its associated projects are independent of LMS vendors and standards bodies.

## Verification

The linked application runs reported 35 passing unit tests in total. Hub tests are separate. See [verification records](docs/VERIFICATION.md) for exact scope and limitations.

## Interface previews

- [OpenSCORM Toolkit preview](docs/previews/open-scorm-toolkit.webp)
- [LearnAccess preview](docs/previews/open-elearning-accessibility.webp)
- [OpenInteract preview](docs/previews/open-learning-interactions.webp)
- [OpenxAPI Lab preview](docs/previews/open-xapi-lab.webp)
- [LearnLocalize preview](docs/previews/open-elearning-localization.webp)

## AI companion skills and prompts

[Open the AI companion workbench](https://aghani801.github.io/openlearning-tools/ai.html) · [Setup and usage guide](docs/AI_GUIDE.md)

Five reusable instruction-only Agent Skills and plain-text prompts support AI-assisted eLearning tasks. The browser workbench lets you select a workflow, copy its prompt or download the skill. No AI service is called from the site. Use Claude, ChatGPT, Gemini, Grok or another assistant manually, or install a compatible skill in an agent that supports the open Agent Skills format. Always use redacted or synthetic inputs and verify output in the appropriate tool.

| Skill | Companion application | Portable prompt |
| --- | --- | --- |
| [SCORM remediation](skills/scorm-review/SKILL.md) | [OpenSCORM Toolkit](https://aghani801.github.io/open-scorm-toolkit/) | [Prompt](prompts/scorm-review.txt) |
| [Accessibility remediation](skills/accessibility-review/SKILL.md) | [LearnAccess](https://aghani801.github.io/open-elearning-accessibility/) | [Prompt](prompts/accessibility-review.txt) |
| [Interactive activity authoring](skills/interaction-authoring/SKILL.md) | [OpenInteract](https://aghani801.github.io/open-learning-interactions/) | [Prompt](prompts/interaction-authoring.txt) |
| [Synthetic learning analytics](skills/xapi-analysis/SKILL.md) | [OpenxAPI Lab](https://aghani801.github.io/open-xapi-lab/) | [Prompt](prompts/xapi-analysis.txt) |
| [Multilingual localization QA](skills/localization-qa/SKILL.md) | [LearnLocalize](https://aghani801.github.io/open-elearning-localization/) | [Prompt](prompts/localization-qa.txt) |

Native installation is documented for Claude Code, Codex and Gemini CLI; availability depends on the host. Grok and regular chat interfaces can use the plain-text prompt. No provider affiliation or independently tested model compatibility is claimed.
