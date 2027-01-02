---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 730ee70d18a64e30e2456135b6cec692657dcb2f13bbad58f55a8505658873b2
title: Archive Connect
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/hosted-mcp-servers/hosted-mcp-servers/references/servers/archive-connect.md
canonical_url: https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/archive-connect.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 583407b528a451678b6892ef05d0dc5ac8f104335b0116fbd3d9db3f66d0309e
products:
  - Salesforce Platform
---
# Archive Connect

> **Beta:** The Headless 360 MCP Server is a Beta Service. You can choose to try this Beta Service at your sole discretion. Any use of the Beta Service is subject to the applicable [Beta Services Terms](https://www.salesforce.com/company/legal/agreements/).

Archive Connect tools are accessed through the Headless 360 MCP Server — they are not a separately hosted MCP server. These tools expose Archive data management capabilities to AI agents: search, restoration, analysis, and compliance operations on archived records in the Archive app.

Use these tools to:

- **Search archived data** — Find archived records by object type, field values, and date ranges without unarchiving them to live storage
- **Unarchive records** — Move archived records back into live Salesforce storage for active business processes
- **Analyze org storage** — Run storage analysis to identify archivable data and get storage recommendations for your org
- **Anonymize personal data** — Mask PII in archived records to comply with privacy regulations while maintaining record structure
- **Manage data erasure requests** — Process Right To Be Forgotten (RTBF) requests by permanently deleting archived records

## Prerequisites

- **API version:** v67.0 and later
- **Archive license** enabled in your org
- **Permissions:**
  - `Archive Admin` permission set for comprehensive access to all Archive operations
  - Or specific permissions based on operations (see [Archive Admin Permissions](https://help.salesforce.com/s/articleView?id=sf.archive_admin_permissions.htm&type=5) for details)
  - Object-level and field-level security applies to all operations
- **MCP client** installed and configured with OAuth authentication

For setup instructions, see [Set Up Your Org](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/setup/setup-overview.md).

## Server URL

Archive Connect tools are accessed through the Headless 360 MCP Server.

- **Production:** `https://api.salesforce.com/platform/mcp/v1/platform/headless-360`
- **Sandbox/Scratch:** `https://api.salesforce.com/platform/mcp/v1/sandbox/platform/headless-360`

Use the Headless 360 server's **Discover** tool to find Archive Connect operations at runtime.

## Activate the Headless 360 Server

1. From Setup, in the Quick Find box, enter `MCP Servers`, and then select **MCP Servers**.
2. Find **headless-360** in the list of servers.
3. Click **Activate**.

Once activated, use the server's **Discover** tool to find Archive Connect operations.

## Example Prompts

- "Search for archived Cases with Status 'Closed' created in January 2024."
- "Unarchive Account records for Acme Corporation that were archived in Q1 2024."
- "Run the storage analyzer to identify which objects are consuming the most storage."
- "Submit an RTBF erasure request for archived records matching customer@example.com."
- "Anonymize PII in archived Case records associated with Account ID 001xx000003DGbXXXX."

## Available Tools

Archive Connect provides 13 tools for managing archived data through the Headless 360 MCP Server. Tools are organized by capability: search, storage analysis, unarchive, compliance operations, and job monitoring.

### 1. run-archive-global-search — search archived records

Searches archived records by object type, filters, date ranges, and sort criteria.

**Internal name:** `run-archive-global-search`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "sobjectName": {
      "type": "string",
      "description": "API name of the sObject to search in the archive."
    },
    "filters": {
      "type": "array",
      "description": "At least 1 filter condition required; up to 6 allowed. Each filter is {field, value}. Filters are combined with AND logic.",
      "minItems": 1,
      "maxItems": 6
    },
    "dateRange": {
      "type": "object",
      "description": "Single date range {field, from, to}. Both from and to must be full ISO-8601 datetime strings (e.g., '2020-01-01T00:00:00Z').",
      "properties": {
        "field": { "type": "string" },
        "from": { "type": "string", "format": "date-time" },
        "to": { "type": "string", "format": "date-time" }
      }
    },
    "dateRanges": {
      "type": "array",
      "description": "Array of date ranges, each {field, from, to}. Use the special field name 'archive_date' to filter by archive date.",
      "items": {
        "type": "object",
        "properties": {
          "field": { "type": "string" },
          "from": { "type": "string", "format": "date-time" },
          "to": { "type": "string", "format": "date-time" }
        }
      }
    },
    "fields": {
      "type": "array",
      "description": "Field API names to return in the result set.",
      "items": { "type": "string" }
    },
    "pageSize": {
      "type": "integer",
      "description": "Number of records per page. Maximum 1000, default 25.",
      "minimum": 1,
      "maximum": 1000,
      "default": 25
    },
    "sortDirection": {
      "type": "string",
      "description": "Sort order. Accepts 'asc' or 'desc' (case-insensitive), default 'asc'.",
      "enum": ["asc", "desc", "ASC", "DESC"],
      "default": "asc"
    }
  },
  "required": ["sobjectName", "filters"],
  "additionalProperties": false
}
```

Returns HTTP 201 with `{records[], total_result_count, scroll_id, errorMessage, statusCode}`. The `errorMessage` is null on success. When `scroll_id` is `"-1"`, there are no more pages.

### 2. get-archive-global-search-next-page — paginate search results

Retrieves the next page of archived record search results using a scroll cursor from the previous search.

**Internal name:** `get-archive-global-search-next-page`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "scrollId": {
      "type": "string",
      "description": "The scroll cursor returned from the previous search response."
    }
  },
  "required": ["scrollId"],
  "additionalProperties": false
}
```

Returns next page of search results with structure `{records[], total_result_count, scroll_id, errorMessage, statusCode}`.

### 3. run-archive-global-search-with-sharing-rules — search with sharing rules enforced

Archive search optimized for Agentforce agents. Enforces sharing rules and returns results in a rich-text summary format.

**Internal name:** `run-archive-global-search-with-sharing-rules`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "objectName": {
      "type": "string",
      "description": "API name of the sObject to search."
    },
    "filtersJson": {
      "type": "string",
      "description": "JSON-encoded object map of fieldName→value, e.g., '{\"Subject\":\"Foo\",\"Status\":\"New\"}'. Must be an object, not an array."
    },
    "dateField": {
      "type": "string",
      "description": "API name of the date field for temporal filtering."
    },
    "startDate": {
      "type": "string",
      "description": "Start date for the search window (ISO 8601 format)."
    },
    "endDate": {
      "type": "string",
      "description": "End date for the search window (ISO 8601 format)."
    },
    "maxResults": {
      "type": "integer",
      "description": "Maximum number of records to return. Default 100.",
      "default": 100
    }
  },
  "required": ["objectName", "filtersJson"],
  "additionalProperties": false
}
```

Returns `{isSuccess, totalResultCount, records, recordsJson, errorMessage, message, warnings}`. The `records` field contains a rich-text summary of ~5 key fields per record. The `recordsJson` field contains HTML-entity-encoded JSON. The `warnings` field contains schema-validation and auto-fix advisories.

**Note:** Check the `isSuccess` field, not the HTTP status code. Validation failures return HTTP 201 with `isSuccess: false`.

### 4. get-organization-archive-storage-used — get storage consumption

Returns the current archive storage consumption across storage tiers.

**Internal name:** `get-organization-archive-storage-used`

Request Schema:

```json
{
  "type": "object",
  "properties": {},
  "additionalProperties": false
}
```

Returns `{usedStorage[4], availableStorage[4]}`. Two parallel arrays where indices 0/1 represent general storage and 2/3 represent archive-tier storage. Values are in bytes.

**Note:** Interpret per-index rather than as a flat metric. Each index represents a different storage tier and shouldn't be summed together.

### 5. run-analyzer — trigger storage analysis

Triggers the archive analyzer to run immediately and generate a storage readiness report.

**Internal name:** `run-analyzer`

Request Schema:

```json
{
  "type": "object",
  "properties": {},
  "additionalProperties": false
}
```

Returns `{isRunning, message}`. The `isRunning` field is always null; read the `message` field for human-readable status.

**Note:** This is a write operation that is idempotent and non-destructive.

### 6. get-analyzer-report — retrieve analyzer report

Retrieves the latest analyzer report showing archive readiness and storage recommendations.

**Internal name:** `get-analyzer-report`

Request Schema:

```json
{
  "type": "object",
  "properties": {},
  "additionalProperties": false
}
```

Returns `{topRecords[], topFiles[], fileGeneralStorage, dataGeneralStorage, createdDateReport}`. Each item in `topRecords` and `topFiles` contains `{objectName, objectLabel, objectIcon, size, count, usagePercent}`. Storage objects contain `{storageUsed, storageRemaining, usagePercent}`. The `createdDateReport` is in `"DD/MM/YYYY HH:MM:SS"` format.

### 7. run-unarchive — unarchive records

Unarchives archived records back into live Salesforce storage based on search criteria.

**Internal name:** `run-unarchive`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "sobjectName": {
      "type": "string",
      "description": "API name of the sObject to unarchive."
    },
    "filters": {
      "type": "array",
      "description": "Filter criteria identifying which archived records to unarchive."
    },
    "dateRange": {
      "type": "object",
      "description": "Single date range {field, from, to} with full ISO-8601 datetime strings. Omitting this parameter unarchives records based on filters alone with no date constraints.",
      "properties": {
        "field": { "type": "string" },
        "from": { "type": "string", "format": "date-time" },
        "to": { "type": "string", "format": "date-time" }
      }
    }
  },
  "required": ["sobjectName", "filters"],
  "additionalProperties": false
}
```

Returns `{body, errorMessage, statusCode}`. The `body` contains unarchive job details including job ID.

**Note:** This is a write operation that is potentially long-running. Maximum 1000 matched records per request. Maximum 50 unarchive requests per hour per org. Restores the entire archived hierarchy of each matched record.

### 8. run-rtbf — submit RTBF erasure request

Submits a Right To Be Forgotten (RTBF) data erasure request for archived records matching the specified criteria.

**Internal name:** `run-rtbf`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "criteria": {
      "type": "array",
      "description": "Array of {sobject, field, value} criteria. Maximum 10 criteria per request, one per object type. Field and object names are case-insensitive.",
      "maxItems": 10,
      "items": {
        "type": "object",
        "properties": {
          "sobject": { "type": "string" },
          "field": { "type": "string" },
          "value": { "type": "string" }
        }
      }
    }
  },
  "required": ["criteria"],
  "additionalProperties": false
}
```

Returns `{body.request_id, errorMessage, statusCode}`. The `request_id` is a UUID used to track the request via `get-rtbf-status`.

**Warning:** Not reversible. RTBF erasure permanently deletes the matched archived hierarchy. Maximum 10,000 root records erased per org per day. Deletes the entire archived hierarchy of each matched record. Values must be exact matches, not partial. The criterion's record type must have been archived as a root record.

### 9. get-rtbf-status — poll RTBF request status

Polls the status of an RTBF data erasure request to confirm whether personal data has been purged from the archive.

**Internal name:** `get-rtbf-status`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "requestId": {
      "type": "string",
      "description": "The request UUID returned by run-rtbf."
    }
  },
  "required": ["requestId"],
  "additionalProperties": false
}
```

Returns `{body, errorMessage, statusCode}`. The `body` contains RTBF request status details.

### 10. run-masking — submit PII masking request

Submits a masking request to irreversibly anonymize PII in archived records matching the criteria.

**Internal name:** `run-masking`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "criteria": {
      "type": "array",
      "description": "Array of {sobject, field, value} criteria identifying archived records to anonymize. Same structure as RTBF criteria.",
      "items": {
        "type": "object",
        "properties": {
          "sobject": { "type": "string" },
          "field": { "type": "string" },
          "value": { "type": "string" }
        }
      }
    }
  },
  "required": ["criteria"],
  "additionalProperties": false
}
```

Returns `{body.request_id, errorMessage, statusCode}`. The `request_id` is a UUID used to track the masking job via `get-masking-status`.

**Warning:** Not reversible. Anonymization is permanent; original PII values cannot be recovered. Replaces detected PII field values with placeholders (e.g., `"redacted@example.com"`). Permanent and one-time per record. Duplicate requests on an already-masked record are ignored. PII fields are auto-detected; you cannot choose specific fields. Records under legal hold or retention lock are excluded. Cascades to child records in the same hierarchy. Shares the 10,000/day rate limit with RTBF operations. Requires org entitlement; without it, returns `VALIDATION_ERROR` "Masking not allowed for this org".

### 11. get-masking-status — poll masking request status

Polls the status of a masking request to confirm when PII anonymization has completed.

**Internal name:** `get-masking-status`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "requestId": {
      "type": "string",
      "description": "The masking request UUID returned by run-masking."
    }
  },
  "required": ["requestId"],
  "additionalProperties": false
}
```

Returns `{body, errorMessage, statusCode}`. The `body` contains masking request status details. Status reaches `"HANDLED"` when anonymization completes.

### 12. get-archive-execution-details-streaming-url — get job execution log URL

Generates a presigned download URL for an archive job's execution details log file.

**Internal name:** `get-archive-execution-details-streaming-url`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "reportType": {
      "type": "string",
      "description": "The ArchiveActivity Type of the job.",
      "enum": [
        "Archive",
        "Unarchive",
        "Analyzer",
        "Purge",
        "Export-to-external-bucket",
        "Export-and-download"
      ]
    },
    "requestId": {
      "type": "string",
      "description": "The ArchiveActivity Id of a completed, log-producing job (the '8qv...' key)."
    },
    "sobjectName": {
      "type": "string",
      "description": "API name of the sObject associated with the archive job. The backend can self-resolve this."
    }
  },
  "required": ["reportType", "requestId"],
  "additionalProperties": false
}
```

Returns `{url}`. If `url` is not null, it contains a time-limited presigned download URL. If `url` is null, no log was resolved.

### 13. get-archive-failed-records-streaming-url — get failed records log URL

Generates a presigned download URL for an archive job's failed records log file.

**Internal name:** `get-archive-failed-records-streaming-url`

Request Schema:

```json
{
  "type": "object",
  "properties": {
    "reportType": {
      "type": "string",
      "description": "The ArchiveActivity Type of the job.",
      "enum": [
        "Archive",
        "Unarchive",
        "Analyzer",
        "Purge",
        "Export-to-external-bucket",
        "Export-and-download"
      ]
    },
    "requestId": {
      "type": "string",
      "description": "The ArchiveActivity Id of a completed job (the '8qv...' key)."
    },
    "sobjectName": {
      "type": "string",
      "description": "API name of the sObject associated with the archive job."
    }
  },
  "required": ["reportType", "requestId"],
  "additionalProperties": false
}
```

Returns `{url}`. If `url` is not null, it contains a time-limited presigned download URL. If `url` is null, no failed-records log was resolved.

## Understand How Security Works

The Archive Integration User runs every Archive Connect operation. On Hyperforce, the Integration User is the Platform Integration User (PIU). To use a tool, you need the same Archive permissions that the Archive app requires for that action.

Only `run-archive-global-search-with-sharing-rules` filters results by sharing. Its results depend on your Archive sharing configuration and on whether you have the Archive Admin permission set or the Archive Override Widget Sharing Rules user permission. The `run-archive-global-search`, `run-unarchive`, `run-rtbf`, and `run-masking` tools don't filter by record sharing.

For full guidance, see [Security Best Practices](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/best-practices/security-best-practices.md) and [General Best Practices](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/guides/best-practices/general-best-practices.md).

**important:** The RTBF and masking tools are destructive and irreversible. Configure your MCP client to require explicit approval before running these operations.

## Usage Limits

The Archive Connect API has the following operational constraints:

### Rate Limits

- **Unarchive requests:** Maximum 50 requests per hour per org. Each request can match up to 1,000 records.
- **RTBF and masking operations:** Combined maximum of 10,000 root records erased or masked per org per day.
- **Search filters:** Maximum 6 filter conditions per search request.
- **RTBF and masking criteria:** Maximum 10 criteria per request, one per object type.

### Operational Constraints

- **Unarchive scope:** Restores the entire archived hierarchy of each matched record, not just the root record.
- **RTBF and masking scope:** Deletes or anonymizes the entire archived hierarchy of each matched record.
- **Masking permanence:** Anonymization is permanent and one-time per record. Duplicate masking requests on already-masked records are ignored.
- **RTBF permanence:** Data erasure is not reversible. RTBF permanently deletes matched archived records.
- **Legal holds:** Records under legal hold or retention lock are excluded from masking operations.
- **Masking entitlement:** Masking operations require org entitlement. Without it, requests return `VALIDATION_ERROR` "Masking not allowed for this org".
- **Exact value matching:** RTBF and masking criteria require exact field value matches, not partial matches.
- **Root record requirement:** For RTBF, the criterion's record type must have been archived as a root record.

## Related Resources

- [Headless 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/headless-360-mcp.md)
- [Data 360 MCP Server](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/data360-mcp.md)
- [Standard MCP Servers Reference](https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/servers-reference.md)
