---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e1a8e1752294147f24078865ded58e046e213ebd6b9df0cad9bdc951b6ece971
title: AssetStatePeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetstateperiod.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetstateperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 364e5fb71eb3ede4d8ccc9b19a69b5755ba85177b6602ffb52979dcca9183176
products:
  - Salesforce Platform
---

# AssetStatePeriod

Represents a time span when an asset has the same quantity, amount, and monthly recurring revenue (MRR). An asset has as many asset state periods as there are changes to it (asset actions) during its lifecycle. The dashboard and related pages show the current asset state period. The fields can’t be edited.

## Version

Introduced in API version 50.0.

## Supported Calls

`createable()`, `deletable()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `updateable()`

## Special Access Rules
- Customer Asset Lifecycle Management APIs require the Access Customer Asset Lifecycle Management APIs permission and read access to the Asset, Asset Action, Asset Action Source, and Asset State Period objects.

## Fields

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** An asset’s total amount during an asset state period. Revenue Management doesn't set or use this field's value currently.

### ApplUnitPriceUpliftPct

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The unit price uplift percent that’s applied to the asset state period, used for ramp pricing.

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The asset related to an asset state period. Label is **Asset**.

This field is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** masterdetail
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AssetStatePeriodNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The ID of the asset state period. Label is **Name**.

### BillingFrequency

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The time period that indicates how often the line item is billed.
- **Possible values:**
  - **Annual** — Annual
  - **Monthly** — Monthly
  - **Quarterly** — Quarterly
  - **Semi-Annual** — Semi-Annual

### Discount

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Editable number from 0 to 100.

### DiscountAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The fixed amount discount to apply to the line item.

### EndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The end date and time of an asset state period. On an asset that is an evergreen subscription, the last asset state period has no end date.

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The ID of the related legal entity.

This field is a relationship field.
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### Mrr

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** An asset’s monthly recurring revenue during an asset state period.

### PriceRevisionPolicyId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Specifies the price uplift policy associated with this asset state period.

This field is a relationship field.
- **Relationship name:** PriceRevisionPolicy
- **Relationship type:** relationship
- **Refers to:** PriceRevisionPolicy

### PricingContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** PricingContract
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### Quantity

- **Type:** double
- **Properties:** Create, Filter, Sort, Update
- **Description:** The total quantity of an asset during an asset state period.

### RampIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The ramp record used to group order item segments for this asset state period.

This field is available in orgs that have Revenue Management with the Ramp Deals setting enabled.

The maximum supported length is 255 characters from API version 67.0 and later.

### RampUpliftType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0
- **Description:** The pricing uplift calculation type for ramp segments.
- **Possible values:**
  - **Compound** — Compound
  - **Standard** — Standard

### SegmentIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The order item segment for this asset state period.

This field is available in orgs that have Revenue Management with the Ramp Deals setting enabled.

The maximum supported length is 255 characters from API version 67.0 and later.

### SegmentName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The name of the order item segment for this asset state period.

This field is available in orgs that have Revenue Management with the Ramp Deals setting enabled.

The maximum supported length is 255 characters from API version 67.0 and later.

### SegmentType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 62.0
- **Description:** The period for the order item segment for this asset state period.

The default value is `Yearly`.

This field is available in orgs that have Revenue Management with the Ramp Deals setting enabled.
- **Possible values:**
  - **Custom** — Custom
  - **Free Trial** — Free Trial
  - **Yearly** — Yearly (default)
- **Default value:** Yearly

### StartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The start date and time of an asset state period.

### StartEndTimeZone

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### UnitPrice

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The price per unit for the line item. Revenue Management won't populate this field in API version 66.0 and later.

### UnitPriceUplift

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** Indicates the percentage increase of a line item's unit price.

