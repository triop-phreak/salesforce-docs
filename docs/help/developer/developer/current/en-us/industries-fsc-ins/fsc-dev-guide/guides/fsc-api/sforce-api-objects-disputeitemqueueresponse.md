---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b66ddf9b1f3b5fa2604f71dea9d3eaf7bb3b17e1efbc95dfdf89576c6985b539
title: DisputeItemQueueResponse
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-disputeitemqueueresponse.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-disputeitemqueueresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a7f47827d81495cb944f630126a0f05e227ddb1090b47a12f37d95d9666a34a
products:
  - Financial Services
---

# DisputeItemQueueResponse

Represents the response received from the job that’s run to fetch the claim details. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DisputeItemId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The Dispute Item that's associated with the queue response.

  This field is a relationship field.

- **Relationship Name**: DisputeItem
- **Relationship Type**: Master-detail
- **Refers To**: DisputeItem (the master object)

### DisputeQueueJobRunId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The Dispute Queue Job Run that's associated with the dispute item queue response.

  This field is a relationship field.

- **Relationship Name**: DisputeQueueJobRun
- **Relationship Type**: Lookup
- **Refers To**: DisputeQueueJobRun

### QueueName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the queue that's the source of the response.

### QueueResponse

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The dispute item claim details received from a queue.

### ResponseProcessingStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Indicates whether the update received for a claim from the queue is processed (true) or not (false).
- **Possible values**:

  - `Completed`
  - `In Progress`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DisputeItemQueueResponseChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [DisputeItemQueueResponseFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [DisputeItemQueueResponseHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [DisputeItemQueueResponseOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [DisputeItemQueueResponseShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
