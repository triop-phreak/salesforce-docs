---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f29809ca3df196c9b570895f049ce766f5a967f12ef3f43ad6d200638829ae1
title: SavedPaymentMethodEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-savedpaymentmethodevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-savedpaymentmethodevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d4d7ae1481b4ca14e6d58a816bfe3a298bc3a20b99f17c879b4f8100cecb606
products:
  - Salesforce Platform
---

# SavedPaymentMethodEvent

Represents a saved payment method platform event. Subscribe to these events so you can listen and respond to them when they’re published. For example, create a Salesforce Flow that is triggered when one of these events is published. This object is available in API version 59.0 and later.

## Supported Calls

`describeSObjects()`

## Special Access Rules

To access Salesforce Payments objects, you must have a Salesforce Payments license and Payments must be enabled for your org. Salesforce Payments objects are available only in Lightning Experience.

## Fields

### `ChangeType`

**Type:** picklist

**Properties:** Restricted picklist

**Description:** Type of saved payment method event, which triggers an event notification. You can write code to operate conditionally on the value of this field. For example, you can ignore a create change but get notified of updates. Possible values are:

- `Create` – Saved payment method created.
- `Delete` – Saved payment method deleted.
- `Update` – Saved payment method property changed.

### `SavedPaymentMethodId`

**Type:** reference

**Properties:** Nillable

**Description:** Identifies the SavedPaymentMethod record for which the event occurs. This field is a relationship field.

**Relationship Name:** SavedPaymentMethod

**Relationship Type:** Lookup

**Refers To:** SavedPaymentMethod
