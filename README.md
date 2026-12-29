<p align="center">
  <img src="docs/images/panel-en.png" width="330" alt="The 润色 mode panel: Check, Polish, Draft">
  <img src="docs/images/panel-zh.png" width="330" alt="The same panel in Chinese: 检查、润色、起草">
</p>

<h3 align="center">润色</h3>

<p align="center">
  <b>Natural writing. Faithful meaning.</b><br>
  <sub>An agent skill and DeepSeek Harness plugin for academic and professional writing</sub>
</p>

<p align="center">
  <a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2ea44f?style=flat-square"></a>
  <img alt="English, Chinese, Japanese" src="https://img.shields.io/badge/EN%20%C2%B7%20%E4%B8%AD%20%C2%B7%20%E6%97%A5-555?style=flat-square">
</p>

<p align="center">
  <a href="README.md">English</a> ·
  <a href="README.zh-CN.md">中文</a> ·
  <a href="README.ja.md">日本語</a>
</p>

---

## Overview

**润色** strips out the mechanical phrasing that makes prose read like a template—empty lead-ins, stacked hedges, and defensive self-justification—without altering the underlying claims. Facts, numbers, citations, methods, and limitations stay intact, and the voice remains yours.

- **Best for**: Checking, lightly polishing, or drafting academic papers, technical docs, research notes, and professional emails.
- **What it never does**: It will not invent facts beyond your notes or rewrite passages that already read naturally.

> **Before:** For clarity, it should be mentioned that the device supports two USB ports.
>
> **After:** The device supports two USB ports.

## Three modes

| Mode | Label | Output |
| :-- | :-- | :-- |
| `audit` | **Check** | Diagnostic findings and suggestions only; source files are never modified. When asked about submission readiness, adds a verdict and any unresolved issues. |
| `revise` | **Polish** | Edited prose within the requested scope, preserving all facts, data, and citations. |
| `compose` | **Draft** | A clean draft built strictly from the notes and evidence you provide. |

Light editing is the default; ask for a deeper rewrite when needed. The skill matches the language of the source text and leaves clear, well-written passages alone.

```text
Use 润色 to check this.
Use 润色 to polish it.
Use 润色 to draft from these notes.
```

Two markers enforce factual accountability:
- `[EVIDENCE GAP]` — flags an unsupported claim and blocks `ready` until the missing source or data is supplied.
- `[INTERPRETATION FLAG]` — marks an ambiguous point that requires author confirmation.

## In the composer

The DSH plugin adds a ⭐ **润色** button to the composer toolbar. Selecting a mode prepends the matching instruction to your current draft in the active UI language (English, Chinese, or Japanese) while keeping everything you have already typed.

Insertion supports standard undo. If a draft contains file or command references that an older DSH version cannot preserve during text insertion, the plugin skips insertion rather than flattening those references into plain text.

## Install

### DeepSeek Harness

This plugin installs directly from the GitHub repository [lm317379829/NoAi](https://github.com/lm317379829/NoAi). Replace `<profile>` with your profile name (usually `desktop` on Desktop) and `<commit>` with the repository's current full 40-character commit SHA (shown on the repository's commit page, or from `git ls-remote https://github.com/lm317379829/NoAi.git HEAD`):

```bash
dsh plugin --profile <profile> add "github:lm317379829/NoAi#<commit>"
```

Pinning to a full commit enables update checks in the Plugin Market (dshmarket): once installed, the Installed list compares the pinned commit with the repository and offers a one-click update when a new version is published. The check compares `version` in `package.json`, so bump it whenever you publish changes.

The plugin registers its own skill provider, making the skill available across all sessions in that profile without modifying your project, custom, or user skill directories.

DSH registers the skill under the identifier `runse` (DSH requires lower-case ASCII skill names). The interface title, composer button, and inserted prompts all use 润色; the prompts also name `runse` so the skill is invoked reliably.

### Skill only (without the DSH plugin)

Copy this package's `skills/runse/` directory into your DSH project's `.agents/skills/`.

### Other agents

Copy `skills/runse/` into the target agent's skills directory. `skills/runse/AGENTS.example.md` shows how to reference the skill in project conventions.

## Local verification scripts

Two zero-dependency Python 3.9+ scripts run locally from the package root:

```bash
python3 skills/runse/scripts/audit_prose.py draft.md --lang auto
python3 skills/runse/scripts/compare_anchors.py before.md after.md --format json
```

- `audit_prose.py` scans drafts for template phrasing, unresolved evidence markers, and structural issues.
- `compare_anchors.py` checks that numbers, units, dates, and citations remain unchanged between revisions.

Both scripts run entirely offline. Treat their output as review prompts rather than mechanical rules: unclosed comments or code fences trigger warnings, and `--strict` exits with code `1` when unresolved evidence markers or unclosed markup are present.

## License

[MIT](LICENSE) · Skill v1.0 · DSH plugin v1.3.1 · by [01NGVI-QINGYI](https://github.com/01NGVI-QINGYI)

Built for clear, faithful writing—not AI-detector evasion. Full editorial rules are in [SKILL.md](skills/runse/SKILL.md).
