---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9996ca0817e431467b14fa1a690f4ec9da41603e5d249659c5b6a08e91665628
title: Crisis
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-crisis.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-crisis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 128a05c0d6b8796091fc5dfd399a765c77b7554238877eeb10b93896cf7ff7eb
products:
  - Salesforce Platform
---
# Crisis

Represents a major crisis event that affects an Employee in an InternalOrganizationUnit.

Work.com uses this object to track and describe crisis situations.

## Version

Introduced in API version 48.0.

In API version 49.0 and later, this object supports reports, criteria-based sharing rules, and history tracking, plus you can exclude individual fields from custom page layouts.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- To access this object, you must be assigned a Workplace Command Center permission set license and the Provides access to Workplace Command Center features system permission.

## Fields

### CrisisType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The type or category of crisis.
- **Possible values:**
  - **Economic Crisis** — Economic Crisis
  - **Natural Disaster** — Natural Disaster
  - **Pandemic** — Pandemic
  - **War** — War

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The crisis description.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date the crisis ended.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The crisis record name.

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. The date the crisis started.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CrisisHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md): Introduced in API version 49.0.

- [CrisisOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [CrisisShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md): Introduced in API version 49.0.

