---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f7112433f9c26119d1ce495f26949d0c38242d699f56bcb675fc99949c1cc1a
title: MCP Server Tools for Marketing Cloud Account Engagement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mcae-mcp/reference/mcae-mcp-tools.md
canonical_url: https://developer.salesforce.com/docs/marketing/mcae-mcp/references/mcae-mcp-tools/mcae-mcp-tools.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f539de0dd846f5008ead39565b9c5ece814be419321d881adca1aadca6233123
---
# MCP Server Tools for Marketing Cloud Account Engagement

The MCP server executes various functions in Account Engagement to help you work with your prospects and campaigns. Each of these predefined functions is called a tool. When you ask your AI client to complete a task, it checks to see if any of the tools available on the MCP server are suitable for completing the task. If it finds a suitable tool, it uses the MCP server to execute the function.

Each tool calls one Account Engagement API v5 endpoint as the signed-in user. Endpoint paths are relative to the Account Engagement API host, `https://pi.pardot.com`. For the permissions that each tool requires, see [Configure Permissions](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp-setup.html#configure-permissions).

For information about setting up and using the MCP server, see the [Guide section](https://developer.salesforce.com/docs/marketing/mcae-mcp/guide/mcae-mcp.html).

## Prospects

| Tool                       | Description                                            | API Endpoint                        |
| -------------------------- | ------------------------------------------------------ | ----------------------------------- |
| `queryProspects`           | Query prospects with filters, sorting, and pagination. | `GET /api/v5/objects/prospects`     |
| `listProspectCustomFields` | List prospect custom fields and their API names.       | `GET /api/v5/objects/custom-fields` |

## Visitor Activities

| Tool                     | Description                                                                             | API Endpoint                             |
| ------------------------ | --------------------------------------------------------------------------------------- | ---------------------------------------- |
| `queryVisitorActivities` | Query visitor activities, such as page views, form submissions, and email interactions. | `GET /api/v5/objects/visitor-activities` |

## Campaigns

| Tool                        | Description                                                                                                              | API Endpoint                                                               |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| `readCampaign`              | Get one Account Engagement campaign by ID.                                                                               | `GET /api/v5/objects/campaigns/{campaignId}`                               |
| `queryCampaigns`            | Query Account Engagement campaigns with filters and pagination.                                                          | `GET /api/v5/objects/campaigns`                                            |
| `connectSalesforceCampaign` | Connect an Account Engagement campaign to an existing Salesforce campaign. The user provides the Salesforce campaign ID. | `POST /api/v5/objects/campaigns/{campaignId}/do/connectSalesforceCampaign` |

## Prospect Imports

| Tool              | Description                                                                                     | API Endpoint                                |
| ----------------- | ----------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `importProspects` | Create a prospect upsert import from a CSV file, or create an open import for multiple batches. | `POST /api/v5/imports`                      |
| `addImportBatch`  | Add a CSV batch to an open import.                                                              | `POST /api/v5/imports/{importId}/batches`   |
| `submitImport`    | Submit an open import for processing.                                                           | `PATCH /api/v5/imports/{importId}`          |
| `getImportStatus` | Get an import's status and result counts.                                                       | `GET /api/v5/imports/{importId}`            |
| `cancelImport`    | Cancel an open, waiting, or processing import.                                                  | `POST /api/v5/imports/{importId}/do/cancel` |

## Exports

| Tool                 | Description                                  | API Endpoint                                      |
| -------------------- | -------------------------------------------- | ------------------------------------------------- |
| `createExport`       | Create an asynchronous bulk export job.      | `POST /api/v5/exports`                            |
| `getExportStatus`    | Get an export's status and result files.     | `GET /api/v5/exports/{exportId}`                  |
| `cancelExport`       | Cancel an export that hasn't finished.       | `POST /api/v5/exports/{exportId}/do/cancel`       |
| `downloadExportFile` | Download a CSV file from a completed export. | `GET /api/v5/exports/{exportId}/results/{fileId}` |
