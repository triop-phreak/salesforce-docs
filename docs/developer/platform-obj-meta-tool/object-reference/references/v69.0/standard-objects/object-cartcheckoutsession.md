---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f405970ef879ac036554b9f283943d3cdeacac766ae63b95facd4307db48007
title: CartCheckoutSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-cartcheckoutsession.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartcheckoutsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 540b518232f8924332a65983ff604e1958e02a0d29e3df90f679a6ad0377982d
products:
  - Salesforce Platform
---

# CartCheckoutSession

Represents a checkout session used in Lightning B2B Commerce checkout.

A checkout session is tied to a single web cart, but there can be multiple checkout sessions for a single cart.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### BackgroundOperationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the in progress background operation.
- **Relationship name:** BackgroundOperation
- **Relationship type:** relationship
- **Refers to:** [BackgroundOperation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-backgroundoperation.html)

### IsArchived

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether checkout processing is archived (`true`) or not (`false`). After a session is archived, it can’t be unarchived. Default value is `false`.
- **Default value:** false

### IsError

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Indicates whether the session is in error state (`true`) or not (`false`). Default value is `false`.
- **Default value:** false

### IsProcessing

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Determines whether checkout processing is in progress (`true`) or not (`false`). Default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the checkout session.

### NextState

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The next state of the checkout session.

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of a created order after the checkout session has gone from cart to order.
- **Relationship name:** Order
- **Relationship type:** relationship
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### OrderReferenceNumber

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** Unique reference number the shopper can use to refer to the order. In API version 63.0 and later, LWR stores don't populate this field upon checkout. Instead, the `InitialOrderReferenceNumber` field on the WebCart object is populated.

### State

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The current state of the checkout session.

### WebCartId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the cart that is used to create the checkout session.
- **Relationship name:** WebCart
- **Relationship type:** masterdetail
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

