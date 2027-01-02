---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a3796a90101379df74c32c2cc51ddc3f0f58ffecf2c3ffa0678f736f8bc05d4
title: OrderAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 55990dc5be4554a18328693fdeb67a7bc0519613a1d17f9af10a869482c351cf
products:
  - Salesforce Platform
---
# OrderAction

Indicates the type of order, such as a new sale or a cancellation.

## Version

Introduced in API version 55.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if Subscription Management is enabled in your org.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name given to the order action.

### OrderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The order containing the order item that implements the business action.

This is a relationship field.
- **Relationship name:** Order
- **Relationship type:** masterdetail
- **Refers to:** [Order](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-order.html)

### SourceAssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The asset that is changed as a result of the business action. For example, the asset that is being canceled.

This is a relationship field.
- **Relationship name:** SourceAsset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### Subtype

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The subtype of the action on the order line item.

This field is available with Revenue Cloud in API version 64.0 and later.
- **Possible values:**
  - **FieldAmendment** — FieldAmendment
  - **Rollback** — Rollback
  - **StartDateAdjustment** — StartDateAdjustment
  - **TransferFrom** — TransferFrom
  - **TransferTo** — TransferTo

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The business action that created the order product.
- **Possible values:**
  - **Add** — Add
  - **Amend** — Amend
  - **Cancel** — Cancel
  - **No Change** — No Change
  - **Renew** — Renew
  - **Transfer** — Transfer — Available with Revenue Cloud in API version 65.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [OrderActionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [OrderActionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

