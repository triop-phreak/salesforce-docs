---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2545c7efd9835dabd17c12ae1bd50368d70a2d1e51bf47110f4405daaeb763c9
title: UserAssistanceCapability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userassistancecapability.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userassistancecapability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 212a26d9d8201c3634f969de7685f61d97bbbd1a57030ece73b9ebdcebdc62aa
products:
  - Salesforce Platform
---
# UserAssistanceCapability

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CapabilityType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### ConnectionSet

- **Type:** multipicklist
- **Properties:** Create, Filter, Nillable, Update

### CronExpression

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ExecutionPlan

- **Type:** textarea
- **Properties:** Create, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the UserAssistanceCapability.

### TimeZone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### UserAssistanceCpblTmplId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** UserAssistanceCpblTmpl
- **Relationship type:** relationship
- **Refers to:** [UserAssistanceCpblTmpl](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userassistancecpbltmpl.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

