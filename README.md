<a href="https://duc99nd.github.io/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/banner-dark.svg">
    <img src="./assets/banner.svg" width="100%" alt="Trinh Van Duc, written in contribution squares while a snake runs around the name">
  </picture>
</a>

### Senior full-stack engineer in Hanoi. I build web products and keep them running.

More than six years of production work as an engineer and team lead: e-commerce and recruitment platforms with PHP/Laravel, React, Next.js and TypeScript, on AWS. Four products of my own are live, and I fix sign-in bugs in open-source auth libraries.

[Website](https://duc99nd.github.io/) · [LinkedIn](https://www.linkedin.com/in/duc99vn/) · [contact@kitlocal.dev](mailto:contact@kitlocal.dev) · [AWS Certified Solutions Architect – Associate](https://www.credly.com/badges/12301ae8-1491-4b45-b3ad-bfdedc1cbca1/public_url)

<a href="https://duc99nd.github.io/#top">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/duc99nd/duc99nd/output/snake-dark.svg">
    <img src="https://raw.githubusercontent.com/duc99nd/duc99nd/output/snake.svg" width="100%" alt="A snake eating the squares of my GitHub contribution calendar">
  </picture>
</a>

**This snake eats my last year on GitHub. [On my website you can steer it.](https://duc99nd.github.io/#top)**

## Live products

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://kitlocal.dev"><img src="https://duc99nd.github.io/assets/kitlocal.webp" alt="KitLocal home page"></a>
      <h3><a href="https://kitlocal.dev">KitLocal</a></h3>
      581 free tools for developers and everyday files. 480 run entirely in the browser, so files never leave the device. 14 languages.<br><br>
      <sub>Next.js 16, React 19, TypeScript, WebAssembly, WebGPU, Cloudflare</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://lumoresume.com"><img src="https://duc99nd.github.io/assets/lumoresume.webp" alt="LumoResume home page"></a>
      <h3><a href="https://lumoresume.com">LumoResume</a></h3>
      A resume builder with 802 templates for 43 industries. No account, no watermark, and drafts stay in the browser.<br><br>
      <sub>Next.js, React, TypeScript, Tailwind CSS</sub>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <a href="https://canchi.vn"><img src="https://duc99nd.github.io/assets/canchi.webp" alt="CanChi home page"></a>
      <h3><a href="https://canchi.vn">CanChi</a></h3>
      The Vietnamese lunar calendar, zodiac and Tử Vi charts. Every result names the traditional rule behind it.<br><br>
      <sub>TypeScript, deterministic calendar engine</sub>
    </td>
    <td valign="top">
      <a href="https://nguonviecxanh.vn"><img src="https://duc99nd.github.io/assets/nguonviecxanh.webp" alt="Nguồn Việc Xanh home page"></a>
      <h3><a href="https://nguonviecxanh.vn">Nguồn Việc Xanh</a></h3>
      Factory jobs in Northern Vietnam. Workers see the pay and apply without a CV. <a href="https://github.com/duc99nd/nguonviecxanh-case-study">Case study</a><br><br>
      <sub>NestJS, Next.js, PostgreSQL, Redis, Cloudflare</sub>
    </td>
  </tr>
</table>

## DomainPilot AI: an assistant that asks before it acts

<a href="https://duc99nd.github.io/#domainpilot-ai"><img src="https://duc99nd.github.io/assets/domainpilot-ai.webp" width="46%" align="right" alt="DomainPilot AI comparing two headphones in the store demo"></a>

A bilingual AI assistant whose source code is open. One agent pipeline serves two separate demos: booking doctors and supporting an online store.

- The model can read and prepare. Only the user's click changes anything.
- Policy answers cite the document they come from.
- 728 unit, 216 integration and 46 browser tests. It runs without an API key.

[Watch 55 seconds](https://duc99nd.github.io/#domainpilot-ai) · [Read the code](https://github.com/duc99nd/domainpilot-ai)

<sub>LangGraph, NestJS, Next.js, PostgreSQL with pgvector, Prisma, Playwright, Docker</sub>

<br clear="both">

## Open source

**Fixes for other projects.** Open pull requests, each with new tests:

| Project | What was wrong |
| --- | --- |
| [better-auth #13491](https://github.com/better-auth/better-auth/pull/13491) | A sign-in that expired halfway still used up one of the user's backup codes |
| [oidc-client-ts #2487](https://github.com/authts/oidc-client-ts/pull/2487) | Client secrets with characters such as `:` or `+` reached the server as wrong credentials |
| [openauth #355](https://github.com/anomalyco/openauth/pull/355) | Forwarding a response kept only the last cookie |
| [node-oauth2-server #543](https://github.com/node-oauth/node-oauth2-server/pull/543) | A redirect address with a query string lost the error and the state |

[All my pull requests to other projects, with their current state](https://github.com/pulls?q=is%3Apr+author%3Aduc99nd+-user%3Aduc99nd). I report vulnerabilities privately and list them only after the fix is out.

**Tools I maintain**

| Tool | What it does |
| --- | --- |
| [skillguard](https://github.com/duc99nd/skillguard) (Rust) | Scans AI agent skills and MCP configs for hidden instructions, leaked secrets and unsafe commands. Offline, with SARIF output and a GitHub Action |
| [mcp-ward](https://github.com/duc99nd/mcp-ward) (Rust) | A runtime firewall for local MCP servers that pins their tool definitions |
| [better-auth-audit-trail](https://github.com/duc99nd/better-auth-audit-trail) (TypeScript) | A tamper-evident audit log for Better Auth |
| [shadcn-better-admin](https://github.com/duc99nd/shadcn-better-admin) (TypeScript) | A Next.js admin starter with passkeys, two-factor sign-in, roles and audit logs |
| [kitlocal-explore-data](https://github.com/duc99nd/kitlocal-explore-data) | The open dataset behind [KitLocal Explore](https://kitlocal.dev/explore), synced every day. Pull requests are welcome |
| Grow English [web](https://github.com/duc99nd/grow-english-web) and [mobile](https://github.com/duc99nd/grow-english-mobile) | English learning demos for Vietnamese speakers, with a [case study](https://github.com/duc99nd/english-learning-case-study) |

## How I work with AI agents

I use Claude Code, Codex and Cursor every day, and I stay responsible for the result.

1. **Plan.** Agents trace the existing code and propose a plan with acceptance criteria and test cases. I approve it.
2. **Build and test.** They make the change, write the tests and run them until everything passes.
3. **Review.** I read the diff and the results against the criteria before anything is committed.

## Stack

| | |
| --- | --- |
| **Backend** | PHP, Laravel, CodeIgniter, Node.js, NestJS, Rust, REST, queues, webhooks |
| **Frontend** | TypeScript, React, Next.js, Vue, Nuxt, Tailwind CSS, React Native, Expo |
| **Data** | PostgreSQL, MySQL, Redis, MongoDB, SQLite, pgvector |
| **Cloud** | AWS (EC2, S3, SQS), Docker, Kubernetes, Linux, Nginx, GitLab CI/CD, GitHub Actions, Cloudflare |
| **AI** | LangGraph, retrieval, MCP, agent skills, Transformers.js, WebGPU |
| **Quality** | Playwright, Vitest, code review, production monitoring |

## Contact

About a role, a project or a bug: **[contact@kitlocal.dev](mailto:contact@kitlocal.dev)**

My products are free to use. If they help you, you can sponsor them [on GitHub](https://github.com/sponsors/duc99nd), [by VietQR](https://kitlocal.dev/sponsor) or [as a company](https://kitlocal.dev/advertise).
