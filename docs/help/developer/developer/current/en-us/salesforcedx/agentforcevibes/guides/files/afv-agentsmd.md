---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e131c0af1748293b1812c71552578bb18c4b5e2200262120f17f1845fa4caac6
title: Share Project Instructions with AGENTS.md
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-agentsmd.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-agentsmd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e16fa1d0db492760c6ac04af70aebbd541d4803fee078c8a4a99a4abcd021d6
products:
  - Agentforce
---
# Share Project Instructions with AGENTS.md

`AGENTS.md` is a Markdown file that contains project context and instructions for artificial intelligence (AI) coding agents. Use it to describe your project's architecture, coding conventions, test expectations, and change boundaries.

Agentforce Vibes reads your workspace's root-level `AGENTS.md`. Reuse instructions that you maintain for other coding agents that support the convention. You don't have to copy that guidance into Vibes-specific rule files. For Salesforce development, shared instructions help describe how the changes fit into your existing Apex, Lightning web components (LWC), and metadata.

## How It Works

Agentforce Vibes adds the contents of the root-level `AGENTS.md` to the agent's instructions for each session. The file appears as an additional rule under **Toolkit** \> **Rules** \> **Project**, where you can turn it on or off. Use the Rules view to see which instruction files are active in the current session.

You can keep `AGENTS.md` alongside other project rules. Keep shared project guidance in `AGENTS.md` and Vibes-specific guidance in separate rules to avoid maintaining duplicate instructions.

Reading `AGENTS.md` doesn't grant the agent permission to edit it. Existing write protection remains in effect, and the agent can edit the file only when you allow it.

## Get Started

Complete [Agentforce Vibes setup](http://Done/afv-get-started.md) and open your project workspace before adding instructions.

1. Create `AGENTS.md` at the workspace root, or review the file that you already use with other coding agents.
2. Add concise project instructions. Use the examples in this topic as starting points, and adapt them to your project's structure and practices.
3. Open **Toolkit** \> **Rules** \> **Project** and confirm that `AGENTS.md` appears and is enabled.
4. Start a new session and request a small change. Review the proposed changes and test results against your instructions.

Commit the file to version control so developers working on the same project can share and review the guidance.

## Apply Instructions to Salesforce Development

The following examples are suggested instruction-file content, not built-in rules or guarantees of agent behavior. Combine the sections that match your project in one root-level `AGENTS.md`.

### Preserve Your Apex Architecture

When you extend existing business logic, describe the patterns the agent can reuse. For example, tell the agent to inspect existing trigger handlers and service classes before introducing a new pattern.

```
## Apex changes

- Read the existing trigger handlers, service classes, and related tests before making changes.
- Follow the project's existing separation of responsibilities.
- Reuse existing logic where it meets the task's requirements.
- Preserve bulk-processing behavior and review the effect on governor limits.
- Explain any proposed change to the current architecture before implementing it.
```

These instructions give the agent project-specific direction beyond the immediate feature request. Review the implementation to verify that it preserves the intended behavior.

### Ground Changes in Existing Metadata

When a task spans code and metadata, identify the project sources the agent can inspect. Ask it to confirm existing identifiers rather than assume that a field, object, or component exists.

```
## Project metadata

- Inspect existing code and relevant metadata before referencing objects, fields, or components.
- Use verified names from the project or authorized org metadata.
- Ask for clarification when a required dependency isn't available for inspection.
- Explain new metadata dependencies and include them in the change review.
```

Instructions don't provide access to an org or make missing metadata available. The agent still requires the appropriate tools and permissions to inspect resources outside your local project.

### Follow Your Component Conventions

For LWC changes, describe how your team organizes components and handles user-facing states. Existing components can provide the conventions that a generic prompt leaves unspecified.

```
## Lightning web components

- Inspect related components before adding a new component or changing its public interface.
- Follow the project's existing naming, composition, and styling conventions.
- Account for loading, empty, and error states when changing data-dependent interfaces.
- Preserve keyboard access and review accessibility effects.
- Add or update tests for the behavior you change.
```

### Make Validation Expectations Explicit

When your team uses several coding agents, shared validation guidance helps communicate the same completion criteria to each tool. Record your actual test commands and prerequisites rather than assuming that every tool can run them.

```
## Validation

- Read the project's test configuration and contribution instructions before running checks.
- Add or update Apex and component tests for changed behavior.
- Run the relevant project checks when the required tools and org access are available.
- Report which checks ran, their results, and any checks that couldn't run.
- Don't describe a change as validated when required checks haven't completed.
```

Replace general references with your team's verified commands and relevant file paths where useful. An instruction to run tests doesn't establish that the tests ran or passed.

### Set Boundaries for Org Operations

For tasks involving metadata retrieval or deployment, document the approval expectations that accompany your request. Keep credentials and customer data out of the instruction file.

```
## Org operations

- Confirm the intended target org before running an org-changing operation.
- Explain deployment scope and request approval before deploying changes.
- Request approval before deleting metadata or changing access controls.
- Keep credentials and sensitive customer data out of project files and chat responses.
```

Use enforced permissions and deployment controls alongside these instructions. A Markdown instruction file isn't a security boundary.

## Considerations and Limitations

- **Root-level scope:** This feature supports the workspace-root `AGENTS.md`. A subdirectory file appearing in Rules doesn't establish that the agent loads its contents or applies them only to that directory. Nested, directory-scoped instructions are outside this feature's scope.
- **Tool differences:** Other coding agents can differ in file discovery, scoping, and conflict handling. Reusing the file doesn't guarantee identical behavior across tools.
- **Conflicting guidance:** Keep shared instructions and Vibes-specific rules consistent. Resolve contradictions rather than relying on an assumed precedence order.
- **Human review:** The model can misinterpret or fail to follow instructions. Review code, metadata changes, security effects, and validation results before accepting changes.
- **Privacy:** Treat instruction content as input to the agent. Keep secrets and sensitive customer data out of the file. Instructions don't configure data residency or privacy settings.
- **Protected files:** Loading `AGENTS.md` doesn't remove its write protection. Authorize edits explicitly when you want the agent to update the file.
- **Maintenance:** Keep instructions concise and update them as your project's architecture, dependencies, and validation practices change.

## See Also

- [Configure Agentforce Vibes rules](http://afv-rules.md)
- [AGENTS.md format and examples](https://agents.md/)
