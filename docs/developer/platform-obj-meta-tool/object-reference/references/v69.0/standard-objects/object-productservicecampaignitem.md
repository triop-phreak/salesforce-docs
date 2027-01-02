---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc72c00bbdcb561c2bb52374f3bf078f66116d0360249d5ee953fc9ae293def2
title: ProductServiceCampaignItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productservicecampaignitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaignitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 289ec6a433aaa4ef543fe27740c866a70b95ebbf6ccb138c9529a31353c7b10a
products:
  - Salesforce Platform
---
# ProductServiceCampaignItem

Represents a product service campaign's asset.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The asset associated with the product service campaign. Must be present if `Product2Id` is not present.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### Product2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Product2 associated with this campaign. The UI label is Product. Must be present if `AssetID` is not present.
- **Relationship name:** Product2
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductServiceCampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The item’s parent product service campaign record.
- **Relationship name:** ProductServiceCampaign
- **Relationship type:** masterdetail
- **Refers to:** [ProductServiceCampaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productservicecampaign.html)

### ProductServiceCampaignItemNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The ID of the product service campaign item.

### SerializedProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** SerializedProduct
- **Relationship type:** relationship
- **Refers to:** SerializedProduct

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The status of the product service campaign item. The picklist includes the following values, which can be customized:
- **Possible values:**
  - **New** — New — Product service campaign item created, but there hasn’t yet been any activity.
  - **In Progress** — In Progress — Product service campaign item has begun.
  - **On Hold** — On Hold — Product service campaign item is paused.
  - **Completed** — Completed — Product service campaign item is complete.
  - **Cannot Complete** — Cannot Complete — Product service campaign item couldn’t be completed.
  - **Closed** — Closed — All product service campaign item and associated activity is complete.
  - **Canceled** — Canceled — Product service campaign item is canceled, typically before any work began.

### StatusCategory

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The category that each `Status` value falls into. The `StatusCategory` field has eight default values: seven values that are identical to the default `Status` values, and `None` for statuses without a status category.

If you create custom `Status` values, you must indicate which category it belongs to. For example, if you create a `Waiting for Response` value, add it to the `On Hold` category. To learn which processes reference `StatusCategory`, see [How are Status Categories Used?](https://help.salesforce.com/articleView?id=fs_status_categories.htm)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductServiceCampaignItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProductServiceCampaignItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProductServiceCampaignItemOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ProductServiceCampaignItemShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

