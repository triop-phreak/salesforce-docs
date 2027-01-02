---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dcce752e9561f5b6d5a5ea680b7bd21ffc72d19d5a4818d09dd6c74c33ebab9
title: ObjectMilestoneTask
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-objectmilestonetask.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-objectmilestonetask.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d8e6ce098c9e17ee136b83319660baca4b24c5034474e56e7007c8e9ff7ce91
products:
  - Energy and Utilities
---

# ObjectMilestoneTask

Represents the association between a milestone and the actions triggered by it, such as tasks, action plans, and workflows. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EntityMilestoneId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the object milestone associated with the action. This field is a relationship field.
-   **Relationship Name**: EntityMilestone
-   **Relationship Type**: Master-detail
-   **Refers To**: EntityMilestone (the master object)

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the object milestone action is active.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the object milestone action record.
