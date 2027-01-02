---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 718b725368d8f02b41c593dfc0e77483db767a5e511921dc43d77e2ecb5835e4
title: BriefcaseAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-briefcaseassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-briefcaseassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b67c57e95615a8a28910cafa623eb875475882c3ffbf7d08942f4f269abd4806
products:
  - Salesforce Platform
---

# BriefcaseAssignment

Represents the assignment of a briefcase definition to selected users and user groups.

Use this object to assign selected records for users and groups to view offline. Briefcase objects are available in orgs that have Briefcase Builder and Field Service enabled.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### BriefcaseId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the briefcase definition. Label is **Briefcase Definition ID**.
- **Relationship name:** Briefcase
- **Relationship type:** relationship
- **Refers to:** [BriefcaseDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-briefcasedefinition.html)

### UserOrGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the user or group requiring access to the briefcase. Label is **User or Group ID**.
- **Relationship name:** UserOrGroup
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BriefcaseAssignmentChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

