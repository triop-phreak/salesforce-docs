---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e92b5e78fcdfc7d5d377172dbb5fe7febe7a6f8fb09b3d549fb377da1061289b
title: WorkOrderShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workordershare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workordershare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: caba3a67b3f0497e546a981f65f6f6c3252c234adb54f45c97144fc408610505
products:
  - Salesforce Platform
---

# WorkOrderShare

Represents a sharing entry on a work order.
You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

Introduced in API version 36.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- Work orders or Field Service must be enabled in your organization. External users can’t access this object.

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the user or group has to the work order. Set to an access level that is at least equal to the organization’s default work order access level.
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write
  - **All** — Owner (This value isn’t valid for create or update calls.)

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The work order associated with the sharing entry.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [WorkOrder](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workorder.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited. Valid values include:
- **Default value:** Manual

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** (Read Only) ID of the user or group that has access to the work order.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

