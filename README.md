<a href="https://duc99nd.github.io/">
  <img src="./assets/banner.svg" width="100%" alt="Trinh Van Duc, with a water buffalo walking below the name">
</a>

### What I’m exploring

I like building small experiments around questions that come up in real software.

- How do you keep concurrent AI requests from spending the same budget twice? [DomainPilot AI](https://github.com/duc99nd/domainpilot-ai)
- What happens when an MCP server changes a tool definition after you’ve approved it? [mcp-ward](https://github.com/duc99nd/mcp-ward)
- How can you tell which entry in an authentication log was edited? [better-auth-audit-trail](https://github.com/duc99nd/better-auth-audit-trail)

I also build [browser tools](https://kitlocal.dev) that process files locally and contribute fixes to open-source authentication libraries.

[Website](https://duc99nd.github.io/) · [LinkedIn](https://www.linkedin.com/in/duc99vn/) · [contact@kitlocal.dev](mailto:contact@kitlocal.dev) · [AWS Certified Solutions Architect – Associate](https://www.credly.com/badges/12301ae8-1491-4b45-b3ad-bfdedc1cbca1/public_url)

## DomainPilot AI

<a href="https://duc99nd.github.io/#domainpilot-ai"><img src="https://duc99nd.github.io/assets/domainpilot-ai.webp" width="46%" align="right" alt="DomainPilot AI comparing two headphones in the store demo"></a>

I built a NestJS API for two bilingual demos, appointment booking and online store support. Each has its own tools and knowledge base.

- The model can read and prepare. Only the user's click changes anything.
- PostgreSQL transactions reserve the budget for each model call, even when requests arrive together.
- 728 unit, 216 integration and 46 browser tests. It runs without an API key.

[Watch the demo](https://duc99nd.github.io/#domainpilot-ai) · [Read the code](https://github.com/duc99nd/domainpilot-ai)

<sub>LangGraph, NestJS, Next.js, PostgreSQL with pgvector, Prisma, Playwright, Docker</sub>

<br clear="both">

## Backend and authentication

- [Better Auth Audit Trail](https://github.com/duc99nd/better-auth-audit-trail) records authentication events, redacts sensitive fields and restricts log queries, verification and exports by role.
- [Nguồn Việc Xanh architecture](https://github.com/duc99nd/nguonviecxanh-case-study) shows how the recruitment platform uses NestJS, PostgreSQL indexes, Redis caching and WebSocket notifications.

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

## Open source

**Fixes for other projects.** I submitted these changes with regression tests.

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
| [shadcn-better-admin](https://github.com/duc99nd/shadcn-better-admin) (TypeScript) | A Next.js admin starter with passkeys, two-factor sign-in, roles and audit logs |
| [kitlocal-explore-data](https://github.com/duc99nd/kitlocal-explore-data) | The open dataset behind [KitLocal Explore](https://kitlocal.dev/explore), synced every day. Pull requests are welcome |
| Grow English [web](https://github.com/duc99nd/grow-english-web) and [mobile](https://github.com/duc99nd/grow-english-mobile) | English learning demos for Vietnamese speakers, with a [case study](https://github.com/duc99nd/english-learning-case-study) |

## Tools I use

| | |
| --- | --- |
| **Backend** | Node.js, NestJS, TypeScript, PHP, Laravel, Rust, REST APIs, GraphQL, WebSockets, queues, webhooks |
| **Data** | PostgreSQL, MySQL, Redis, MongoDB, SQLite, pgvector |
| **Cloud** | AWS (EC2, S3, SQS), Terraform, Docker, Kubernetes, Linux, Nginx, GitLab CI/CD, GitHub Actions, Cloudflare |
| **Frontend** | TypeScript, React, Next.js, Vue, Nuxt, Tailwind CSS, React Native, Expo |
| **AI** | LangGraph, retrieval, MCP, agent skills, Transformers.js, WebGPU |
| **Quality** | Playwright, Vitest, code review, production monitoring |

## How I work with AI agents

I use Claude Code, Codex and Cursor every day, and I stay responsible for the result.

1. **Plan.** Agents trace the existing code and propose a plan with acceptance criteria and test cases. I approve it.
2. **Build and test.** They make the change, write the tests and run them until everything passes.
3. **Review.** I read the diff and the results against the criteria before anything is committed.

<a href="https://duc99nd.github.io/#top">
  <img src="https://raw.githubusercontent.com/duc99nd/duc99nd/output/buffalo.svg" width="100%" alt="A water buffalo with an egret on its back, grazing on the days with contributions in my GitHub calendar">
</a>

**This buffalo grazes on my last year on GitHub. [On my website you can lead it.](https://duc99nd.github.io/#top)**

## Contact

About a role, a project or a bug: **[contact@kitlocal.dev](mailto:contact@kitlocal.dev)**

My products are free to use. If they help you, you can sponsor them [on GitHub](https://github.com/sponsors/duc99nd), [by VietQR](https://kitlocal.dev/sponsor) or [as a company](https://kitlocal.dev/advertise).
