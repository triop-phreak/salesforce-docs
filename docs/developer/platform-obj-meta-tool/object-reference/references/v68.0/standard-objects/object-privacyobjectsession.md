---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4216d6854cb51f737e42cb35115b6930c2734d434867989078b2571112851ffb
title: PrivacyObjectSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-privacyobjectsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyobjectsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52bcd6d7c09551840b416ee299b331afd0fbf467235fc3633c9ba0160fa87066
products:
  - Salesforce Platform
---
# PrivacyObjectSession

Represents the status of each object being processed in past, ongoing, and scheduled policy jobs in Privacy Center.

See the status of each object as a policy executes. For example, if a Data Management policy includes an Account object and a Contact object, then a PrivacyObjectSession record is created for each object.

Each object in a policy has five potential queues to enter. The first queue captures and stores records targeted by the policy filters. If the first queue run fails to capture every record, then the object goes through three retry attempts to capture the remaining records. The fifth queue stores the record IDs of any records that weren’t captured in any of the four attempts.

This object is Read-only.

## Version

Introduced in API version 57.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available for users with the Privacy Center license and the Manage Privacy Center Policies user permission.

## Fields

### CurrentEntity

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the object in the policy.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Represents the job session record. This is a serialized, automatically generated number field.

### ObjectFailureLog

- **Type:** textarea
- **Properties:** Nillable
- **Description:** This field is reserved for later use.

### ObjectStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The policy execution status for the object.
- **Possible values:**
  - **processing_completed** — processing_completed
  - **processing_failed** — processing_failed
  - **processing_ongoing** — processing_ongoing
  - **processing_pending** — processing_pending
  - **traversal_completed** — traversal_completed
  - **traversal_failed** — traversal_failed
  - **traversal_ongoing** — traversal_ongoing

### PolicyNode

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the object in the serialized policy. This field associates the object session in the policy execution with the coordinating object in the Privacy Center policy.

### Position

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Represents a record’s position in the batch queue for the object being processed.

### PrivacyJobSessionObjectId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the policy job session.

This field is a relationship field.
- **Relationship name:** PrivacyJobSessionObject
- **Relationship type:** relationship
- **Refers to:** [PrivacyJobSession](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-privacyjobsession.html)

### ProcessType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The type of action being executed on the object in the policy.
- **Possible values:**
  - **delete** — delete
  - **mask** — mask
  - **retry_delete** — retry_delete
  - **retry_mask** — retry_mask

### ProcessedFailures

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of records the policy execution failed to process.

### ProcessedSuccesses

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of records the policy execution successfully processed.

### ProcessedTotal

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of records processed in the policy job.

### Processor

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the deletion, masking, or traversal processor executing the policy job.

### Queue

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** This field is reserved for later use.

### QueueLength

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The total number of records in the queue to be processed by the policy job.

### RecordsAffected

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of records processed by the policy job.

### Retry

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The queue number of the retry session after a failed policy execution attempt. Each attempt to retry the policy execution is put into a retry queue.

### TraversalEndTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The end time of the record-capturing phase for the object session.

### TraversalStartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The start time of the record-capturing phase for the object session.

### UniqueConstraint

- **Type:** string
- **Properties:** Filter, Group, idLookup, Nillable, Sort
- **Description:** For internal use only.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PrivacyObjectSessionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [PrivacyObjectSessionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

