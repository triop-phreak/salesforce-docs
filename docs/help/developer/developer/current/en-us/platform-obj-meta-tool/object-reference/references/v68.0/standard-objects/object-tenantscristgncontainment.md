---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4d22e882f47dc4435b31eb488cbbd0b8c90ff0c77035c08d871ffa5f2ce33a8
title: TenantScrIstgnContainment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-tenantscristgncontainment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantscristgncontainment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e416072be7a16836b7acf9e0b35752421ca563e274e0b4881564617c88fb03ad
products:
  - Salesforce Platform
---
# TenantScrIstgnContainment

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### EventIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### ExecutedTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update

### FailureReason

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### FindingId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** Finding
- **Relationship type:** relationship
- **Refers to:** [TenantSecurityFinding](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityfinding.html)

### InvestigationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** Investigation
- **Relationship type:** relationship
- **Refers to:** [TenantSecurityInvestigation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-tenantsecurityinvestigation.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Security Center Investigation Containment Action.

### Source

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### TargetUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** TargetUser
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

