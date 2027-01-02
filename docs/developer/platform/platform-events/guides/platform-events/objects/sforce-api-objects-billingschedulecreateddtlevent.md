---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d46bee2b0273ad259ba588775fe78351d1544d90b40430e5dd10bd9813d75fef
title: BillSchdCreatedEventDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-billingschedulecreateddtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-billingschedulecreateddtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 814b44837844f5b9e36854a2bdf1eb413c139cd1d07460358d022efbd183d1d8
products:
  - Salesforce Platform
---

# BillSchdCreatedEventDetail

Contains information about each order item in the `/actions/standardCreateBillingScheduleFromOrderItem` request and any errors that occurred while processing the request. This object is included in an `BillingScheduleCreatedEvent` message. You can't subscribe to `BillSchdCreatedEventDetail` directly. This object is available in API version 55.0 and later.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available when Subscription Management is enabled in your org.

## Fields

### `BillingScheduleId`

**Type:** Id

**Properties:** Nillable

**Description:** If the request was successful, this field contains the ID of the billing schedule for the order item.

### `ErrorCode`

**Type:** string

**Properties:** Nillable

**Description:** If the request wasn’t successful, this field contains the error code.

### `ErrorMessage`

**Type:** string

**Properties:** Nillable

**Description:** If the request wasn’t successful, this field contains the error message.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `IsSuccess`

**Type:** boolean

**Properties:** Nillable

**Description:** Indicates whether the request to create a billing schedule for the order item was successful.

### `OrderItemId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the order item used in the `/actions/standardCreateBillingScheduleFromOrderItem` REST request. This field is a relationship field.

**Relationship Name:** OrderItem

**Relationship Type:** Lookup

**Refers To:** OrderItem

