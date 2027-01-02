---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23567f2570132cefaa4d4f662f4783e1b1cf3bb42b8f8b791f222a95633d4d3f
title: ExtlRecShrObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extlrecshrobject.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 761586355b3fe18a75c7650ac0947089ba884f26a1bfa70f5b5db9cf63a9b580
products:
  - Salesforce Platform
---
# ExtlRecShrObject

Represents a shared object for Partner Connect.

## Version

Introduced in API version 61.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To see this object, enable Partner Connect or Partner Connect for Vendors. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in Salesforce Help.

## Fields

### DefaultRecordOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the shared record owner. The owner can be a user or a queue, represented by a Group ID.

This field is a polymorphic relationship field.
- **Relationship name:** DefaultRecordOwner
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### ExtlObjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Object type in the external org or system that is part of the object field mapping.
- **Possible values:**
  - **ExtlRecShrLead** — ExtlRecShrLead
  - **ExtlRecShrOpportunity** — ExtlRecShrOpportunity
  - **Lead** — Lead
  - **Opportunity** — Opportunity

### ExtlRecShrCnctId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the external record share connection.

This field is a relationship field.
- **Relationship name:** ExtlRecShrCnct
- **Relationship type:** relationship
- **Refers to:** [ExtlRecShrCnct](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extlrecshrcnct.html)

### ExtlRecShrObjectIndex

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort

### FieldMapStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Exporter’s status of the field mapping.
- **Possible values:**
  - **ActiveMapping** — ActiveMapping
  - **Selected** — Selected
  - **SystemOverride** — SystemOverride

### InternalObjectType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Object type in your org or system used to group field selections and field mappings.
- **Possible values:**
  - **ExtlRecShrLead** — ExtlRecShrLead
  - **ExtlRecShrOpportunity** — ExtlRecShrOpportunity
  - **Lead** — Lead
  - **Opportunity** — Opportunity

