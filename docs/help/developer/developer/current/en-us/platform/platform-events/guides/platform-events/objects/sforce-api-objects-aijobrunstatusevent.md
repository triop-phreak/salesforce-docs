---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59affb988bf0253fa75707646c57e5c59aa210a97e52ba5a4ae2c52a18d758bf
title: AiJobRunStatusEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-aijobrunstatusevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-aijobrunstatusevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 598be98ebfbf93071346ce60b5d858ca7d56ac2b127c092f2780b76c8f613867
products:
  - Salesforce Platform
---

# AiJobRunStatusEvent

Notifies subscribers when an `AiJobRun` object changes status to `InProgress`, `Completed`, or `Failed`. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Special Access Rules

This object is available to users with access to the [`AiJobRun`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_aijobrun.htm) and [`AiJobRunItem`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_aijobrunitem.htm) standard objects.

## Fields

### `AiJobRunIdentifier`

**Type:** string

**Properties:** Create

**Description:** The ID of the `AiJobRun` associated with this event.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `JobType`

**Type:** picklist

**Properties:** Create, Restricted picklist

**Description:** The method used to create the job run. Possible values are `GeneratePromptAsyncIA` (Flow), or `PromptTemplate` (Apex).

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `Status`

**Type:** picklist

**Properties:** Create, Restricted picklist

**Description:** The `AiJobRunStatus` that the job run changed to. Possible values are `InProgress`, `Completed`, or `Failed`.

### `Target`

**Type:** string

**Properties:** Create, Nillable

**Description:** Represents the `Target` field in `AiJobRun`. A metadata field used to specify job-specific details, such as a `PromptTemplateId`, `PromptTemplateName`, or `ModelId`.

