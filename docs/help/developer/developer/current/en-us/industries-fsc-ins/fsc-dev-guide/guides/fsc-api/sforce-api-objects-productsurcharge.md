---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24bd212998f6c51fe134a4e05724875e32303b5589dc49b7a8eb3a5f8de9eca7
title: ProductSurcharge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-productsurcharge.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-productsurcharge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 524b9b3af57a947b3f441356c6ad521af526a9cae7d35c1dcb2f678a0393b419
products:
  - Financial Services
---

# ProductSurcharge

Represents an association between a product and a surcharge. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### EffectiveFromDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the product surcharge becomes active.

### EffectiveToDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the product surcharge becomes inactive.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product surcharge is active (true) or not (false).
- **Default value**: `false`

### IsProrationAllowed

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product surcharge is eligible for proration (true) or not (false).
- **Default value**: `false`

### IsRefundAllowed

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product surcharge is eligible for a refund (true) or not (false).
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the product surcharge.

### ProductPath

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A path containing the product IDs that roll up to the parent product.

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The root product associated with the product surcharge.

  This field is a relationship field.

  Available in API version 67.0 and later.

- **Relationship Name**: Product
- **Refers To**: Product2

### ProductRelatedComponentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product related component associated with the product surcharge.

  This field is a relationship field.

- **Relationship Name**: ProductRelatedComponent
- **Refers To**: ProductRelatedComponent

### PricingProcedureVariable

- **Type**: string
- **Properties**: Create, Filter, Nillable, Sort
- **Description**: The pricing procedure variable for the product surcharge record.

  Available in API version 67.0 and later.

### RuleApiName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The API name of the rule that's used to trigger the surcharge.

### RuleKey

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The key of the variable defined in CML that represents the constraint for the insurance product clause.

  Available in API version 66.0 and later.

### SequenceNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indicates the order in which the associated surcharge is applied when multiple surcharges are associated with the product.

  Available in API version 67.0 and later.

### SurchargeId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The surcharge associated with the product surcharge.

  This field is a relationship field.

- **Relationship Name**: Surcharge
- **Relationship Type**: Master-detail
- **Refers To**: Surcharge (the master object)

### TaxTreatmentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The tax treatment associated with the product surcharge.

  This field is a relationship field.

- **Relationship Name**: TaxTreatment
- **Refers To**: TaxTreatment

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProductSurchargeHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object in API version 64.0 and later.
