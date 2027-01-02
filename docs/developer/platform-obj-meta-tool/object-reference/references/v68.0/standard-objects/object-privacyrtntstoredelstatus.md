---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fa5cf08d162285ba6280b50e47d098e877854ccfc31802316fb08df5815b6ff
title: PrivacyRtntStoreDelStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-privacyrtntstoredelstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyrtntstoredelstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e012688c31cdab500c8afcce891d38dfa71d1c276938994a46461f526547e663
products:
  - Salesforce Platform
---
# PrivacyRtntStoreDelStatus

Represents the status of retention store deletion operations in Privacy Center.

## Version

Introduced in API version 60.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Assigned automatically when each retention store deletion status record is inserted. It can't be set directly, and it can't be modified after the record is created.

### ObjectState

- **Type:** textarea
- **Properties:** Nillable
- **Description:** Stores state information for the deletion operation.

### PrivacyRetentionStatus

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The current status of the retention store deletion operation.
- **Possible values:**
  - **del_req_invalid** — del_req_invalid — Delete Request Is Invalid
  - **obj_del_cancelled** — obj_del_cancelled — Object Delete Request Is Canceled
  - **obj_del_complete** — obj_del_complete — Object Deletion Complete
  - **obj_del_failures** — obj_del_failures — Object Deletes Completed with failures
  - **obj_del_in_progress** — obj_del_in_progress — Object Deletion In Progress
  - **store_del_cancelled** — store_del_cancelled — Store Delete Request Is Canceled
  - **store_del_complete** — store_del_complete — Store Deletion Complete
  - **store_del_enqueued** — store_del_enqueued — Store Deletion Enqueued
  - **store_del_failures** — store_del_failures — Store Delete Completed with failures
  - **store_del_in_progress** — store_del_in_progress — Store Deletion In Progress

### PrivacyRetentionStoreType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of retention store being tracked for deletion.
- **Possible values:**
  - **Object** — Object
  - **Organization** — Organization

### RetentionStoreOrganizationId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the Organization associated with this retention store deletion operation. This is a relationship field.
- **Relationship name:** RetentionStoreOrganization
- **Relationship type:** relationship
- **Refers to:** [Organization](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-organization.html)

