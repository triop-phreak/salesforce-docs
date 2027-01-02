---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4b78d658d14e89c58677d4f0a47367594914a5fc4585c01a26abaa21b3556d1e
title: A2A Agent Card Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/latest/policies-included-a2a-agent-card.md
canonical_url: https://docs.mulesoft.com/gateway/latest/policies-included-a2a-agent-card
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 642ea2dec3243f8fe5b20f0012539937ef18754a04099d29068b45718e423ed9
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.15"
latest: true
---
---
product: Omni Gateway
version: 1.15
is-latest-version: true
keywords: api gateway, flex gateway, gateway, policy
---

# A2A Agent Card Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>A2A Agent Card</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Rewrites the Agent Card URL to match the public URL of the gateway</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>A2A</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.9.3</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/a2a-agent-card-release-notes">A2A Agent Card</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td></td></tr></tbody></table>

> [!NOTE] This policy supports Agent2Agent Protocol (A2A) version v0.3.0. To learn more about A2A
> versions, see [A2A Releases](https://github.com/a2aproject/A2A/releases).

## Summary

The A2A Agent Card Policy rewrites the URL in the A2A Agent Card responses so that the exposed URL
points to the public endpoint of the Omni Gateway A2A server instance rather than directly to
backend services. This ensures that all client requests are routed through Omni Gateway, enabling it
to enforce security and access controls, while preventing direct access to backend resources.

The A2A Agent Card policy also enables the **Total Agent Calls** metric that tracks the total
successful and unsuccessful calls made to the agent. To view **Total Agent Calls**, see
[Viewing Key Metrics in API Manager for Managed Omni Gateway](https://docs.mulesoft.com/gateway/latest/managed-view-api-metrics).

## Payload Handling

The A2A Agent Card policy doesn’t process requests. It processes responses as follows:

- JSON responses: The policy buffers the full response body to rewrite the URLs. This applies to
  agent card `GET` requests and to JSON `POST` responses. It also applies when the response has no
  `Content-Type` header.

- SSE responses: The policy processes the stream one event at a time, rewriting the URLs in each
  event, and doesn’t buffer the full stream.

Buffered payloads count toward the Omni Gateway payload limit, which is 1 MB by default. To change
the limit on a self-managed Omni Gateway, set the `FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES`
environment variable. In Connected Mode, you can also set **Global connection buffer limit** in
Runtime Manager. For more information, see
[Configure Global and Routing Settings in Runtime Manager](https://docs.mulesoft.com/gateway/latest/conn-env-variables#runtime-manager-global-routing).
For more information about the limit, see
[Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/latest/review-prerequisites#limits).

## Configure Policy Parameters

### Omni Gateway Local Mode

The A2A Agent Card policy isn’t supported in Local Mode.

### Managed Omni Gateway and Omni Gateway Connected Mode

When you apply the policy from the UI, the following parameters are displayed:

<table><colgroup><col> <col></colgroup><thead><tr><th>Element</th><th>Description</th></tr></thead><tbody><tr><td><div><div><p>Consumer URL</p></div></div></td><td><div><div><p>The consumer URL of the agent’s A2A service where JSON-RPC requests are sent.<br>If the consumer URL isn’t set, the server instance’s public endpoint is used.</p></div></div></td></tr><tr><td><div><div><p>Card Path</p></div></div></td><td><div><div><p>The path where the agent presents the card.</p></div></div></td></tr></tbody></table>
