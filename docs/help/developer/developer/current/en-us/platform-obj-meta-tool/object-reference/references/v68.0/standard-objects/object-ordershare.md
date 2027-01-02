---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15571ba6d3ec92c2467eb48340e40b9ab106bbfa0d66c440fdf7394409e1707a
title: OrderShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-ordershare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordershare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc08284ef6738b2b7b40c142a6cfbe7bc2109145307bc8d151de6dde2fb949af
products:
  - Salesforce Platform
---
# OrderShare

Represents a sharing entry on an Order.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

Introduced in API version 33.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Fields

### OrderAccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the user or group has to the order.
- **Possible values:**
  - **All** — All — Owner. This value isn’t valid when creating, updating, or deleting records.
  - **Edit** — Edit — Read/Write
  - **Read** — Read — Read Only

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the order associated with this sharing entry. This field can't be updated.

This is a relationship field.
- **Relationship name:** Order
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user or group that has been given access to the order. This field can't be updated.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object allows you to determine which users and groups can view or edit orders owned by other users.

If you attempt to create a record that matches an existing record, any modified fields are updated, the system returns the existing record.

