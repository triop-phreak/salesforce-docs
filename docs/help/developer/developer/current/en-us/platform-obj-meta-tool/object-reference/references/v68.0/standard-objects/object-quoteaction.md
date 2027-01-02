---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e3e6f4e53630f54c5af532e1adf58452f2322bd03fc07bf39fb42d6667ca99bc
title: QuoteAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-quoteaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quoteaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f3605cd2476fb947abd78de02c14cbbbbe7bd17334b0bcccd6d2d75ed1b234b
products:
  - Salesforce Platform
---
# QuoteAction

Indicates the type of sales transaction that’s being quoted; for example, a renewal sale.

If a quote doesn't have a quote action, Salesforce treats it as a quote of the `Add` type. When such a quote is used to create an order, Salesforce automatically creates an order action of the `Add` type.

## Version

Introduced in API version 58.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name given to the quote action.

### QuoteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The quote related to this quote action.

This field is a relationship field.
- **Relationship name:** Quote
- **Relationship type:** masterdetail
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### SourceAssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The asset changed by this sales transaction. For example, if the quote action is a quantity amendment, this field contains the ID of the asset that’s amended.

This field is a relationship field.
- **Relationship name:** SourceAsset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### Subtype

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The subtype of the action on the quote line item.

This field is available with Revenue Cloud in API version 64.0 and later.
- **Possible values:**
  - **DowngradeFrom** — DowngradeFrom — Available in API version 66.0 and later.
  - **DowngradeTo** — DowngradeTo — Available in API version 66.0 and later.
  - **FieldAmendment** — FieldAmendment
  - **Rollback** — Rollback
  - **StartDateAdjustment** — StartDateAdjustment
  - **SwapIn** — SwapIn — Available in API version 66.0 and later.
  - **SwapOut** — SwapOut — Available in API version 66.0 and later.
  - **TransferFrom** — TransferFrom
  - **TransferTo** — TransferTo
  - **UpgradeFrom** — UpgradeFrom — Available in API version 66.0 and later.
  - **UpgradeTo** — UpgradeTo — Available in API version 66.0 and later.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of sales transaction that the related quote is for.
- **Possible values:**
  - **Add** — Add
  - **Amend** — Amend
  - **Association** — Association — Available in API version 66.0 and later.
  - **Cancel** — Cancel
  - **No Change** — No Change
  - **Renew** — Renew
  - **Transfer** — Transfer — Available with Revenue Cloud in API version 65.0 and later.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [QuoteActionHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [QuoteActionFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

