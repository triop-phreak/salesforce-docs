---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fa55480ce163bb41b8a8b177d04e49674deca400ade5020f2bf9894baff6920
title: ProfileSkillShare
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-profileskillshare.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskillshare.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b93dffac97b147c05228b03897e915ceb9f9e8ae2347265ced4b27f3b07a1cb6
products:
  - Salesforce Platform
---

# ProfileSkillShare

Represents a sharing entry on a ProfileSkill.

You can only create, edit, and delete sharing entries for standard objects whose `RowCause` field is set to `Manual` or is a custom value. Sharing entries for standard objects with different `RowCause` values are created as a result of your Salesforce org’s sharing configuration and are read-only. For some sharing mechanisms, such as sharing sets, sharing entries aren’t stored at all.

**note:** While Salesforce currently maintains read-only sharing entries for multiple sharing mechanisms, it’s possible that we’ll stop storing certain share records to improve performance. As a best practice, don’t create customizations that rely on the availability of these sharing entries. Any changes to sharing behavior will be communicated before they occur.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Level of access that the User or Group has to the ProfileSkill.

This value must be set to an access level that is higher than the organization’s default access level for ProfileSkill objects.
- **Possible values:**
  - **Read** — Read Only
  - **Edit** — Read/Write
  - **All** — Owner

### ParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the parent object, if any.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [ProfileSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskill.html)

### RowCause

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Reason that this sharing entry exists. If no value is specified, the field defaults to `Manual`. All `RowCause` values except `Manual` and custom values are read-only. After the sharing entry is created, this field can’t be edited.

Valid values include:
- **Default value:** Manual

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the User or Group that has been given access to the ProfileSkill.

This is a polymorphic relationship field.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

This object is read only. It is visible because of constraints to the ProfileSkill object, but it is ignored and does not control which users and groups can view and edit ProfileSkill records owned by other users.

