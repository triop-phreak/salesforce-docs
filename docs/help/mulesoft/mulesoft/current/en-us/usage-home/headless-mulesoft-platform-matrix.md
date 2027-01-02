---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f7b6764f3ad9bc43b4ee4491ebdf3247574ede30b21ac167590033134093bb25
title: Anypoint Platform Interface and Tool Capability Matrix
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/usage-home/headless-mulesoft-platform-matrix.md
canonical_url: https://docs.mulesoft.com/usage-home/headless-mulesoft-platform-matrix
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 67f04e24ecb5d5c6a65a934e414da40be3b91662411a6c0d29ae0785c4753eaa
description: MuleSoft Documentation Site
products:
  - Usage Reports
latest: true
---
---
product: Usage Reports
---

# Anypoint Platform Interface and Tool Capability Matrix

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use this reference to compare capabilities available in the Anypoint Platform UI, Platform APIs, and
MuleSoft MCP tools. Use it to determine the appropriate interface for API management, runtime
operations, AI governance, and asset discovery.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Functional domain or task</th><th>Anypoint Platform UI</th><th>Platform APIs</th><th>MuleSoft MCP tools</th><th>Key considerations and notes</th></tr></thead><tbody><tr><td><p>API design and modeling</p></td><td><p>Full support</p></td><td><p>Full support</p></td><td><p>Partial support</p></td><td><p>Anypoint Code Builder and Design Center are the primary design tools. MCP tools draft RAML and OAS specifications with LLM assistance, but you must use Platform APIs or the UI to synchronize assets with Exchange.</p></td></tr><tr><td><p>Asset discovery and search</p></td><td><p>Full support</p></td><td><p>Full support</p></td><td><p>Full support</p></td><td><p>MCP tools perform semantic search, gather context, and query portfolio assets in Exchange for LLM workflows.</p></td></tr><tr><td><p>API and gateway governance</p></td><td><p>Full support</p></td><td><p>Full support</p></td><td><p>Read and audit</p></td><td><p>Use the UI or APIs to enforce policies and tune instances. MCP tools query compliance status, missing policies, and governance recommendations.</p></td></tr><tr><td><p>Deployment and lifecycle operations</p></td><td><p>Full support</p></td><td><p>Full support</p></td><td><p>Read and query</p></td><td><p>Platform APIs and Runtime Manager manage deployments, application states, and CI/CD pipelines. MCP tools provide status checks and operational summaries.</p></td></tr><tr><td><p>Cost, usage, and token monitoring</p></td><td><p>Full support</p></td><td><p>Full support</p></td><td><p>Query and inspect</p></td><td><p>The UI and APIs track overall spending and tokens. MCP tools retrieve token metrics and cost signals during interactive agent sessions.</p></td></tr><tr><td><p>Provider and vault integration</p></td><td><p>Full support</p></td><td><p>Full support</p></td><td><p>Not supported</p></td><td><p>Use the UI or Platform APIs to configure external providers, such as AWS Bedrock or Google Vertex AI, and secret vaults.</p></td></tr><tr><td><p>Multi-agent and model proxy setup</p></td><td><p>Full support</p></td><td><p>Full support</p></td><td><p>Not supported</p></td><td><p>Define model proxies and configure agent topologies in the UI or through direct control-plane APIs.</p></td></tr></tbody></table>

## Interface Details

### Anypoint Platform UI

Use the UI for visual administration, full-lifecycle design, and security management.

- Design RAML and OAS specifications visually in Anypoint Code Builder and Design Center.

- Apply policies interactively and map governance strategies.

- Configure secret vaults, manage credentials, and set up providers.

### Platform APIs

Use Platform APIs for programmatic control and automation.

- Drive CI/CD deployment pipelines on CloudHub 2.0 and Runtime Fabric.

- Apply policies and monitor compliance at scale.

- Manage environments, organizations, and access control programmatically.

### MuleSoft MCP Tools

Use MuleSoft MCP tools to enrich context for AI agents and LLMs.

- Inspect assets and query metadata across Exchange without manual UI navigation.

- Summarize compliance status, missing policies, and governance rules for LLMs.

- Retrieve runtime status, operational health, and token usage in interactive agent workflows.

## See Also

- [Anypoint Code Builder](https://docs.mulesoft.com/anypoint-code-builder/)

- [MuleSoft MCP Servers](https://docs.mulesoft.com/mulesoft-mcp-server/)

- [MuleSoft Developer Hub](https://dev-portal.mulesoft.com)
