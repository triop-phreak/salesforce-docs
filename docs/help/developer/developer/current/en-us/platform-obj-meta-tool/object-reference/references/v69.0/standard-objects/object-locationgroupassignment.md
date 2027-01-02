---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5ed5abd9b741de7e6405ac15c2f81fb160949c54f5e7f479dd24b3eb7fcfd34
title: LocationGroupAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-locationgroupassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationgroupassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 113edd85e452cbd9157426b547d7329dd712c35e89dd6aeb71add4d5baa63725
products:
  - Salesforce Platform
---
# LocationGroupAssignment

Represents the assignment of a location to a location group.

You can assign a location to multiple location groups, which associates it with one location group assignment for each location group that it’s assigned to. Each location group assignment represents the relationship between one location and one location group, so a location or location group can be associated with multiple location group assignments.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is only available in Omnichannel Inventory orgs.

## Fields

### LocationExternalReference

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The external reference of the associated location.

### LocationGroupAssignment

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the location group assignment.

### LocationGroupExternalReference

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The external reference of the associated location group.

### LocationGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** (Master-Detail) The associated location group.
- **Relationship name:** LocationGroup
- **Relationship type:** masterdetail
- **Refers to:** [LocationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-locationgroup.html)

### LocationGroupName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The location group name of the associated location group.

### LocationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** (Master-Detail) The associated location.
- **Relationship name:** Location
- **Relationship type:** masterdetail
- **Refers to:** [Location](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-location.html)

### LocationName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 49.0
- **Description:** The name of the associated location.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [LocationGroupAssignmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

