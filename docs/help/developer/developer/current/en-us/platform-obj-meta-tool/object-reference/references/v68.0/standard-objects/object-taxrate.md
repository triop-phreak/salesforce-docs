---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6d1a8eb9bcf2035aef954f9e8dcf61b800a531442a8672f6755c849258358a8
title: TaxRate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-taxrate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taxrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c791ac508e31e2d123af617cee92c63856fc125e491b80c423afe83efd4fdbce
products:
  - Salesforce Platform
---
# TaxRate

Represents a tax rate for a tax code and country.

## Version

Introduced in API version 56.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The TaxRate object is available if B2B Commerce or D2C Commerce is enabled.

## Fields

### ApplicationBasis

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Specifies whether the tax rate is applied on the net or gross amount.

The default value is `Gross`.
- **Possible values:**
  - **Gross** — Gross (default)
  - **Net** — Net
- **Default value:** Gross

### City

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The city to which the tax rate applies.

### Country

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The country name that’s derived from the GeoCountry field value.

This field is a calculated field.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The date until when the tax rate is valid.

### FlatTaxAmount

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The flat tax amount that’s applied to the transaction.

### GeoCountryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the GeoCountry for which the tax rate applies. You can define only one tax rate per GeoCountry and tax code combination.

This field is a relationship field.
- **Relationship name:** GeoCountry
- **Relationship type:** relationship
- **Refers to:** [GeoCountry](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-geocountry.html)

### GeoStateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 57.0
- **Description:** The ID of the GeoState for which the tax rate applies.

This field is a relationship field.
- **Relationship name:** GeoState
- **Relationship type:** relationship
- **Refers to:** [GeoState](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-geostate.html)

### LegalEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The legal entity to which the tax rate applies.

This field is a relationship field.
- **Relationship name:** LegalEntity
- **Relationship type:** relationship
- **Refers to:** [LegalEntity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-legalentity.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique ID of the tax rate.

### Priority

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Reserved for future use.

### ProductCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The code of the product for which the tax rate applies.

### Rate

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The tax percentage rate that will be applied to orders.

### RateUsageType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 66.0
- **Description:** Specifies whether the tax rate is created for Commerce or Revenue Cloud.

The default value is `Commerce`.
- **Possible values:**
  - **Commerce** — Commerce (default)
  - **RevCloud** — RevCloud — Revenue Cloud
- **Default value:** Commerce

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The date from when the tax rate is valid.

### State

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** The state name that’s derived from the GeoState field value.

This field is a calculated field.

### TaxCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The code used to calculate the tax rate for the invoice line.

### ZipCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The postal or ZIP code to which the tax rate applies.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [TaxRateChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [TaxRateFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [TaxRateHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [TaxRateOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [TaxRateShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

