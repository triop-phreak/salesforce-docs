---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d048ba7bfe4adc2da5370f45c17ab5f37cec2d2dcaa4750969c6fb0595cd826
title: MerchantAccountEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-merchantaccountevent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchantaccountevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7129f141eda406731a24a844fb97aad39ebde16858b6bc5a95284bfd55b807da
products:
  - Salesforce Platform
---
# MerchantAccountEvent

Represents a merchant account platform event. Subscribe to these events so you can listen and respond to them when they’re published. For example, create a Salesforce Flow that is triggered when one of these events is published.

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
- **Description:** Type of merchant account event, which triggers an event notification. You can write code to listen to operate conditionally on the value of this field. For example, you can ignore a create change but get notified of updates.
- **Possible values:**
  - **Create** — Create — Merchant account is created.
  - **Disable** — Disable — The account is deactivated. For example, the payment provider or the merchant disables an account due to fraudulent activity.
  - **PaymentEnable** — PaymentEnable — The account is active and ready to receive payments.
  - **PayoutEnable** — PayoutEnable — The account is ready to receive payouts.
  - **Update** — Update — Merchant account property change occurs.

### EventUuid

- **Type:** string
- **Properties:** Nillable
- **Introduced:** API version 52.0

### MerchantAccountId

- **Type:** reference
- **Properties:** Nillable
- **Description:** Identifies the merchant account for which the event occurs.

This field is a relationship field.
- **Relationship name:** MerchantAccount
- **Relationship type:** relationship
- **Refers to:** [MerchantAccount](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-merchantaccount.html)

### ReplayId

- **Type:** id
- **Properties:** Nillable

