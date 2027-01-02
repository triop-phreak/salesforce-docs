---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89b2200a43689fd8d57a7e55b184affe686b687bc0ce7fa593facf7b08987267
title: BatchJobStatusChangedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/sforce-api-objects-batchjobstatuschangedevent.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-batchjobstatuschangedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c0623663138c3b0d8a16eb4f345f19d98b2c22ff07b053ae914e2b6c1d84174
products:
  - Industry Solutions
---

# BatchJobStatusChangedEvent

Notifies subscribers of when a batch job is completed in a flow. This object is available in API version 51.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

| Subscriber | Supported? |
| ---------- | ---------- |
| Flows      | Yes        |

## Special Access Rules

To know the permissions needed to access this event, See [User Permissions for Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm) or [User Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Fields

### BatchJob

- **Type**: string
- **Description**: The unique identifier of the batch job.

### BatchJobDefinition

- **Type**: string
- **Properties**: Nillable
- **Description**: The unique identifier of the batch job's definition.

### EndDateTime

- **Type**: dateTime
- **Properties**: Nillable
- **Description**: The timestamp for when the batch job execution is complete.

### EventUuid

- **Type**: string
- **Properties**: Nillable
- **Description**: A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### ReplayId

- **Type**: string
- **Properties**: Nillable
- **Description**: Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### StartDateTime

- **Type**: dateTime
- **Properties**: Nillable
- **Description**: The timestamp for when the batch job execution is started.

### Status

- **Type**: picklist
- **Properties**: Restricted picklist
- **Description**: The status of the batch job.
- **Possible values**:

  - `Canceled`—Canceled
  - `Failure`
  - `Success`
