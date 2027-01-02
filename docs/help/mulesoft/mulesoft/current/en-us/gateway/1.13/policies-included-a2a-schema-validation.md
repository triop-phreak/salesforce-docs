---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 99c5c42539f9a06f9953e59a1b04146b33d57c300d18040d239bdf69d977b5b8
title: A2A Schema Validation Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.13/policies-included-a2a-schema-validation.md
canonical_url: https://docs.mulesoft.com/gateway/1.13/policies-included-a2a-schema-validation
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1d3ebc029ba08fe6756a97d70d21240caf405bd98ca2b4ccb1d3b35576ee3e34
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.13"
latest: false
---
---
product: Omni Gateway
version: 1.13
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
