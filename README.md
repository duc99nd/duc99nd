# Hi, I'm Duc (Trinh Van Duc) 👋

**Senior Full-Stack Engineer · PHP/Laravel · React/Next.js · TypeScript · AWS Certified Solutions Architect**

I'm a full-stack engineer and team lead based in Hanoi, Vietnam, with 6+ years of experience building and operating production web applications.

I build e-commerce and recruitment platforms with PHP/Laravel, React, Next.js and TypeScript, and manage cloud infrastructure on AWS. I also build independent products, contribute to open source and use [AI coding agents](#how-i-work-with-ai) throughout development.

[![KitLocal](https://img.shields.io/badge/Flagship-kitlocal.dev-2548e0?style=flat-square)](https://kitlocal.dev)
[![SkillGuard](https://img.shields.io/badge/OSS%20Rust-skillguard-ea580c?style=flat-square&logo=rust)](https://github.com/duc99nd/skillguard)
[![Open Catalog](https://img.shields.io/badge/PRs%20Welcome-kitlocal--explore--data-16a34a?style=flat-square&logo=github)](https://github.com/duc99nd/kitlocal-explore-data)
[![OSS PRs](https://img.shields.io/badge/OSS-Pull%20Requests-0f766e?style=flat-square&logo=github)](https://github.com/pulls?q=is%3Apr+author%3Aduc99nd+-user%3Aduc99nd)
[![GitHub Sponsors](https://img.shields.io/badge/Sponsor-GitHub%20Sponsors-db2777?style=flat-square&logo=githubsponsors)](https://github.com/sponsors/duc99nd)
[![VietQR & Sponsor](https://img.shields.io/badge/Support-kitlocal.dev%2Fsponsor-1f41d8?style=flat-square)](https://kitlocal.dev/sponsor)

---

## How I work with AI

I use Cursor, Codex, Claude Code and ChatGPT from the first code review through the final commit.

1. **Review and plan.** I ask agents to trace how the existing code works, identify affected modules and propose a plan with acceptance criteria and test cases.
2. **Implement and test.** Once I approve the plan, agents make the changes, write unit and end-to-end tests, and run them automatically. They investigate failures, fix the code and rerun the checks.
3. **Review and commit.** I review the diff and test results against the acceptance criteria before the agent commits the approved changes.

I also build reusable Agent Skills, integrate MCP servers and run AI models in the browser with Transformers.js, WebGPU and WebAssembly.

## Technical skills

| Area | Technologies and practices |
| --- | --- |
| **AI-assisted development** | Cursor · Codex · Claude Code · ChatGPT · Gemini CLI · MCP · Agent Skills · Automated test execution |
| **Backend** | PHP · Laravel 5.x–12.x · CodeIgniter · Node.js · NestJS · Rust · REST APIs · Queues · Webhooks |
| **Frontend and mobile** | JavaScript · TypeScript · React · Next.js · Vue.js · Nuxt.js · Tailwind CSS · React Native · Expo |
| **Data** | MySQL · PostgreSQL · Redis · MongoDB · SQLite · Database design · SQL optimization |
| **Cloud and DevOps** | AWS (EC2, S3, SQS) · Docker · Kubernetes · Linux · Nginx · Apache · GitLab CI/CD · Cloudflare |
| **Quality** | Unit testing · End-to-end testing · Playwright · Vitest · Code review · Production monitoring |
| **Security** | Authentication and 2FA · Race condition analysis · CI hardening · Responsible disclosure |

---

## 🚀 Flagship Project — [KitLocal](https://kitlocal.dev)

> **Free, privacy-first developer & everyday tools that run right in your browser.**

- **570+ live tools** across 20 categories and **14 languages** — including **490+ tools running 100% locally in your browser** (WebAssembly, WebGPU & on-device AI; zero sign-up, zero file uploads for local tools).
- **Explore Hub ([kitlocal.dev/explore](https://kitlocal.dev/explore)):** **569 curated AI resources** (MCP servers, Agent Skills, prompts, AI coding tools, libraries, templates, workflows) and **343 indexed Agent Skills**, refreshed automatically every day.
- **Built for speed & craft:** Next.js 16, React 19, TypeScript, Tailwind CSS, PWA desktop file handling, and edge caching on Cloudflare.

---

## 🛠️ Live Products I Built

| Product | What it does | Tech & Focus |
| --- | --- | --- |
| [**KitLocal**](https://kitlocal.dev) *(Flagship)* | 570+ free, privacy-first browser tools (code, data, PDF, media, DNS/SSL, local AI) + curated AI Explore Hub across 14 locales. | Next.js · React · TypeScript · WASM · WebGPU · PWA · Cloudflare |
| [**LumoResume**](https://lumoresume.com) | Free, local-first ATS resume builder with 520+ templates & samples across 40 industries — no sign-up, watermark-free PDF export. | Next.js · React · TypeScript · Tailwind CSS · Local-first PDF |
| [**CanChi**](https://canchi.vn) | Vietnamese Lunar Calendar (`UTC+7`), Zodiac, compatibility, Tử Vi Đẩu Số, Tứ Trụ (Bát Tự), and I Ching with transparent traditional rules. | Modern Web · TypeScript · Deterministic Calendar Engine |
| [**Nguon Viec Xanh**](https://nguonviecxanh.vn) | Free recruitment platform connecting factory & industrial-park workers across Northern Vietnam with verified employers — transparent pay, no CV required. | Node.js · NestJS · Next.js · TypeScript · PostgreSQL · Redis · Cloudflare |

---

## 🌱 Grow English

I built two bilingual learning demos for Vietnamese speakers. Both run locally with sample content.

| Source code | What to try | Stack |
| --- | --- | --- |
| [**Grow English Web**](https://github.com/duc99nd/grow-english-web) | Reveal a word’s Vietnamese translation, then search grammar topics by title or filter them by level. The web and API suites include 140 automated tests. | Next.js · NestJS · TypeScript · Prisma · PostgreSQL · Redis |
| [**Grow English Mobile**](https://github.com/duc99nd/grow-english-mobile) | Explore lesson categories and sample progress charts in a mobile prototype. Switch between English and Vietnamese in Settings and reopen the app to see your saved preference. | React Native · Expo · TypeScript · i18next · AsyncStorage |

[Read the architecture case study and roadmap](https://github.com/duc99nd/english-learning-case-study)

---

## 🌍 Open-Source Projects & Community Resources (PRs Welcome!)

- **[`duc99nd/skillguard`](https://github.com/duc99nd/skillguard)** *(Rust · MIT)* — Fast, offline static security scanner for AI Agent Skills (`SKILL.md`, `AGENTS.md`, `CLAUDE.md`) and MCP server configs (`mcp.json`).
  - 28 built-in rules (`SG-001` – `SG-028`) covering invisible Unicode smuggling, prompt injection, credential exfiltration, unsafe remote execution, and MCP misconfigurations — with automatic secret redaction, SARIF 2.1.0 output, and a ready-to-use GitHub Action.
- **[`duc99nd/kitlocal-explore-data`](https://github.com/duc99nd/kitlocal-explore-data)** — The open, daily-synced dataset behind [kitlocal.dev/explore](https://kitlocal.dev/explore).
  - Have a great **MCP server**, **Agent Skill**, **prompt**, **coding workflow**, or **AI library**? Open a PR to add a YAML entry or skill source — merged PRs are verified with SHA-256 checksums and published automatically to KitLocal Explore.

---

## 🔐 Open-Source & Security Contributions

Alongside maintaining my own privacy-first products, I spend dedicated time auditing and fixing bugs in TypeScript, Next.js, authentication, and AI/MCP open-source projects — focusing on **auth/2FA state integrity**, **race conditions**, **CI/workflow hardening**, and **responsible vulnerability disclosure** (GHSA / `SECURITY.md`).

- **Live external PR feed:** [All Pull Requests by `@duc99nd`](https://github.com/pulls?q=is%3Apr+author%3Aduc99nd+-user%3Aduc99nd)

| Project | Contribution | Area | Status |
| --- | --- | --- | --- |
| [`better-auth/better-auth`](https://github.com/better-auth/better-auth/pull/13491) | Consume 2FA sign-in challenge before spending a single-use backup code ([`#13476`](https://github.com/better-auth/better-auth/issues/13476)) | 2FA / Auth State Integrity | Open (In review) |

*(Security vulnerabilities are always reported privately through each project's `SECURITY.md` or GitHub Security Advisories and are only listed here after a fix is published.)*

---

---

## 💖 Sponsor & Support

Everything on [**KitLocal**](https://kitlocal.dev), [**LumoResume**](https://lumoresume.com), and [**CanChi**](https://canchi.vn) is free to use without paywalls or invasive ad trackers. Sponsorships directly fund server/CDN infrastructure, maintenance of open developer catalogs like [`kitlocal-explore-data`](https://github.com/duc99nd/kitlocal-explore-data), and weekly open-source security & bug-fix work.

- **GitHub Sponsors (Global · 0% fees for individual sponsors):** [github.com/sponsors/duc99nd](https://github.com/sponsors/duc99nd)
- **Sponsor KitLocal (GitHub Sponsors & instant Vietnam VietQR):** [kitlocal.dev/sponsor](https://kitlocal.dev/sponsor)
- **Company Sponsorships (static, privacy-first developer placements):** [kitlocal.dev/advertise](https://kitlocal.dev/advertise)
- **Contribute open AI resources (PRs / issues):** [duc99nd/kitlocal-explore-data](https://github.com/duc99nd/kitlocal-explore-data)
- **Direct inquiries & collaborations:** `contact@kitlocal.dev` · [duc99nd.github.io](https://duc99nd.github.io/)
