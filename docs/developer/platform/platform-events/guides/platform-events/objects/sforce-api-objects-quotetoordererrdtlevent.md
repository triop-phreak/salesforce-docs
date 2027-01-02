---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3830e44ca5fc6f74f490f09f82d7374c991c395845e90a92689ea08322a3f32
title: QuoteToOrderErrDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-quotetoordererrdtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-quotetoordererrdtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d52f008ec08d54cfc51e5073c9632c3c4f4cfd00208689468377da6dbb00031
products:
  - Salesforce Platform
---

# QuoteToOrderErrDtlEvent

Contains information about any errors that occurred while processing the `/actions/standard/createOrderFromQuote` REST request. One `QuoteToOrderErrDtlEvent` record is created for each error that occurred. This object is included in an `QuoteToOrderCompletedEvent` message. You can't subscribe to `QuoteToOrderErrDtlEvent` directly. This object is available in API version 56.0 and later.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available when Subscription Management is enabled.

## Fields

### `ErrorCode`

**Type:** string

**Properties:** Nillable

**Description:** The error code; for example, INVALID_INPUT.

### `ErrorMessage`

**Type:** textarea

**Properties:** Filter, Group, Nillable, Sort

**Description:** Information about the error that occurred during processing.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `PrimaryRecordId`

**Type:** reference

**Description:** The record on which the error occurred; for example, the order that was created by the request.

**Relationship Name:** PrimaryRecord

**Relationship Type:** Lookup

**Refers To:** Asset, Invoice, Order

### `RelatedRecordId`

**Type:** reference

**Properties:** Nillable

**Description:** Optional. A secondary record on which the error occurred; for example, the order item.

**Relationship Name:** RelatedRecord

**Relationship Type:** Lookup

**Refers To:** InvoiceLine, OrderItem

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

