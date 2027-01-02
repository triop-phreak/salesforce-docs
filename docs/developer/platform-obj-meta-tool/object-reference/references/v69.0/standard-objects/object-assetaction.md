---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 566687e3960f14869e625b0f8379e77f3025ad771f3876e08076392da0613ccf
title: AssetAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ed9954c7d44f72f74826ee4ffe6ef6715b2e61454195956f64d67a1158a0444
products:
  - Salesforce Platform
---

# AssetAction

Represents a change made to a lifecycle-managed asset. The fields can’t be edited.

## Version

Introduced in API version 50.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- To use Customer Asset Lifecycle Management APIs, you must have the Access Customer Asset Lifecycle Management APIs permission and Read access to the Asset, Asset Action, Asset Action Source, and Asset State Period objects.

## Fields

### ActionDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date when an asset action change is recorded. This date can differ from the start date of the related asset state period. For example, suppose that a customer cancels a subscription in June, and the subscription expires in October. The date the customer cancels the subscription (June) is the action date of the asset action. The cancellation's effective date (October) is the start date of the asset state period.

### ActualTaxChange

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The rollup of actual tax from all asset action sources. This field is populated by the system. Label is **Change in Actual Tax**.

This field is a calculated field.

### AdjustmentAmountChange

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The rollup of adjustment amount from all asset action sources. This field is populated by the system. Label is **Change in Adjustment Amount**.

This field is a calculated field.

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The delta in the total asset amount resulting from an asset action.

### AssetActionNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The ID of the asset action. Label is **Name**.

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the related lifecycle-managed asset. Label is **Asset**.

This field is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** masterdetail
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AssetStatePeriodHistory

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 65.0

### CanRollBack

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Indicates whether the last asset action can be rolled back (`true`). If this property is set to `false`, the asset and the last asset action can’t be rolled back.

The default value is `false`.
- **Default value:** false

### CategoryEnum

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The business category of the asset action, for use in reporting. Asset action totals are broken out by the picklist values on this required field, and those totals are in turn reflected on assets. These categories are available and aren’t customizable. Label is **Business Category**.
- **Possible values:**
  - **Cancellations** — Cancellations
  - **Cross-Sells** — Cross-Sells
  - **Downgrades** — Downgrades
  - **Downsells** — Downsells
  - **Initial Sale** — Initial Sale
  - **Other** — Other
  - **Renewals** — Renewals
  - **Swaps** — Swaps
  - **Terms And Conditions Changes** — Terms And Conditions Changes
  - **Transfers** — Transfers
  - **Upgrades** — Upgrades
  - **Upsells** — Upsells

### EstimatedTaxChange

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The rollup of estimated tax from all asset action sources. This field is populated by the system. Label is **Change in Estimated Tax**.

This field is a calculated field.

### MrrChange

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** The delta in the asset’s monthly recurring revenue resulting from an asset action. For example, suppose that the MRR during an asset state period is $200 and the next asset action adds $100. Then this field’s value is $100. Label is **Change in Monthly Recurring Revenue**.

### ProductAmountChange

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The rollup of product amount from all asset action sources. This field is populated by the system. Label is **Change in Product Amount**.

This field is a calculated field.

### QuantityChange

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The delta in the asset quantity resulting from an asset action. For example, suppose that the asset quantity during an asset state period is 20 and the next asset action adds 10. Then this field’s value is 10. Label is **Change in Quantity**.

### RolledBackAssetActionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Relationship name:** RolledBackAssetAction
- **Relationship type:** relationship
- **Refers to:** [AssetAction](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetaction.html)

### SubtotalChange

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The rollup of subtotal from all asset action sources. This field is populated by the system. Label is **Change in Subtotal**.

This field is a calculated field.

### Subtype

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The subtype of the action on the asset.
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

### TotalAmount

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The sum of the current and previous asset action amount. This field is populated by the system.

This field is a calculated field.

### TotalCancellationsAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of current and previous asset action amounts categorized as `Cancellations`. This field is populated by the system.

### TotalCrossSellsAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of current and previous asset action amounts categorized as `Cross-Sells`. This field is populated by the system.

### TotalDowngradesAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The sum of current and previous asset action amounts categorized as `Downgrades`. This field is populated by the system and is available in API version 66.0 and later.

### TotalDownsellsAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of current and previous asset action amounts categorized as `Downsells`. This field is populated by the system.

### TotalInitialSaleAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of current and previous asset action amounts categorized as `Initial Sale`. This field is populated by the system.

### TotalMrr

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of the monthly recurring revenue for the current and previous asset action. This field is populated by the system. Label is **Total Monthly Recurring Revenue**.

### TotalOtherAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of current and previous asset action amounts categorized as `Other`. This field is populated by the system.

### TotalQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of the changes in quantity for the current and previous asset action. This field is populated by the system.

### TotalRenewalsAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of current and previous asset action amounts categorized as `Renewals`. This field is populated by the system.

### TotalSwapsAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The sum of current and previous asset action amounts categorized as `Swaps`. This field is populated by the system and is available in API version 66.0 and later.

### TotalTermsAndConditionsAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of current and previous asset action amounts categorized as `Terms and Conditions Changes`. This field is populated by the system. Label is **Total Terms and Conditions Changes Amount**.

### TotalTransfersAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of current and previous asset action amounts categorized as `Transfers`. This field is populated by the system.

### TotalUpgradesAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The sum of current and previous asset action amounts categorized as `Upgrades`. This field is populated by the system and is available in API version 66.0 and later.

### TotalUpsellsAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The sum of current and previous asset action amounts categorized as `Upsells`. This field is populated by the system.

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The REST API used to generate the asset action. This field is populated by the system.
- **Possible values:**
  - **Cancel** — Cancel
  - **Change** — Change
  - **Convert** — Convert
  - **Generate** — Generate

