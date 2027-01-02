---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cb887194091e6660e20473d832c4167ea7acd9893bd16b67e4f7cb7eee4abb80
title: TenantSecurityPolicyChange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecuritypolicychange.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecuritypolicychange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2c1198572cd71897eb98b8bdf7fe2c0c01e695443cbbb77fcd21f0fd7afce79
products:
  - Salesforce Platform
---
# TenantSecurityPolicyChange

Captures policy lifecycle events, such as creation, modification, and deletion, for the tenants that Security Center monitors. This object is available to Security Center subscribers in API version 68.0 and later.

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
- **Description:** The action performed on the policy. Possible values are Added, Removed, and Updated.

### ActionBy

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user who performed the action.

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the action was performed.

### Category

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The category of the policy rule, such as Access, Governance, or Trannsform.

### Consumer

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The consumer of the policy rule, such as Datacloud.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique identifier for this detail record. This field is unique within your organization.

### Effect

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The effect of the policy rule, such as Permit, Deny, or Transform.

### EventDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the policy change event occurred. For example, 2020-01-20T19:12:26.965Z.

### EventIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The unique identifier for the platform event that triggered collection of this record.

### IsMultiOrg

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the policy is replicated across multiple orgs. If `false`, the policy is local to a single org. The default value is `false`.
- **Default value:** false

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
- **Description:** The name of the policy change record.

### PolicyJson

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The full policy definition in JSON format.

### PolicyName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The API name of the policy.

### PolicyRef

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The Salesforce ID of the policy.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant org where the data was captured.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant org.

