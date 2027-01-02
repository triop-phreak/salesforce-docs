---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3361a275cca0618edc1fc51ca09634caf492b1903d65d0fa7793e2cdfea7877
title: DatasetExportEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-datasetexportevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-datasetexportevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb4a96df260c3ad8ccd5ebda3ea1e15c680aa53b5e3c5c26ddd8c450dc1d5e17
products:
  - Salesforce Platform
---

# DatasetExportEvent

Notifies subscribers on the export of an Analytics dataset. This object is available in API version 41.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/DatasetExportEvent`

## Special Access Rules

DatasetExportEvent is available only if the CRM Analytics license is enabled.

## Event Delivery Allocation Enforced

No

## Fields

### `DataflowInstanceId`

**Type:** string

**Properties:** Create, Nillable

**Description:** The ID of the dataflow instance for the dataset.

### `DataflowExportId`

**Type:** string

**Properties:** Create, Nillable

**Description:** The ID of the dataset export.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `Message`

**Type:** string

**Properties:** Create, Nillable

**Description:** The message for the dataset export.

### `Owner`

**Type:** string

**Properties:** Create, Nillable

**Description:** The owner of the dataset export.

### `PublisherInfo`

**Type:** string

**Properties:** Create, Nillable

**Description:** The publisher information for the dataset export.

### `PublisherType`

**Type:** picklist

**Properties:** Create, Nillable, Restricted picklist

**Description:** The publisher type for the dataset export. Values include:

-   `EinsteinDiscovery`

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `Status`

**Type:** picklist

**Properties:** Create, Nillable, Restricted picklist

**Description:** The status the dataset export. Values include `Cancelled`, `Completed`, `Failed`, `InProgess`, or `New`.

