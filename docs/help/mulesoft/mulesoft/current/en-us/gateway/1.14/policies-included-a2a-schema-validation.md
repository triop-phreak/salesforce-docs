---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 78f204a8c70e9ba54840b08ad8440b0ade2465905560776543a9e90b4d13acaf
title: A2A Schema Validation Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.14/policies-included-a2a-schema-validation.md
canonical_url: https://docs.mulesoft.com/gateway/1.14/policies-included-a2a-schema-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 47f16de68bf14a80af47a6a38cadb025497fa4b99697cc43d7c720142ea746df
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.14"
latest: false
---
---
product: Omni Gateway
version: 1.14
keywords: api gateway, flex gateway, gateway, policy
---

# A2A Schema Validation Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>A2A Schema Validation</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Validates Agent requests to ensure they conform to the A2A specification</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>A2A</p></td></tr><tr><td><p><strong>First Omni Gateway version available</strong></p></td><td><p>v1.9.3</p></td></tr><tr><td><p><strong>Release Notes</strong></p></td><td><p><a href="https://docs.mulesoft.com/release-notes/gateway/policies/a2a-schema-validation-release-notes">A2A Schema Validation</a></p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td></td></tr></tbody></table>

> [!NOTE] This policy supports Agent2Agent Protocol (A2A) version v0.3.0. To learn more about A2A
> versions, see [A2A Releases](https://github.com/a2aproject/A2A/releases).

## Summary

The A2A Schema Validation policy validates that every request to the A2A server complies with the
A2A schema. If validation fails it will report a Policy Violation.

There are no configuration parameters for this policy.

### Omni Gateway Local Mode

The A2A Schema Validation policy isn’t supported in Local Mode.

## Payload Handling

The A2A Schema Validation policy buffers the full body of JSON `POST` requests to validate them
against the A2A schema.

The policy buffers a response only when it rejects the request. In that case, the policy buffers the
response so that it can replace an error body that isn’t in JSON-RPC format. Otherwise, responses
pass through unchanged.

Buffered payloads count toward the Omni Gateway payload limit, which is 1 MB by default. To change
the limit on a self-managed Omni Gateway, set the `FLEX_DOWNSTREAM_CONNECTION_BUFFER_LIMIT_BYTES`
environment variable. In Connected Mode, you can also set **Global connection buffer limit** in
Runtime Manager. For more information, see
[Configure Global and Routing Settings in Runtime Manager](https://docs.mulesoft.com/gateway/1.14/conn-env-variables#runtime-manager-global-routing).
For more information about the limit, see
[Omni Gateway Limits and Performance Metrics](https://docs.mulesoft.com/gateway/1.14/review-prerequisites#limits).
