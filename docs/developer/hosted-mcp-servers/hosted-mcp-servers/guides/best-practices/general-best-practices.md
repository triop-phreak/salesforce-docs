---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f740f9a64d3c000cff96f8f314229d1d24a7a7c0286660612277cf629407b124
title: General Best Practices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/guides/best-practices/general-best-practices.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/general-best-practices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25c237239e7b66d537c75788fa5a7d328070ae6df3934bc76a4e173581a26f1e
products:
  - Salesforce Platform
---
# General Best Practices

Follow these best practices as you deploy Model Context Protocol (MCP)-based integrations in your enterprise architecture.

## Use the Hosted MCP Server, Not API Wrappers

Salesforce provides a hosted MCP server that handles authentication, authorization, and observability on your behalf. Building a custom proxy layer around the Salesforce REST APIs instead of using the hosted server undermines those guarantees: it bypasses the platform's security controls, removes request-level telemetry, and creates a maintenance burden that grows as the API surface evolves. Use the hosted server as intended.

## Keep Humans in the Loop

Per-user authentication means every MCP tool call runs with the same permissions as the user who authorized the connection—the same field-level security, object access, and sharing rules that apply in Lightning. This is a feature, not a constraint: it means that AI agents operate within your existing governance model without extra configuration.

For detailed guidance on access control strategies, authentication requirements, and monitoring, see [Security Best Practices](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guide/security-best-practices.md).

## Signal Tool Behavior with Annotations

MCP tools support an `annotations` object with four boolean hints that tell clients how the tool behaves: `readOnlyHint`, `destructiveHint`, `idempotentHint`, and `openWorldHint`. Well-behaved clients use these to present appropriate UX—auto-executing read-only tools and requiring confirmation for destructive ones.

Platform tools ship with accurate annotation values. Read operations like SOQL queries and schema lookups are marked `readOnlyHint: true`; delete operations are marked `destructiveHint: true`. Clients that respect these annotations can deliver a smoother experience without sacrificing safety.

For custom tools backed by Flows, Apex, or REST endpoints, set annotations explicitly. The spec defaults are conservative—a tool with no annotations is assumed potentially destructive and open-world. This means a custom query tool that omits `readOnlyHint: true` will trigger unnecessary "are you sure?" prompts in clients that respect annotations. At a minimum, set `readOnlyHint: true` and `destructiveHint: false` on tools that only read data, and `destructiveHint: true` on tools that delete or irreversibly modify records.

Annotations are hints, not enforcement. Not all clients read or respect them. They complement—but do not replace—the access control and human-in-the-loop strategies described above.

## Design Tools at the Correct Level of Grain

Getting tool granularity right is one of the most consequential decisions when building a custom MCP server. There are two failure modes, and both are common.

**Too granular (subatomic).** Many teams start by mapping their existing APIs directly to MCP tools. The problem is that internal APIs are often designed to be called in a specific sequence—each call returns a partial result that only makes sense in context of the calls around it. An AI client doesn't know this sequence. It sees a flat list of tools, tries to use them independently, and produces incorrect or incomplete results. If your tool surface requires an agent to call tools in a prescribed order to accomplish anything useful, it's too granular.

**Too coarse (bundled workflows).** The opposite problem is tools that bundle too many steps into a single operation—a tool that, for example, creates a lead, scores it, and routes it to a rep in one call. This kind of tool reduces flexibility: the agent can't intervene between steps, adjust behavior based on intermediate results, or reuse any part of the workflow in a different context. Broadly, if a tool is encoding a multi-step process with its own decision logic, it's better represented as a Salesforce Flow that the agent can invoke as needed.

**The Goldilocks zone.** The right level of grain sits between these extremes, and it isn't always a single atomic operation. A good tool returns something an AI client can reason about on its own, without needing to know what to call next. Sometimes that's a single operation—create a record, run a query. Sometimes it's a slightly more molecular unit—retrieve an opportunity with its related contacts and recent activity in one call, because that's the natural unit of information an agent needs to reason about a deal. The test is whether a tool call produces a self-contained, useful result. If the result is only meaningful after calling two more tools, reconsider the design.

When in doubt, start with slightly coarser tools and split them if agents demonstrate they need finer control—rather than starting subatomic and trying to compose upward.
