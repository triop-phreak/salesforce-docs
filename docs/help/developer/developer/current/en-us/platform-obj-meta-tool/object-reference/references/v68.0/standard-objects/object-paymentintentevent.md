---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31dd04118e6d01571970212769863e5030bbf988bb3ebeb509aa31a2c571e1e0
title: PaymentIntentEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-paymentintentevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentintentevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46a53d6b751b2658b1b58f2bd17b5370481507d9008b3cc336e459e50f86ec55
products:
  - Salesforce Platform
---
# PaymentIntentEvent

Represents a payment intent platform event. Subscribe to these events so you can listen and respond to them when they’re published. For example, create a Salesforce Flow that is triggered when one of these events is published.

For more information about platform events, see the [Platform Events Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_intro.htm).

## Version

Introduced in API version 59.0.

## Supported Calls

`describeSObjects()`

## Special Access Rules
- To access Salesforce Payments objects, you must have a Salesforce Payments license and Payments must be enabled for your org. Salesforce Payments objects are available only in Lightning Experience.

## Fields

### ChangeType

- **Type:** picklist
- **Properties:** Restricted picklist
- **Description:** Type of payment intent event that triggers an event notification. You can write code to operate conditionally on the value of this field. For example, you can ignore an authorization but get notified of captures.
- **Possible values:**
  - **Authorize** — Authorize — Payment is authorized.
  - **AuthorizeFailure** — AuthorizeFailure — There’s an error preventing the payment authorization
  - **Capture** — Capture — Payment is captured.
  - **CaptureFailure** — CaptureFailure — An error prevented the payment capture.
  - **Refund** — Refund — Payment is refunded.
  - **RefundFailure** — RefundFailure — An error prevented the payment refund.

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0

### PaymentInitiationSourceApplication

- **Type:** picklist
- **Properties:** Nillable, Restricted picklist
- **Introduced:** API version 63.0
- **Description:** Salesforce application initiating the payment.
- **Possible values:**
  - **Collections** — Collections
  - **Commerce** — Commerce
  - **Custom** — Custom
  - **FieldService** — FieldService
  - **OrderManagement** — OrderManagement
  - **Payments** — Payments
  - **Revenue** — Revenue
  - **Sales** — Sales
  - **Scheduler** — Scheduler
  - **Service** — Service

### PaymentInitiationSourceChannel

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 63.0
- **Description:** Identifies the channel in the Payment Initiation Source record for which the event occurs.

### PaymentInitiationSourceId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 63.0
- **Description:** Identifies the Payment Initiation Source record for which the event occurs.

This field is a relationship field.
- **Relationship name:** PaymentInitiationSource
- **Relationship type:** relationship
- **Refers to:** [PaymentInitiationSource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentinitiationsource.html)

### PaymentInitiationSourceProcess

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 63.0
- **Description:** Identifies the process in the Payment Initiation Source record for which the event occurs.

### PaymentIntentGuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 63.0
- **Description:** Identifies the GUID in the Payment Initiation Source record for which the event occurs.

### PaymentIntentId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 63.0
- **Description:** Identifies the PaymentIntent record for which the event occurs.

This field is a relationship field.
- **Relationship name:** PaymentIntent
- **Relationship type:** relationship
- **Refers to:** [PaymentIntent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentintent.html)

### PaymentLinkId

- **Type:** reference
- **Properties:** Nillable
- **Introduced:** API version 63.0
- **Description:** Identifies the payment link record for which the event occurs.

This field is a relationship field.
- **Relationship name:** PaymentLink
- **Relationship type:** relationship
- **Refers to:** [PaymentLink](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlink.html)

### ReplayId

- **Type:** id
- **Properties:** Nillable

