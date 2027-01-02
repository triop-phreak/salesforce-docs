---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24c3b9beaa080a0a75b4f01f1ecb8f3aa4d529db119a43b1f9c68442174e4054
title: Content
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce-mcp/reference/mce-mcp-tools-content.md
canonical_url: https://developer.salesforce.com/docs/marketing/mce-mcp/references/mce-mcp-tools/mce-mcp-tools-content.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb37136ae950ce9f2ab0f09c842fd569b334c1bba30ca6a6e18cde97a3ac7de9
products:
  - Marketing Cloud Engagement
---
# Content

The MCP server for Marketing Cloud Engagement includes several tools for managing Content Builder. This table includes information about tools related to managing content.

**important:** Destructive tools can change or delete data. Before you use a destructive tool, ask the AI assistant to perform a trial run of the task or show you the code that it plans to execute.

| Tool Name                              | Description                                                                                                                                  | Required Scopes                                                       |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| `sfmc_create_content_builder_asset`    | Create an asset in Content Builder.                                                                                                          | Assets \| Saved Content \| Write<br>Channels \| Email \| Write        |
| `sfmc_create_content_folder`           | Create a folder in Content Builder.                                                                                                          | Assets \| Saved Content \| Write                                      |
| `sfmc_create_email`                    | Create an HTML email asset.                                                                                                                  | Assets \| Saved Content \| Write<br>Channels \| Email \| Write        |
| `sfmc_create_email_template`           | Create an email template asset.                                                                                                              | Assets \| Saved Content \| Write<br>Channels \| Email \| Write        |
| `sfmc_create_sms`                      | Create an SMS message asset.                                                                                                                 | Assets \| Saved Content \| Write                                      |
| `sfmc_delete_content_folder`           | Delete a folder.<br><br><b>Special considerations</b>: Destructive                                                                           | Assets \| Documents and Images \| Write                               |
| `sfmc_get_content_assets`              | Query Content Builder assets by using simple filters.<br><br><b>Special considerations</b>: Read-only, open-world                            | Assets \| Documents and Images \| Read                                |
| `sfmc_get_content_builder_asset`       | Retrieve Content Builder asset by ID.<br><br><b>Special considerations</b>: Read-only, open-world                                            | Assets \| Documents and Images \| Read                                |
| `sfmc_get_content_builder_asset_types` | List all available Content Builder asset types with their numeric IDs and names.<br><br><b>Special considerations</b>: Read-only, open-world | Assets \| Documents and Images \| Read                                |
| `sfmc_get_content_categories`          | List Content Builder folders.<br><br><b>Special considerations</b>: Read-only, open-world                                                    | Assets \| Documents and Images \| Read                                |
| `sfmc_search_content_builder_assets`   | Use advanced queries to search for assets in Content Builder.<br><br><b>Special considerations</b>: Read-only, open-world                    | Assets \| Documents and Images \| Read                                |
| `sfmc_update_content_builder_asset`    | Update an asset.<br><br><b>Special considerations</b>: Destructive                                                                           | Assets \| Documents and Images \| Write<br>Channels \| Email \| Write |
| `sfmc_update_content_folder`           | Rename or move a folder.<br><br><b>Special considerations</b>: Destructive                                                                   | Assets \| Documents and Images \| Write                               |
