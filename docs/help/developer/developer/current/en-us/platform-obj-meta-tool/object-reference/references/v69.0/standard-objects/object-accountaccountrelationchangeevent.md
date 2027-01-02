---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4524a2e8cc7747bf61182e46c542d54cab359df73fa38286929a84759c477e0e
title: AccountAccountRelationChangeEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountaccountrelationchangeevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountaccountrelationchangeevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e07e5419ec8143041ddc6241310f58a16aa3a40675136e49a1e2870269c8360
products:
  - Salesforce Platform
---

# AccountAccountRelationChangeEvent

## Version

Introduced in API version 63.0.

## Supported Calls

`describeSObjects()`, `retrieve()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** AccountId
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### ChangeEventHeader

- **Type:** complexvalue

### DeclarationType

- **Type:** multipicklist
- **Properties:** Nillable
- **Introduced:** API version 61.0

### EndDate

- **Type:** date
- **Properties:** Nillable

### HierarchyType

- **Type:** picklist
- **Properties:** Defaulted on create, Nillable, Restricted picklist

### InternalOrganizationUnitId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 67.0
- **Relationship name:** InternalOrganizationUnitId
- **Relationship type:** relationship
- **Refers to:** [InternalOrganizationUnit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-internalorganizationunit.html)

### IsActive

- **Type:** boolean
- **Properties:** Defaulted on create
- **Default value:** false

### IsPrimaryRelationship

- **Type:** boolean
- **Properties:** Defaulted on create
- **Introduced:** API version 67.0
- **Default value:** false

### IsShareholder

- **Type:** boolean
- **Properties:** Defaulted on create
- **Introduced:** API version 61.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create
- **Description:** The name of the AccountAccountRelationChangeEvent.

### PartyRoleRelationId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** PartyRoleRelationId
- **Relationship type:** relationship
- **Refers to:** PartyRoleRelation

### RelatedAccountId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** RelatedAccountId
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### RelatedInverseRecordId

- **Type:** reference
- **Properties:** Nillable
- **Relationship name:** RelatedInverseRecordId
- **Relationship type:** relationship
- **Refers to:** AccountAccountRelation

### ReplayId

- **Type:** string
- **Properties:** Nillable

### ShareholderHierarchyLevel

- **Type:** int
- **Properties:** Nillable
- **Introduced:** API version 61.0

### ShareholderHierarchyRole

- **Type:** picklist
- **Properties:** Nillable
- **Introduced:** API version 61.0

### ShareholderType

- **Type:** multipicklist
- **Properties:** Nillable
- **Introduced:** API version 61.0

### StartDate

- **Type:** date
- **Properties:** Nillable

### TotalSharePercent

- **Type:** percent
- **Properties:** Nillable
- **Introduced:** API version 61.0

### UUID

- **Type:** string
- **Properties:** Nillable

