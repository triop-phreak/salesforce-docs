---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e5d7a8bb80637d7c8f61ae810c500d178bc347ef7454e6c7353d56b2ba7bebb
title: CartValidationOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-cartvalidationoutput.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartvalidationoutput.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9eea11183f2dfe0598aa328eb7be7d8f06cdc8b844f54842a5e052b377744b9
products:
  - Salesforce Platform
---
# CartValidationOutput

Associate errors to cart entities, such as cart line items, delivery groups, and the like, in a store built with B2B Commerce or D2C Commerce. An example error is “Out of stock.”

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The CartValidationOutput object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### BackgroundOperationId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the background operation that ran the validation.
- **Relationship name:** BackgroundOperation
- **Relationship type:** relationship
- **Refers to:** [BackgroundOperation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-backgroundoperation.html)

### CartId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the related `WebCart`.
- **Relationship name:** Cart
- **Relationship type:** masterdetail
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

### IsDismissed

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the validation process is finished. Default value is `false`.
- **Default value:** false

### Level

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Describes the type of output resulting from the validation process. Possible values are:

- 0 (`Info`)
- 1 (`Error`)
- 2 (`Warning`)
- **Possible values:**
  - **Info** — Info
  - **Error** — Error
  - **Warning** — Warning

### Message

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Defines the message to show in the log when validation is complete. Message can be up to 255 characters.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of this `CartValidationOutput` record. `Name` can be up to 255 characters.

### RelatedEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Foreign key to `WebCart`, `CartItem`, and `CartDeliveryGroup`.
- **Relationship name:** RelatedEntity
- **Relationship type:** polymorphic
- **Refers to:** [CartDeliveryGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartdeliverygroup.html), [CartItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitem.html), [CartTax](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-carttax.html), [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

### RelatedEntityPrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Three-character prefix for the related entity.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The `CartValidationOutput` type.
- **Possible values:**
  - **CartSave** — CartSave — Available in API version 64.0 and later.
  - **Entitlement** — Entitlement
  - **Inventory** — Inventory
  - **Other** — Other
  - **Pricing** — Pricing
  - **Promotions** — Promotions
  - **Shipping** — Shipping
  - **ShippingPromotions** — ShippingPromotions
  - **SystemError** — SystemError
  - **Taxes** — Taxes

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CartValidationOutputChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 58.0.

