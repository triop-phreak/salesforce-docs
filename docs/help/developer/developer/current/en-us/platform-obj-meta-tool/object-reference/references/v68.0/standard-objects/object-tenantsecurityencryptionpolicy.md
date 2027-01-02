---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19d274aed04d96117f0185d2e3ce2b2ed988e8161f994f4dce7b1c0b9f95ecc9
title: TenantSecurityEncryptionPolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityencryptionpolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityencryptionpolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c109ed0f5dade61512155995d0011941712373dc4eca383fca4b87213a122d9
products:
  - Salesforce Platform
---
# TenantSecurityEncryptionPolicy

Stores tenant encryption policy status.

## Version

Introduced in API version 58.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is read-only.

## Fields

### Action

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The action taken on the encryption policy within a tenant. Possible values are:

- `Added`
- `Removed`
- `Updated`

### ActionBy

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** This field is reserved for future use.

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** When the change to the tenant encryption policy status was made.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Unique identifier for this detail record.

### MetricIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the type of metric that was counted. This field is unique within your organization.

### MetricsType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of encryption policy collected by this metric.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the metric for the data collected.

### PolicyName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the policy.

### PolicyStatus

- **Type:** int
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Status of the policy. Possible values are:

- `-1`—No license.
- `0`—Not Enabled.
- `-1`—Enabled

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant with Shield Encryption.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** The name of the tenant that this record is for.

