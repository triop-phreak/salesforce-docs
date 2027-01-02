---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60bb21fe114db8d27b7e01fba96eb3f59dcb6cc01e798d771b5ba3b8671f2235
title: SfdcPartnerSbscrOfferItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sfdcpartnersbscrofferitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnersbscrofferitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a417edc8da7667f8efe0bcefd8c45f15502a641e5c6e282f0b77f91938f79993
products:
  - Salesforce Platform
---
# SfdcPartnerSbscrOfferItem

Represents a line item within a partner subscriber offer. Includes all necessary information about the line-item being sold, including quantity and cost.

## Version

Introduced in API version 66.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### CustomerUnitPricePerMonth

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The price of each line item unit per month.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate), but not viewed it.

### LineItemPeriodTotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total cost of the line item. Is equal to `Quantity`* `CustomerUnitPricePerMonth`.

### LineItemTotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** The total cost of the line item. Is equal to `Quantity`* `CustomerUnitPricePerMonth`*`ContractTerm` on the SfdcPartnerOffer object.

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** Auto-generated offer item number.

### PartnerProvisionProductName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The Partner Provision Product being sold as part of this offer line item. Used for provisioning the order or commodity code for tax calculations.

### PartnerSubscriberOfferId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Parent offer to which this line item belongs.

This field is a relationship field.

SfdcPartnerSbscrOffer (the master object)
- **Relationship name:** PartnerSubscriberOffer
- **Relationship type:** masterdetail
- **Refers to:** [SfdcPartnerSbscrOffer](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sfdcpartnersbscroffer.html)

### Quantity

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number of units being sold for this offer line item.

### ServiceStartDate

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The start date of the contract. Used to inform provisioning.

