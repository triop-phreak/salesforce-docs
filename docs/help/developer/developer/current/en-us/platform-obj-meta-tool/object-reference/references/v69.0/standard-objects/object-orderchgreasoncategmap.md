---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 261df0f283164f2298c4451965ac8f1e513178da7ce6172e9c494841884ec25b
title: OrderChgReasonCategMap
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderchgreasoncategmap.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderchgreasoncategmap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8dcabd60e70e6d3d738ea9d46f87b9c3ada18f32f09ad5f47c0a1a43c4006517
products:
  - Salesforce Platform
---
# OrderChgReasonCategMap

The mapping between an order change reason and a service flow category.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The service flow that reasons are being categorized by.
- **Possible values:**
  - **Cancel** — Cancel
  - **CancelAll** — CancelAll
  - **CancelFee** — CancelFee
  - **Discount** — Discount
  - **Exchange** — Exchange
  - **RMA** — RMA
  - **Return** — Return
  - **ReturnFee** — ReturnFee

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the mapping.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether the category mapping is active.

The default value is `false`.
- **Default value:** false

### IsAvailableForExternalUser

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether the mapping can be accessed and used by external users.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the mapping.

### Reason

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The order change reason that’s being categorized.

The default value is `Damaged`.
- **Possible values:**
  - **Damaged** — Damaged (default)
  - **DoorLocked** — DoorLocked
  - **IncorrectPrice** — IncorrectPrice
  - **Rejected** — Rejected
  - **WrongItem** — WrongItem
- **Default value:** Damaged

