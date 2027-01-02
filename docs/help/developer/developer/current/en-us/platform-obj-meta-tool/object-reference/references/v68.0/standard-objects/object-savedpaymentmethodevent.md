---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 548b18d6d24544926c4c140a19ce7d2ee6a9cbc0f6b46588f4d837d34d8603b7
title: SavedPaymentMethodEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-savedpaymentmethodevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethodevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b4e25548c48141d6c87fe97054987b9f0530d4ebbb35ea75e4541efb19cf4e9
products:
  - Salesforce Platform
---
# SavedPaymentMethodEvent

Represents a saved payment method platform event. Subscribe to these events so you can listen and respond to them when they’re published. For example, create a Salesforce Flow that is triggered when one of these events is published.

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
- **Description:** Type of saved payment method event, which triggers an event notification. You can write code to operate conditionally on the value of this field. For example, you can ignore a create change but get notified of updates.
- **Possible values:**
  - **Create** — Create — Saved payment method created.
  - **Delete** — Delete — Saved payment method deleted.
  - **Update** — Update — Saved payment method property changed.

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0

### ReplayId

- **Type:** id
- **Properties:** Nillable

### SavedPaymentMethodId

- **Type:** reference
- **Properties:** Nillable
- **Description:** Identifies the SavedPaymentMethod record for which the event occurs.

This field is a relationship field.
- **Relationship name:** SavedPaymentMethod
- **Relationship type:** relationship
- **Refers to:** [SavedPaymentMethod](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-savedpaymentmethod.html)

