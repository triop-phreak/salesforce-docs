---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bab87f1f68acd7b56614d9b017084afef9a8ccef3eedfabe47e5b1fd4177a836
title: TenantSecurityConfigAgent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityconfigagent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityconfigagent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc47f39196e146da4abf71f25300bc4bf9c59ea6045e410f5de1db555fee51f7
products:
  - Salesforce Platform
---
# TenantSecurityConfigAgent

Stores metric details related to implemented Agentforce Agents

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available for Security Center subscribers. This object is read-only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The action taken on the configured agent within a tenant.

### ActionBy

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user who made this change.

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date this action was taken.

### AgentName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the configured agent.

### AgentType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of agent.

### AssignedTopics

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The list of agent topics.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the individual detail record. This field is unique across all tenants.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the type of metric that was counted. This field is unique within your organization.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of data collected.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The API name of the agent.

### Status

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The status, active or inactive, of the agent version.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the tenant.

### Version

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version number.

