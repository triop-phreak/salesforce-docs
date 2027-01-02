---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b169e3b0eaeed448929da1b6ea6fc3320e3a73d704674d88adde01fbf3bc36f
title: TenantSecurityRiskSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-tenantsecurityriskspec.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityriskspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aba4dc92a9a4662dafe9b339f6665367b08fd878ecfe1edb9538afd985670f63
products:
  - Salesforce Platform
---
# TenantSecurityRiskSpec

Represents the configuration of a monitored risk type for a tenant in Security Center, including the risk level and the measurement scope. This object is available to Security Center subscribers in API version 68.0 and later.

## Version

Introduced in API version 68.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the risk specification.

### RiskDescription

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the risk configuration.

### RiskLevel

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The level of risk, such as High, Medium, or Low.

### RiskSpecConfig

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A JSON representation that stores the risk specification configuration.

### RiskType

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The type of risk being configured.

### Scope

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** An explanation of what the risk specification measures, based on the selected risk type.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The ID of the configured tenant.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the configured tenant.

