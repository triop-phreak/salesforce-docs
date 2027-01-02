---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0e7314223dd4f3ab822911296b519047105fc37d05e533de7e14507e367618e6
title: InvoiceProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-invoiceprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-invoiceprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6a8683f0864c996fa042858988ee7f1fa346d6ab6c73cd30768c330fce11f4a9
products:
  - Salesforce Platform
---

# InvoiceProcessedEvent

Notifies subscribers when the process started by the `/commerce/billing/invoices` request is complete. The process groups billing schedules by grouping keys and creates one invoice per grouping key. `InvoiceProcessedEvent` is a top-level object that contains a list of `InvoiceProcessedDetailEvents`, where each detail event represents an attempt to create one invoice. This object is available in API version 55.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/InvoiceProcessedEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Subscription Management is enabled.

## Fields

### `CorrelationIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Reserved for future use.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `InvoiceErrorDetailEvent`

**Type:** [InvoiceErrorDetailEvent[]](sforce-api-objects-invoiceerrordetailevent.md)

**Properties:** Nillable

**Description:** Contains information about errors that occurred during processing.

### `InvoiceProcessedDetailEvent`

**Type:** [InvoiceProcessedDetailEvent[]](sforce-api-objects-invoiceprocesseddetailevent.md)

**Properties:** Nillable

**Description:** A list of InvoiceProcessedDetailEvent records. Each record contains information about an attempt to create an invoice from one or more billing schedules that share a grouping key.

### `IsSuccess`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Indicates whether the Create Order from Invoice action was successful. The default value is `false`.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID returned in the `/commerce/billing/invoices` response. Use this ID to identify the event for a specific request.

