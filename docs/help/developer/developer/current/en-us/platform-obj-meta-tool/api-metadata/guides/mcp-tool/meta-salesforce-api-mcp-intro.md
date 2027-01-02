---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40a3d3661b8f1ea427c14fbf0d0954a7d28be42940e26b1ea9528d23650c4b7e
title: "Quick Start: Metadata API Context MCP Tools"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/mcp-tool/meta-salesforce-api-mcp-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-salesforce-api-mcp-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ea14b0e68fec92fdea3a5a0797d1a5d84fcd8caa66f9f099ed21081238e75b8
products:
  - Salesforce Platform
---

# Quick Start: Metadata API Context MCP Tools

The Metadata API Context MCP tools provide contextual information about Salesforce metadata types to help generate accurate Salesforce metadata files when working with the Metadata API.

| Required Editions                                                                                                                      |
| -------------------------------------------------------------------------------------------------------------------------------------- |
| Available in: **Professional**, **Enterprise**, **Unlimited**, **Developer**, **sandbox**, and **scratch orgs** that have API enabled. |

**note:** Metadata API Context MCP Tools are a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

For a given metadata type, these tools give you:

- complete field definitions
- valid values
- constraints
- examples

They’re a useful resource for creating valid Salesforce metadata XML files when you need to generate them programmatically, or want to ensure accuracy.

| Server Name                     | Tool Name                           | Tool Description                                                                                  |
| ------------------------------- | ----------------------------------- | ------------------------------------------------------------------------------------------------- |
| platform/salesforce-api-context | get_metadata_type_sections          | Returns valid context sections available for a metadata type.                                     |
| platform/salesforce-api-context | get_metadata_type_context           | Returns metadata context for the requested metadata type sections.                                |
| platform/salesforce-api-context | get_metadata_type_fields            | Returns field names and field-column metadata for a metadata type.                                |
| platform/salesforce-api-context | get_metadata_type_fields_properties | Returns field properties for the specified field.                                                 |
| platform/salesforce-api-context | search_metadata_types               | Searches metadata type names for a provided string and returns a list of matching metadata types. |

These MCP tools are part of the Salesforce API Context MCP Server, which is [hosted in Salesforce](https://help.salesforce.com/s/articleView?id=platform.hosted_mcp_servers.htm&type=5).

With this feature, you might make API calls to your org. API usage counts against your org’s API quota.

- **[Prerequisites: Set Up Salesforce Hosted MCP Servers](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-mcp-server-eca.md)**


    The Salesforce API Context MCP server is one of many Salesforce Hosted MCP Servers. To use the Salesforce API Context MCP server, you must first set up the Salesforce Hosted MCP Server.

- **[Step 1: Configure an MCP Client](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-mcp-cursor-configuration.md)**


    Configure a client to connect to MCP servers hosted in your Salesforce org. In this quick start guide, we provide guidance on how to configure Agentforce Vibes, Cursor, and Claude.

- **[Step 2: Test Your Connection to the MCP Server](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-mcp-prompt-examples.md)**


    Use simple prompts to test your client’s connection to the Salesforce API Context MCP server you configured.

- **[Step 3 (Optional): Configure a Rule](https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-mcp-configure-rule.md)**


    ​​To help the MCP server function optimally, you can create a rule that guides your AI assistant, such as Agentforce Vibes or Cursor Agent, to call the Metadata API Context MCP tools. An AI rule is a plain-text file like markdown that provides specific instructions, context, or constraints to your AI assistant.
