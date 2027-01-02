---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c24fad4d94f39a455cd6e72f1f8ce16b0a0c57a3785a2ad256b28ace78f5353
title: ProcessExceptionEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-processexceptionevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-processexceptionevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7203f0e3612756dccfeff5963212e604c8386925958f8c2ddef0dd6a5720a49c
products:
  - Salesforce Platform
---

# ProcessExceptionEvent

Notifies subscribers of errors that occur during payment processing (capture, apply, and refund) on an order summary. Use this event to trigger subscribers such as flows in your order workflow. This object is available in API version 50.0 and later.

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

`/event/ProcessExceptionEvent`

## Event Delivery Allocation Enforced

Yes

## Fields

### `AttachedToId`

**Type:** reference

**Properties:** Create

**Description:** ID of the object associated with the ProcessException. This field is a polymorphic relationship field.

**Relationship Name:** AttachedTo

**Relationship Type:** Lookup

**Refers To:** CreditMemo, FulfillmentOrder, Invoice, Order, OrderItem, OrderItemSummary, OrderPaymentSummary, OrderSummary, Payment, PaymentAuthorization, Refund, ReturnOrder, WebCart, WebStore

### `BackgroundOperationId`

**Type:** reference

**Properties:** Create, Nillable

**Description:** The operation where the exception occurred. This field is a relationship field.

**Relationship Name:** BackgroundOperation

**Relationship Type:** Lookup

**Refers To:** BackgroundOperation

### `Description`

**Type:** textarea

**Properties:** Create, Nillable

**Description:** Detailed description of the ProcessException.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### `ExceptionType`

**Type:** picklist

**Properties:** Create

**Description:** Process type that caused the exception. Possible values are:

-   `Commerce Inventory Delete Reservation Failed` This value is reserved for future use.
-   `Commerce Inventory Update Reservation Failed` This value is reserved for future use.
-   `OM Apply Failed`
-   `OM Capture Failed`
-   `OM Cancel All Order Item Summaries Failed`
-   `OM Refund Failed`
-   `OM RMA Failed` This value is available in API v52.0 and later.
-   `Order Activation Failed`
-   `Order Item Summary To Asset Failed`
-   `Order To Asset Failed`
-   `Order To Billing Schedule Failed`
-   `Place Order Failed` This value is available in API v57.0 and later.

### `ExternalReference`

**Type:** string

**Properties:** Create, Nillable

**Description:** Description of external entities associated with the ProcessException.

### `Message`

**Type:** string

**Properties:** Create

**Description:** Short description of the ProcessException

### `OrderSummaryId`

**Type:** reference

**Properties:** Create, Nillable

**Description:** ID of the OrderSummary associated with the ProcessException. The ProcessException component is displayed on this OrderSummary. This field is a relationship field.

**Relationship Name:** OrderSummary

**Relationship Type:** Lookup

**Refers To:** OrderSummary

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `Severity`

**Type:** picklist

**Properties:** Create, Defaulted on create, Nillable

**Description:** Severity of the ProcessException. Each severity value corresponds to one severity category. You can customize the severity picklist to represent your business processes. If you customize the severity picklist, include at least one severity value for each severity category. Severity is set to Null when creating events for payment failures. Possible values are: Values are `High`, `Low`, or `Null`. The default value is `High`.

