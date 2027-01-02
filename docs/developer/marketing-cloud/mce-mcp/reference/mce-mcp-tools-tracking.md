---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b855c08d72a06d10ae487b875113dd09797165f0f1f05147b2d64111da2c5e3d
title: Tracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce-mcp/reference/mce-mcp-tools-tracking.md
canonical_url: https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-tracking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 964dcbf69d70ed9bef0c6ad3d39f42a270a8e6d94502ad994ae825b0522d35dd
products:
  - Marketing Cloud Engagement
---
# Tracking

The MCP server for Marketing Cloud Engagement includes tools for accessing email tracking events. This table includes information about MCP tools related to tracking events.

**important:** Destructive tools can change or delete data. Before you use a destructive tool, ask the AI assistant to perform a trial run of the task or show you the code that it plans to execute.

| Tool Name                  | Description                                                                                                     | Required Scopes                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| `sfmc_get_tracking_events` | Retrieve tracking and engagement data for an email.<br><br><b>Special considerations</b>: Read-only, open-world | Data \| Tracking Events \| Read |
