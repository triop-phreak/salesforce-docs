---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 432004032c3174e33dc769e5066a81034adceb0ef75116831663826dba681437
title: BackgroundOperation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-backgroundoperation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-backgroundoperation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0572759e1398c600b8111a100297fa9a05c8fc80f41160b2937d4af631a3a1bd
products:
  - Salesforce Platform
---

# BackgroundOperation

Represents a background operation in an asynchronous job queue.

## Version

Introduced in API version 33.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`

## Special Access Rules
- - BackgroundOperation doesn’t support search.

## Fields

### Error

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The error message for the operation. Applies only if the operation has an error status.

### ExecutionGroup

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Applies only if the operation is merged with other operations into an execution group to be processed in bulk. Identifies the execution group.

### ExpiresAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** After this time, the operation is removed from the asynchronous job queue. Applies only if the operation has a status of complete, canceled, error, or merged.

### FinishedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** When the operation reached the status of completed or error.

### GroupLeaderId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Applies only if the operation is merged with other operations into an execution group to be processed in bulk. Identifies the operation that’s selected as the leader of the execution group.

This field is a relationship field.
- **Relationship name:** GroupLeader
- **Relationship type:** relationship
- **Refers to:** [BackgroundOperation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-backgroundoperation.html)

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Identifies the background operation.

### NumFollowers

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Applies only if the operation is merged with other operations into an execution group to be processed in bulk. Number of other operations that are in the execution group.

### ParentKey

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** Tag that identifies related sets of operations, if any.

### ProcessAfter

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The operation is scheduled to be processed after this time.

### RetryBackoff

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Applies only if the operation has an error status. The first retry is attempted immediately. Each subsequent retry is increasingly delayed according to an exponential expression that’s multiplied by the `RetryBackoff`, in milliseconds.

Specifically, the delay time is `(2n-1)×R`, where `n` is the `RetryCount`, and `R` is the `RetryBackoff`.

The default value for `RetryBackoff` depends on the type of operation. For example, the `RetryBackoff` default for write operations on external objects is 1,000 milliseconds. For write operations, retries are attempted immediately, after 3 seconds, after 7 seconds, after 15 seconds, and so on.

### RetryCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of attempted retries. Applies only if the operation has an error status.

### RetryLimit

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Maximum number of retries to attempt. Applies only if the operation has an error status.

### SequenceGroup

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Identifies the sequence group. Applies only if the operation is merged with other operations into an execution group to be processed in bulk. Within an execution group, operations can be placed into a sequence group to be executed in a specific order.

### SequenceNumber

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Order position within the sequence group. Applies only if the operation is merged with other operations into an execution group to be processed in bulk. Within an execution group, operations can be placed into a sequence group to be run in a specific order.

### StartedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** When the operation started running.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Status of the background operation. The options are:
- **Possible values:**
  - **New** — New
  - **Scheduled** — Scheduled
  - **Canceled** — Canceled
  - **Merged** — Merged
  - **Waiting** — Waiting
  - **Running** — Running
  - **Error** — Error
  - **Complete** — Complete

### SubmittedAt

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** When the operation was added to the job queue.

### Timeout

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Maximum time in milliseconds to wait for results after the operation started running.

### Type

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 52.0
- **Description:** Type of the background operation. The options are:
- **Possible values:**
  - **ApiCatalogPoller** — ApiCatalogPoller
  - **BlockchainEventPoller** — BlockchainEventPoller
  - **CdpMetadataDeploy** — CdpMetadataDeploy
  - **ExternalChangeDataCapture** — ExternalChangeDataCapture
  - **ExternalConnectivityPoller** — ExternalConnectivityPoller
  - **ExternalObject** — ExternalObject
  - **ExternalObjectSync** — ExternalObjectSync
  - **ExternalServiceCallback** — ExternalServiceCallback
  - **MetadataChangesetOperation** — MetadataChangesetOperation
  - **MfgBulkUpdate** — MfgBulkUpdate
  - **PrivateConnectMigration** — PrivateConnectMigration
  - **SingularityAutoSync** — SingularityAutoSync
  - **SingularityMDSSync** — SingularityMDSSync
  - **SingularitySchemaEvolutionTrigger** — SingularitySchemaEvolutionTrigger
  - **SiteTaskCreate** — SiteTaskCreate
  - **SiteTaskPublish** — SiteTaskPublish
  - **Sweeper** — Sweeper
  - **WebCart** — WebCart
  - **XClean** — XClean

### WorkerUri

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** URI of the worker that performed the operation.

Example for a Salesforce Connect OData operation:

```
services/data/v35.0/xds/upsert
```

## Usage

Use the BackgroundOperation object to:

- Monitor the job status of asynchronous operations.
- View errors that are related to the asynchronous operations.
- Extract statistics for the asynchronous job queue.

