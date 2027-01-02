---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ef1daf0566e8b039f0a2954919900be1e8ac5ab42187e4ab0317e47a2d4b442
title: PaymentLinkEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-paymentlinkevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlinkevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c49414388e68897dae88c600404bd0280a5a097e96cc997a0713fcd5ee1c227
products:
  - Salesforce Platform
---
# PaymentLinkEvent

Represents a payment link platform event. Subscribe to these events so you can listen and respond to them when they’re published. For example, create a Salesforce Flow that is triggered when one of these events is published.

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
- **Description:** Type of payment link event, which triggers and event notification.
- **Possible values:**
  - **Create** — Create — Payment link created.
  - **Delete** — Delete — Payment link deleted.
  - **Update** — Update — Payment link property changed.

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0

### PaymentLinkId

- **Type:** reference
- **Properties:** Nillable
- **Description:** Type of payment link event. You can write code to operate conditionally on the value of this field. For example, you can ignore a create change but get notified of updates.

This field is a relationship field.
- **Relationship name:** PaymentLink
- **Relationship type:** relationship
- **Refers to:** [PaymentLink](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-paymentlink.html)

### ReplayId

- **Type:** id
- **Properties:** Nillable

