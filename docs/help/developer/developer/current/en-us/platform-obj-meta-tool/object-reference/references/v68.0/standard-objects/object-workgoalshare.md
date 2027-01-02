---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f9d12d66360bb43c47f419d965598b4e89c398d0c5052161f37bdceff518588
title: WorkGoalShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workgoalshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workgoalshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 44d34f1fb59be0002b90f4b679570b2f597a7d79da558c066c6d5dee80612d13
products:
  - Salesforce Platform
---

# WorkGoalShare

Represents a sharing entry on a WorkGoal object.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Version

This object has been deprecated as of API version 35.0. Use the GoalShare object to query information about sharing for WDC goals.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The user’s or group’s level of access to the goal. The possible values are:

- Read
- Edit
- All: This value is not valid when you create, update, or delete records

This field must be set to an access level that is higher than the organization’s default access level for goals.
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write
  - **All** — Owner

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the WorkGoal object that is associated with this sharing entry.
- **Relationship name:** Parent
- **Relationship type:** relationship

### RowCause

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Valid values include:
- **Default value:** Manual

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the user or group that was given access to the goal. This field can’t be updated.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

