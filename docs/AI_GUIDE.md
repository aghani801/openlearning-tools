# AI companion guide

The five workflows are deliberately provider-neutral. They are instructions, not a bundled model, API integration, MCP server, or autonomous agent. No API keys, paid services or third-party runtime libraries are required by the portal. Your chosen AI provider may have its own access requirements and data policies.

## Use with any chat assistant

1. Open the [AI workbench](https://aghani801.github.io/openlearning-tools/ai.html), choose a workflow and copy its prompt or download its plain-text file.
2. Paste into Claude, ChatGPT, Gemini, Grok, or another assistant, then provide synthetic or explicitly approved redacted material.
3. Review the answer, import generated JSON or apply proposed edits in the companion utility. Re-run the relevant checks and verify the result manually.

Do not paste private client or learner material into third-party services without authorization. A prompt cannot guarantee a model follows instructions. Treat its output as untrusted, especially generated code and HTML.

## Native Agent Skills installation

Each folder in `skills/` contains a `SKILL.md` with standard name and description front matter, instructions and synthetic examples. Read the files before installing. From a trusted local copy of this repository, copy only the chosen skill folder to a workspace you control:

| Host | Project skill location | How to use |
| --- | --- | --- |
| Claude Code | `.claude/skills/<skill-name>/` | Start a session and invoke the named skill or ask for its task. |
| OpenAI Codex | `.agents/skills/<skill-name>/` | Start a session and select or request the skill. |
| Gemini CLI | `.gemini/skills/<skill-name>/` | Check `/skills list` and request the task. |
| ChatGPT, Claude, Gemini, Grok chat | No installation required | Paste the plain-text prompt or upload the skill text if supported. |

Consult current official documentation for installation and plan availability: [Agent Skills specification](https://agentskills.io/specification), [Claude Code skills](https://code.claude.com/docs/en/skills), [OpenAI skills](https://developers.openai.com/api/docs/guides/tools-skills), [OpenAI CLI skill installation paths](https://developers.openai.com/api/reference/cli), [Gemini CLI skills](https://geminicli.com/docs/cli/skills/).

Native skill invocation was not tested on these providers. Native Grok skill support is not claimed. The skills are plain text and do not execute scripts or request elevated permissions.

## Workflow boundaries

Keep analysis and generation separate from deterministic checks. Review AI-generated activities for factual accuracy and pedagogy, translation with a fluent reviewer, SCORM with the target LMS, accessibility with manual and assistive-technology testing, and xAPI against appropriate specifications. The companion utilities cover subsets only.

Do not let an agent submit, publish, modify, install dependencies or transmit user content without authorization. Do not treat AI output as compliance or security certification.
