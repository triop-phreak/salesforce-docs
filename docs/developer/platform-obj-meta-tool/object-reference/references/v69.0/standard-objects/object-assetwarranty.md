---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 701fd809c31a1059e4514e834d79ea57eb9b31104e839c54a7e01dd8427c2c65
title: AssetWarranty
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-assetwarranty.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-assetwarranty.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a4803dbd23a8bec4a232551ad90f6c0582532f9255bf6eedf662f6a7c27ddb9
products:
  - Salesforce Platform
---

# AssetWarranty

Defines the warranty terms applicable to an asset along with any exclusions and extensions.

## Version

Introduced in API version 50.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the asset this warranty term applies to.
- **Relationship name:** Asset
- **Relationship type:** masterdetail
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### AssetWarrantyNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The identifier of the asset warranty record.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date on which this warranty term expires.

### ExchangeType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of exchange offered by this warranty term.

### Exclusions

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of any exclusions.

### ExpensesCovered

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage of expenses covered.

### ExpensesCoveredEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date on which cover for expenses ends.

### IsTransferable

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Defines whether the warranty term can be transferred to a new owner.
- **Default value:** false

### LaborCovered

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage of labor covered.

### LaborCoveredEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date on which cover for labor ends.

### PartsCovered

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage of parts covered.

### PartsCoveredEndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The date on which cover for parts ends.

### Pricebook2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the price book item associated with this asset warranty term.
- **Relationship name:** Pricebook2
- **Relationship type:** relationship
- **Refers to:** [Pricebook2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-pricebook2.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The date on which cover under this warranty term starts.

### WarrantyTermId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the warranty term this asset warranty term extends.
- **Relationship name:** WarrantyTerm
- **Relationship type:** relationship
- **Refers to:** [WarrantyTerm](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-warrantyterm.html)

### WarrantyType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The type of the warranty.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AssetWarrantyChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

