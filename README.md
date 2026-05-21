# claude-skills-hub

> **The reference registry for the Claude Skills ecosystem.**

Claude Skills are folder-based capability packs (`SKILL.md` + scripts + assets) that extend Claude's abilities dynamically. `claude-skills-hub` is the **npm for Claude**, bringing versioning, discoverability, and trust to the scattered skills landscape.

### ⚡ 30-Second Magic

```bash
$ cskill search "invoice"
Found 1 result...

$ cskill install @anthropic/invoice-parser
✔ Hash verified (sha256:7bc...)
✔ Installed successfully

$ cskill link --to claude-code
✔ Linked to Claude Code seamlessly.
```
*Locate a capability, verify its integrity, and inject it into your AI context in seconds.*

---

## Architecture Diagram

The system operates across a robust, distributed stack prioritizing security and offline-capability (air-gapped first class).

```mermaid
graph TD
    subgraph Client Environment
        C[(Local cskill cache)]
        CLI(cskill CLI)

        CLI <-->|1. Search & Resolve| C
    end

    subgraph Platform Backend
        API(FastAPI Registry)
        DB[(PostgreSQL)]
        S3[(Tarball Storage)]
        Search[(Meilisearch)]
        
        API -->|Metadata| DB
        API -->|Content-Addressed gzip| S3
        API -->|Sync| Search
    end
    
    subgraph Web App
        UI(Next.js Discovery Hub)
        UI <-->|Browse| API
    end

    CLI <-->|2. Fallback to Registry| API
    CLI -->|3. Install to target| CC[Claude Code]
    CLI -->|3. Install to target| CD[Claude Desktop]
```

---

## Why Not "Just Use GitHub"?

Right now, developers share skills by posting GitHub repository links. This breaks down quickly at scale:

*   **Versioning is broken:** You clone a `main` branch, but a prompt update tomorrow might regress your workflow. This registry uses strict SemVer and immutable content-addressed tarballs.
*   **Discovery is scattered:** Searching GitHub for "claude pdf skill" yields thousands of irrelevant results. `claude-skills-hub` indexes specific tags, allowed tools, and capabilities via Meilisearch.
*   **Trust is binary:** A GitHub star doesn't guarantee safety. We enforce a robust, multi-layered trust stack (see below).
*   **Installation is manual:** Cloning, copying folders, and fighting paths natively. `cskill link` targets your Claude environments intelligently.

---

## The Trust Model

Trust is earned visually, not inherently granted. We **never** execute prompt code on our servers. Instead, we perform deep static analysis and reflect safety parameters visually on the Web App frontend. 

*   **🛡️ Official:** Built by the Anthropic team.
*   **✅ Verified Author:** Identity verified via GitHub SSO and domain authority.
*   **🖋️ Signed:** The publish event was keyless-signed using `cosign` and Sigstore.
*   **🔍 Scanned:** No malicious binaries detected via `syft` and overreaching `bash` logic warned at install.

During installation, if a skill requests elevated permissions (e.g., `allowed_tools: [bash, network]`), the CLI will loudly halt and require the `--allow-tools` flag. 

---

## 5-Minute Self-Host Guide

Need an internal private catalog for your enterprise team with SSO and RBAC? Everything runs natively via Docker Compose.

1. Clone the repository
   ```bash
   git clone https://github.com/Syedhuzaifa519/claude-skills-hub.git
   cd claude-skills-hub
   ```
2. Start the infrastructure (Postgres, Meilisearch, S3/Minio, Redis, Services)
   ```bash
   docker compose up -d
   ```
3. Set your CLI alias to point to localhost
   ```bash
   cskill config set registry http://127.0.0.1:8000
   ```

---

## Publish Your First Skill

Your capability is defined strictly by the `SKILL.md` frontmatter. Construct a folder, build your prompt logic inside `references/`, and execute a publish point.

1. Initialize a generic skill file:
   ```bash
   $ cskill init my-skill
   ```
2. Modify the `SKILL.md` file:
   ```yaml
   ---
   name: my-skill
   version: 1.0.0
   description: Does something awesome.
   author: <rouviour-german>
   license: MIT
   claude_min_version: "3.5"
   triggers:
     - test
   allowed_tools:
     - read_file
   ---
   ```
3. Push to the grid:
   ```bash
   $ cskill publish .
   ```

---

## What This is *Not*

To strictly protect user safety and maintain boundaries:
*   **NOT an execution environment:** We do not proxy LLM generation. Logic executes strictly within *your* local Claude sandbox.
*   **NOT Anthropic's registry:** This is a community-driven, decentralized project.
*   **NOT a malware vector:** Automated sandboxing and manual oversight flag aggressive payloads.

---

---

---

## Author & Contact

- **GitHub:** [@rouviour-german](https://github.com/rouviour-german)
- **Email:** [rouviourgermanmeetings@gmail.com](mailto:rouviourgermanmeetings@gmail.com)
- **Profile:** https://github.com/rouviour-german

