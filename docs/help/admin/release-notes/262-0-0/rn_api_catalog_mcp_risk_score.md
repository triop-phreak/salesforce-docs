---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 727c9c72c33736aed2c69c44cd470d06dd629a26179587fb907fd952538c5f92
title: Assess Security Risk Scores for MCP Servers in API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_catalog_mcp_risk_score.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_catalog_mcp_risk_score.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64fa73202d1e0cbd2fb010612fad13bc4a1a0b1f70f99bac994badaea2d62297
description: Check the risk score of external Model Context Protocol (MCP) servers during registration. Salesforce conducts an automatic security scan that returns a Low, Medium, or High risk score to help you evaluate the security of MCP servers.
products:
  - Cross Cloud
release: "262"
---
# Assess Security Risk Scores for MCP Servers in API Catalog

Check the risk score of external Model Context Protocol (MCP) servers during registration. Salesforce conducts an automatic security scan that returns a Low, Medium, or High risk score to help you evaluate the security of MCP servers.

**Where:** This change applies to Lightning Experience in Developer, Enterprise, Performance, and Unlimited Editions.

**When:** Security risk scoring for MCP servers is available on a rolling basis starting July 2026.

**How:** In Setup, go to API Catalog MCP Servers and register an external MCP server. After the connection is created, API Catalog shows an overall risk score in the Risk Assessment panel. When you manage tools for the server, each tool also shows its own risk score.

#### See Also

- [_Salesforce Help_: Register External MCP Servers in API Catalog](https://help.salesforce.com/s/articleView?id=platform.api_catalog_manage_manual_external_mcp_servers.htm&language=en_US)