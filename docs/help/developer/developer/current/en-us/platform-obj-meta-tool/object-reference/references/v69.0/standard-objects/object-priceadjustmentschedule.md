---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8d69c65876736e56bd1e064550a99224ef5e104d6f6ca5422a599be385b76d11
title: PriceAdjustmentSchedule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-priceadjustmentschedule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-priceadjustmentschedule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5113cef251023e0e21244517055aa2ad5013bf2c705b9ec232c43ad80d86b4ac
products:
  - Salesforce Platform
---
# PriceAdjustmentSchedule

Represents a series of discounts offered depending on your product's configuration, quantity, and when they’re purchased in combination with other products.

## Version

Introduced in API version 47.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when the B2B Commerce license is enabled or when Subscription Management is enabled.

## Fields

### AdjustmentMethod

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 51.0
- **Description:** The method for applying tiered pricing. The default value is `Range`. Term-based discounts can’t be of type `Slab`.

The `Slab` method functions in the same way as the `Range` method.
- **Possible values:**
  - **Range** — Range — All items receive the discount of the highest tier the quantity falls in.
  - **Slab** — Slab — Items receive the discount defined for the tier they fall in.

### ContractId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Relationship name:** Contract
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Text description of the price adjustment schedule.

### GlobalKey

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Introduced:** API version 68.0

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the price adjustment schedule is active (`true`) or not (`false`). You can change this field’s value as often as necessary. Label is **Active**. The default value is `False`.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the price adjustment schedule. This field is read-only. Label is **Price Adjustment Schedule Name**.

### ScheduleType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 55.0
- **Description:** Indicates how the price adjustment is determined. This field is available when Subscription Management is enabled.

The default value is `Volume`.
- **Possible values:**
  - **Attribute** — Attribute — The characteristics or properties of a product determine the price adjustment.
  - **Bundle** — Bundle — The price adjustment that is determined when you want to sell a group of products or services as a unit.
  - **Custom** — Custom — The price adjustment that can be customized for the user's needs.
  - **Term** — Term — The length of the subscription determines the price adjustment. Available in API version 58.0 and later.
  - **Volume** — Volume (default) — The quantity purchased determines the price adjustment.
- **Default value:** Volume

## Usage

When you create a PriceAdjustmentSchedule, you associate PriceAdjustmentTiers with it. A PriceAdjustmentSchedule is inactive until at least one PriceAdjustmentTier is added to it. A PriceAdjustmentSchedule comprises all related PriceAdjustmentTiers, with a maximum limit of 25 PriceAdjustmentTiers for Subscription Management.

To use PriceAdjustmentSchedule, associate it with a PriceBookEntry.

- You can associate a PriceBookEntry with up to five PriceAdjustmentSchedules, but only one PriceAdjustmentSchedule can be associated with a PriceBookEntry.
- When you activate or deactivate a PriceAdjustmentSchedule, its PriceBookEntry association is also activated or deactivated.
- An adjustment to a PriceBookEntry is applied only if the associated PriceAdjustmentSchedule is active.
- After a PriceAdjustmentSchedule is associated with a PriceBookEntry, if multicurrency is enabled, the currencyIsoCode field can’t be modified.
- When you associate a PriceAdjustmentSchedule with a PricebookEntry, a junction object PricebookEntryAdjustment is created.

You can modify the PriceAdjustmentTier object, and the `ScheduleType` and `AdjustmentMethod` fields, only when a PriceAdjustmentSchedule is inactive.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PriceAdjustmentScheduleHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PriceAdjustmentScheduleFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PriceAdjustmentScheduleOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

## Code Sample

```
public void priceAdjustmentScheduleSample() 
                {try 
                  /* This code snippet will do the following:
		 * 
		 * 1. Create a new Price Adjustment Schedule
		 * 2. Create and attach a Price Adjustment Tier to the Schedule
		 * 3. Activate the Schedule
		 * 4. Create a new PricebookEntry Adjustment. This will associate the Schedule to a Pricebook Entry. */

		//Create a Price Adjustment Schedule
		PriceAdjustmentSchedule pas = new PriceAdjustmentSchedule();
		pas.Name = 'Sample PAS';
		pas.Description = 'Sample Price Adjustment Schedule';
		pas.AdjustmentMethod = 'Range';
		insert pas;

		//Attach a valid Price Adjustment Tier
		PriceAdjustmentTier pat = new PriceAdjustmentTier();
		pat.PriceAdjustmentScheduleId = pas.Id;
		pat.LowerBound = 1.0;
		pat.UpperBound = 100.0;
		pat.TierType = 'AdjustmentPercentage';
		pat.TierValue = 5.0;
		insert pat;

		//Activate the Schedule
		pas.IsActive = true;
		upsert pas;

		//Create a new PricebookEntry Adjustment
		PricebookEntryAdjustment pbea = new PricebookEntryAdjustment();
		pbea.PricebookEntryId = '01uRM0000007Hb5YAE';
		pbea.PriceAdjustmentScheduleId = pas.Id;
		insert pbea;

	} catch (ConnectionException ce) {
		ce.printStackTrace();
	}
}
```

