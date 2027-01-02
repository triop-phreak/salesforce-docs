---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d128e7108a28a012ae81e5a7c55d79db2d3da2bb420e64b7b3799e72441adf92
title: Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mcae-mcp/guide/mcae-mcp-considerations.md
canonical_url: https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 819b102603dd94c9ffdf37a45c11a2ee1dfb9535c498c8e161168aad78054840
---
# Limitations

Keep these limitations in mind when you use the MCP server for Account Engagement.

## Supported Objects and Clients

- The MCP server can query and modify prospects, prospect custom fields, campaigns, visitor activities, prospect imports, and exports through [Version 5 of the Account Engagement API](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.html). You can't query or modify other Account Engagement objects, such as lists, emails, or forms.
- The server exposes tools only. It doesn't expose MCP resources or prompts.
- Only Claude Code is supported. Claude Desktop, claude.ai custom connectors, and other browser-based clients aren't supported.

## Size and Record Limits

- Query tools return a maximum of 100,000 records per query. Page size is limited to 1,000 and offset to 2,000. Use `createExport` for larger result sets.
- Each import batch and each export file is limited to 10 MiB, and an import accepts up to 10 batches. An open import expires if it isn't submitted within 24 hours. MCP request bodies are limited to 12 MiB.
- Export files are returned as Base64-encoded strings in the tool result. The AI client can help you save the resulting files locally.

## Related Information

- [Account Engagement API v5 Overview](https://developer.salesforce.com/docs/marketing/pardot/guide/version5overview.html)
- [Export API v5](https://developer.salesforce.com/docs/marketing/pardot/guide/export-v5.html)
- [Visitor Activity API v5](https://developer.salesforce.com/docs/marketing/pardot/guide/visitor-activity-v5.html)
