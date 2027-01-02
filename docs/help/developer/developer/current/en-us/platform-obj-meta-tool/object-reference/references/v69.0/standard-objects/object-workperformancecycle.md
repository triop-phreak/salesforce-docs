---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f604c5501822411f02491b5debff527a1176b93c876330a46028622ede1567d
title: WorkPerformanceCycle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workperformancecycle.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workperformancecycle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 72607ed24e85a878f60d2d25007870cdd280d24f0b8f2b25d970459106a3d915
products:
  - Salesforce Platform
---
# WorkPerformanceCycle

Represents feedback that is gathered to assess the performance of a specific set of employees.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActivityFrom

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The date that you want to start filtering the WDC objects to help requesters create accurate summaries. The start of the evaluation period.

### ActivityTo

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The date that you want to stop filtering the WDC objects to help requesters create accurate summaries. The end of the evaluation period.

### CurrentTask

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The current task that the performance summary cycle is engaged in, including deploying and sharing.

### LastManagerRequestsSharedDate

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when all manager requests are set to be shared.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time stamp that indicates when the current user last viewed a record that is related to this WorkPerformanceCycle.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time stamp that indicates when the current user last viewed this WorkPerformanceCycle. If this value is null, this record might have been only referenced (`LastReferencedDate`) and not viewed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the performance summary cycle that employees will participate in. This name is created by the administrator and is visible on all respective notifications and in the UI.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** ID of the owner of the WorkPerformanceCycle.

### State

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The state that the performance summary cycle is in. Available pick list values:

- Setup: The summary is in draft.
- In Progress: The summary is deployed and people are answering the questions that were created.
- Finished: The summary is no longer in progress.
- Error: The summary encountered an error.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [WorkPerformanceCycleFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [WorkPerformanceCycleHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [WorkPerformanceCycleOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [WorkPerformanceCycleShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

