---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd1861510d4e936acaf46f25126368eb2841ca09f8ef1aa90d5f46bd9eddc2cf
title: TenantSecurityEncryptedField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantsecurityencryptedfield.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityencryptedfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eeb9ea0b50a2f74481e1510bfc18f41f2dc7b5313ebee1e8ffad11f9c73c48a7
products:
  - Salesforce Platform
---
# TenantSecurityEncryptedField

Represents fields encrypted under your Shield Platform Encryption policy.

## Version

Introduced in API version 61.0.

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
- **Description:** The date when the change to the tenant encryption policy status was made.

### DetailIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Unique identifier for this detail record.

### EncryptionType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of encryption for the field.

### FieldName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the encrypted field.

### FieldType

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of field being encrypted.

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

### ObjectName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the object for this encrypted field.

### Tenant

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The ID of the tenant with Shield Encryption.

### TenantName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the tenant that this record is for.

