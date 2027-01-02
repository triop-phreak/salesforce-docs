---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a150bc6afaab07db30bc6055d0ba9056cb5bc9ead9581c058e55ad8ac508326f
title: BriefcaseAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-briefcaseassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-briefcaseassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3285b860c605ce3f09a99473e1bea9174694d4286066ba1a8f50f1f81c3df1b8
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

