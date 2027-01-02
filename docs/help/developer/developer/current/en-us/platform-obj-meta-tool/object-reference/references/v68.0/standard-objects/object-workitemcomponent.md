---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f373620b573413261cce310283b4e051548f454fbddef2727831cc9261a4b92
title: WorkItemComponent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-workitemcomponent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workitemcomponent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a74f77bd6b97ce80c16ffff78642d84a120baa905510e1c19aa8f92650f866f
products:
  - Salesforce Platform
---
# WorkItemComponent

Represents a metadata component or configuration data record that’s linked to a WorkItemComponentList record in a Lifecycle Center project. The record includes details such as the change type, metadata member, and change tracking information.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChangeType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of change applied to the component or configuration data record. The default value is `NEW`.

The default value is `NEW`.
- **Possible values:**
  - **CHANGE** — CHANGE — An update to an existing component or configuration data record.
  - **DATA** — DATA — A configuration data record change.
  - **DELETE** — DELETE — A destructive change that removes the component or configuration data record.
  - **MANUAL** — MANUAL — A component or configuration data record added manually by you. requiring manual deployment steps.
  - **NEW** — NEW (default) — A new component or configuration data record.
- **Default value:** NEW

### ChangedBy

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name or identifier of the user who made the change in the development environment.

### ChangedOn

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date an time when the change occurred.

### MemberName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the metadata component or configuration data record. For example, `MyCustomTrigger`.

### MemberType

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The type of metadata component. For example, ApexClass, CustomObject, or Layout.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique, automatically generated name of the work item component record. For example, `WIC-XXXXXXXXX`.

### NumberOfRecords

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The number of records included in the tracked change.

### VersionNumber

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The version number for the component or configuration data record.

### WorkItemComponentListId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent `WorkItemComponentList` record that this component belongs to. This is a relationship field.

This field is a relationship field.
- **Relationship name:** WorkItemComponentList
- **Relationship type:** masterdetail
- **Refers to:** WorkItemComponentList

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkItemComponentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [WorkItemComponentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

