---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f8a89d77cb111242dda4e5785024a5e43039bb2fc6ecf551fd5e64c44e67f89
title: TenantSecurityMcpServer
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecuritymcpserver.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritymcpserver.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa1151c9336d1805500d168630eb96214bb23468d24b9a274776d4fabc1d8cff
products:
  - Salesforce Platform
---
# TenantSecurityMcpServer

Stores configuration snapshots and risk scores for third-party MCP (Model Context Protocol) servers connected to a tenant that Security Center monitors. This object is available to Security Center subscribers in API version 68.0 and later.

## Version

Introduced in API version 68.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The event that produced this record. Possible values are Added, Removed, and Updated.

### ActionBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The user who performed the action. This field is null for automated risk score events.

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time of the configuration change or risk score event.

### AddedBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The user who first added the MCP server.

### AddedDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the MCP server was first added.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique identifier for this detail record. This field is unique within your organization.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the type of metric counted. This field is unique within your organization.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of metric that the record represents.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the MCP server record.

### PreviousRiskScore

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The risk score for this MCP server before the most recent risk score update.

### RiskScore

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The calculated risk score for this MCP server when the record was written.

### ServerName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The API developer name of the third-party MCP server.

### ServerUrl

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The endpoint URL of the third-party MCP server.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant org where the data was captured.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant org.

### ToolCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of tools on this server when the record was written.

### Tools

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A JSON array of the tools on this server when the record was written.

