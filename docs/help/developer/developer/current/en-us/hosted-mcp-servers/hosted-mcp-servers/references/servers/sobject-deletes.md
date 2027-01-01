---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28f6b650237ad4b381792e1ebb85b7d339c92b659d5fd1b35d42a0bdeea6978c
title: SObject Deletes MCP Server
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/references/servers/sobject-deletes.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-deletes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 396b88c46eb4e5cd43d53c3d90401e76ea189c2bbe8a22d9e9672ec359911e26
products:
  - Salesforce Platform
---
# SObject Deletes MCP Server

The `platform/sobject-deletes` server provides targeted access for agents that need to remove records from Salesforce. It combines delete operations with schema discovery and query tools — giving agents the ability to identify records and delete them — while excluding create and update. This is a narrowly scoped server for deletion-specific workflows.

This server is appropriate for data hygiene use cases: deduplication cleanup, archival workflows, removing records that don't meet data quality standards, or bulk purging of records created in error. Because deletion is the highest-risk mutation, this server should be deployed with extra care — require human review before invoking delete tools wherever possible.

Deleted records go to the Recycle Bin and can be recovered in the Salesforce UI. No undelete tool is available through MCP at this time. Deletion is constrained by the authenticated user's object permissions — an agent cannot delete a record the user cannot delete manually.

For workflows that need the full range of mutations including deletion, use [SObject All](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/sobject-all.md).

## Server URL

- Production: `https://api.salesforce.com/platform/mcp/v1/platform/sobject-deletes`
- Sandbox/Scratch: `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/sobject-deletes`

## Example Prompts

- "Find all duplicate lead records with the same email address and delete the older copies."
- "Delete the test accounts created in the last 24 hours — they all have '[TEST]' in the name."
- "Remove every Contact record that has no associated Account and has never had any activity."
- "I have a list of opportunity IDs for closed-lost deals from 2020. Delete them from the system."
- "Show me all Cases with status 'Invalid' before I approve deletion."

## Available Tools

The `sobject-deletes` server provides the following tools.



### `getObjectSchema`

Returns Salesforce schema information optimized for LLM consumption. Call with no parameters to get a compact index of all objects, then call with a specific object name to understand what fields are available when constructing queries to identify records for deletion — for example, finding the field that stores deduplication keys or record creation timestamps.

**Two modes:**

- **Index mode** (no parameters): Compact list of all business objects with descriptions and relationships
- **Detail mode** (with object name): Full field schema plus any contextual admin guidance



**Inputs:**

| Parameter     | Type   | Required | Description                                                           |
| ------------- | ------ | -------- | --------------------------------------------------------------------- |
| `object-name` | string | No       | API name of the object. Omit to get the compact index of all objects. |

**Outputs:** Index mode: compact list of queryable objects with descriptions. Detail mode: full field schema with types, required flags, picklist values, relationships, and any admin-authored guidance.

### `soqlQuery`

Executes a SOQL query to retrieve records for review before deletion. Always query and confirm the target record set before invoking a delete — present results to the user for approval when possible. Supports complex filtering to precisely identify records meeting deletion criteria.

**Example:** `SELECT Id, Name, CreatedDate FROM Lead WHERE Email = 'duplicate@example.com' ORDER BY CreatedDate ASC LIMIT 100`



**Inputs:**

| Parameter | Type   | Required | Description               |
| --------- | ------ | -------- | ------------------------- |
| `query`   | string | Yes      | A valid SOQL query string |

**Outputs:** Array of matching records with the fields specified in the SELECT clause.

### `find`

Executes a text search across multiple Salesforce objects. Use this to surface candidate records for deletion when the identifiers span multiple object types, or when searching by name or keyword rather than ID.

**Example:** `FIND {[TEST]} IN NAME FIELDS RETURNING Account(Id, Name, CreatedDate), Contact(Id, Name, CreatedDate)`



**Inputs:**

| Parameter | Type   | Required | Description                |
| --------- | ------ | -------- | -------------------------- |
| `search`  | string | Yes      | A valid SOSL search string |

**Outputs:** Search result groups by object type, each containing matched records with the requested fields.

### `deleteSobjectRecord`

Permanently deletes a record by ID. Confirm with the user before deleting. Deleted records go to the Recycle Bin and can be recovered in the Salesforce UI for up to 15 days — no undelete tool is available through MCP. Fails if the user lacks delete permission or deletion would violate relationship rules (e.g., deleting a parent with required child relationships).



**Inputs:**

| Parameter      | Type   | Required | Description                                  |
| -------------- | ------ | -------- | -------------------------------------------- |
| `sobject-name` | string | Yes      | API name of the object                       |
| `id`           | string | Yes      | Salesforce record ID of the record to delete |

**Outputs:** Success or error indicator.

### `deleteRelatedRecord`

Deletes a parent record by traversing a child-to-parent relationship from a child record. The same cautions as `deleteSobjectRecord` apply, with one addition: deleting a master record in a master-detail relationship also deletes all of its detail records, including the child record you started from. Confirm with the user before deleting. If you already know the parent record's ID, call `deleteSobjectRecord` directly.



**Inputs:**

| Parameter           | Type   | Required | Description                                                                   |
| ------------------- | ------ | -------- | ----------------------------------------------------------------------------- |
| `sobject-name`      | string | Yes      | API name of the child object you start from                                   |
| `id`                | string | Yes      | Salesforce record ID of the child record you start from                       |
| `relationship-path` | string | Yes      | Child-to-parent relationship field that points to the parent record to delete |

**Outputs:** Success or error indicator.
