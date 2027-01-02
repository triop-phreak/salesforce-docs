---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de0f5cb6ff9d5ce7ef486a8c1cf6f7e264e237d885d0739180ed46f8695109a6
title: Email
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce-mcp/reference/mce-mcp-tools-email.md
canonical_url: https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-email.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7910b991a621d98c46f00138cc1441a5f01de49abce6df770dd382c76856507a
products:
  - Marketing Cloud Engagement
---
# Email

The MCP server for Marketing Cloud Engagement includes several tools for managing email. This table includes information about MCP tools related to managing emails.

| Tool Name                               | Description                                                                                                                                      | Required Scopes            |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `sfmc_create_email_send_definition`     | Create an email send definition for transactional messaging.                                                                                     | Channels \| Email \| Write |
| `sfmc_create_triggered_send_definition` | Create a triggered send definition.                                                                                                              | Channels \| Email \| Write |
| `sfmc_get_transactional_send_status`    | Get the status of a transactional email send request.<br><br><b>Special considerations</b>: Read-only, open-world                                | Channels \| Email \| Read  |
| `sfmc_get_triggered_send_summary`       | Retrieve metrics (including sends, opens, clicks, and bounces) for a triggered send.<br><br><b>Special considerations</b>: Read-only, open-world | Channels \| Email \| Read  |
| `sfmc_send_transactional_email`         | Send a transactional email by specifying a message definition.                                                                                   | Channels \| Email \| Send  |
