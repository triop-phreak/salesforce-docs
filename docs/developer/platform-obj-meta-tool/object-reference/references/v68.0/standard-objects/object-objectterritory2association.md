---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b19599dfa4384403613fa00394d9366506203431450897f7a00144eb68aef647
title: ObjectTerritory2Association
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-objectterritory2association.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectterritory2association.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7d103cb21a70fbe41479276cbabec994eb88c7c8a83b14e0efbe1a4141d77fea
products:
  - Salesforce Platform
---
# ObjectTerritory2Association

Represents an association (by assignment) between a territory and an object record such as an account or a lead.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Available after enabling Sales Territories.
- Standard and partner users can access this object. If a territory model is in `Active` state, any standard or partner user can view that model, including its territories and assignment rules. For territories in an active model, any standard or partner user can view assigned records and assigned users subject to your sharing settings.
- If you delete associations, you can query them for up to 12 hours. Keep in mind that deleted associations bypass the recycle bin.

## Fields

### AssociationCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** The means by which the record was associated with the territory. User interface field label is `Method`.
- **Possible values:**
  - **Territory2AssignmentRule** — Territory2AssignmentRule — Territory assignment rule association
  - **Territory2Manual** — Territory2Manual — Manual association

### ObjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the object assigned to the territory.

| Object | Availability |
| --- | --- |
| Account | API version 30.0 and later |
| Lead | API version 55.0 and later |

This is a polymorphic relationship field.
- **Relationship name:** Object
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), FtestMain, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html)

### SobjectType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of the object.
- **Possible values:**
  - **Account** — Account
  - **Lead** — Lead

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the territory that the record is assigned to.

This is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

