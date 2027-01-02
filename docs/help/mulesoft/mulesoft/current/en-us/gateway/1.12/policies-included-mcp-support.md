---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a63c3708458665a27733ba729e1c67f1aafb7f1b7ac8601edc701497ea7f152a
title: MCP Support Policy
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/gateway/1.12/policies-included-mcp-support.md
canonical_url: https://docs.mulesoft.com/gateway/1.12/policies-included-mcp-support
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 45c56329de9e1c6efb34651b98d195e8adf1ee6748d2301ec43e905bbde71dea
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.12"
latest: false
---
---
product: Omni Gateway
version: 1.12
keywords: api gateway, flex gateway, gateway, policy
---

# MCP Support Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

<table><colgroup><col> <col></colgroup><tbody><tr><td><p><strong>Policy Name</strong></p></td><td><p>MCP Support</p></td></tr><tr><td><p><strong>Summary</strong></p></td><td><p>Adds MCP support to a Flex Gateway MCP server instance. This policy is required for your MCP server instance to function properly.</p></td></tr><tr><td><p><strong>Category</strong></p></td><td><p>MCP</p></td></tr><tr><td><p><strong>First Flex Gateway version available</strong></p></td><td><p>v1.9.3</p></td></tr><tr><td><p><strong>Returned Status Codes</strong></p></td><td><p>No return codes exist for this policy.</p></td></tr></tbody></table>

> [!NOTE] This policy supports Model Context Protocol (MCP) version 2025-06-18 and earlier. To learn
> more about MCP, see [MCP Specification](https://modelcontextprotocol.io/specification/2025-06-18).

## Summary

The MCP Support Policy configures Flex Gateway to support MCP server instances. You must apply this
policy to all MCP server instances for the instance to function properly. If you don’t apply this
policy, Flex Gateway might throw a runtime error.

The MCP Support policy enables the **Total MCP Calls** metric that tracks the total successful and
unsuccessful calls made to the MCP server. To view the total MCP calls, see
[Viewing Key Metrics in API Manager for Managed Flex Gateway](https://docs.mulesoft.com/gateway/1.12/flex-managed-view-api-metrics).

There are no configuration parameters for this policy.

> [!NOTE] This policy must come first in policy order. If this policy doesn’t come first, Flex
> Gateway might throw a runtime error.

### Flex Gateway Local Mode

The MCP Support policy isn’t supported in Local Mode.
