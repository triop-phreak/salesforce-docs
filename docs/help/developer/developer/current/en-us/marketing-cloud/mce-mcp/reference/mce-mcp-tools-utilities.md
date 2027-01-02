---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dd89ce887e42a3698eded0be6487a5b52e8115b45ee819f621fc95421360eb1
title: Utilities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce-mcp/reference/mce-mcp-tools-utilities.md
canonical_url: https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-utilities.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef87311f7b90d0806cb142156b326694838fbc5a391f3467df44f58d5fc4c509
products:
  - Marketing Cloud Engagement
---
# Utilities

The MCP server for Marketing Cloud Engagement includes several utility tools. This table includes information about these tools.

| Tool Name                       | Description                                                                                                           | Required Scopes                          |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- |
| `sfmc_describe_object`          | Describe the properties of an object.<br><br><b>Special considerations</b>: Read-only, open-world                     | (No permissions needed)                  |
| `sfmc_get_lists`                | Retrieve all available subscriber lists.<br><br><b>Special considerations</b>: Read-only, open-world                  | Contacts \| List and Subscribers \| Read |
| `sfmc_get_send_classifications` | Retrieve all available send classifications.<br><br><b>Special considerations</b>: Read-only, open-world              | Channels \| Email \| Read                |
| `sfmc_get_sender_profiles`      | Retrieve all available sender profiles.<br><br><b>Special considerations</b>: Read-only, open-world                   | Channels \| Email \| Read                |
| `sfmc_get_timezones`            | List available time zones for Marketing Cloud Engagement.<br><br><b>Special considerations</b>: Read-only, open-world | (No permissions required)                |
