---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd3a449b127f0ab6f5f7f88d9dc953b51e2d7b6c3707d7958bda40aeb4f374dd
title: ProgramProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-programproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-programproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3fd97d5338ca1c93757e640b1cd8b63635747ad33bbf6e1b70138ea48dfa0d9
products:
  - Salesforce Platform
---
# ProgramProduct

Represents a junction between Program and Product2. This will hold Product2 values related to a Program.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the ProgramProduct object.

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The Product2 object associated with the Program.

This field is a relationship field.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProgramId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The Program parent object associated with the record.

This field is a relationship field.
- **Relationship name:** Program
- **Relationship type:** relationship
- **Refers to:** Program

### RequiredDocuments

- **Type:** multipicklist
- **Properties:** Create, Filter, Nillable, Update
- **Introduced:** API version 59.0

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Specifies the status of the ProgramProduct object.
- **Possible values:**
  - **Active** — Active
  - **Inactive** — Inactive
  - **Pending For Approval** — Pending For Approval

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProgramProductChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ProgramProductFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProgramProductHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProgramProductOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ProgramProductShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

