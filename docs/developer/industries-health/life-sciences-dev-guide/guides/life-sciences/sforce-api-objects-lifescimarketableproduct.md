---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0436d146375908eef8f2562faafdbe0c4484a870da9865b2b2b6f5a4351b66e
title: LifeSciMarketableProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-lifescimarketableproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-lifescimarketableproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6d9e10cdd2ca7726acd31532769f81fd2003b3bd9f0ef565393ac92892d798d
products:
  - Life Sciences
---

# LifeSciMarketableProduct

Represents information about all products a Life Science company manufactures, markets, sells, or competes with, including brands, indications, and therapeutic areas. It also represents additional information on physical products that are sampled, ordered, or distributed as promotional items. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BoxQuantityInner

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The number of product units within each pack inside a box.

### BoxQuantityOuter

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The number of product units inside a box.

### BusinessGroup

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Represents the business group within which a product is marketed.

### DefaultDistributionQuantity

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Represents the default quantity of the product that is distributed.

### Description

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The description of the product.

### DistributionMethod

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Represents the way in which a product is distributed to a provider.
- **Possible values**:

  - `Drop`
  - `DropAndShip`
  - `Ship`

### EndDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date when the product expires.

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product is active (true) or not (false).
- **Default value**: `false`

### IsAvlForSamplingAllocation

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product is available to be allocated for sampling to healthcare providers (true) or not (false).
- **Default value**: `false`

### IsCompetitorProduct

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the life sciences marketable product is a competitor product (true) or not (false).
- **Default value**: `false`

### IsControlledSubstance

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether a product is classified as a controlled substance (true) or not (false).
- **Default value**: `false`

### IsInquiryExcluded

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product is excluded from inquiries purpose (true) or not (false).

  Available in API version 69.0 and later.
- **Default value**: `false`

### IsInsightExcluded

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product is excluded from insights (true) or not (false).

  Available in API version 69.0 and later.
- **Default value**: `false`

### IsManagedEventExcluded

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product is excluded from managed events (true) or not (false).

  Available in API version 69.0 and later.
- **Default value**: `false`

### IsMsgReqdForProvVisit

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether at least one product guidance message is required when the product is being detailed to a healthcare provider during a visit (true) or not (false).
- **Default value**: `false`

### IsRatingExcluded

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product is excluded from ratings (true) or not (false).

  Available in API version 69.0 and later.
- **Default value**: `false`

### IsVisitDetailingExcluded

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the product is excluded from visits (true) or not (false).

  Available in API version 69.0 and later.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate`is not null, the user accessed this record or list view indirectly.

### LaunchDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date the product is available on the market. For example, the date a product is available for sampling to healthcare providers.

### Manufacturer

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the company that manufactures the product.

### MaxSampleOrderQuantity

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The maximum quantity of a sample that can be ordered.

### MinSampleOrderQuantity

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The minimum quantity of a sample that can be ordered.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the life sciences marketable product.

### NationalDrugCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The National Drug Code of the Product. This value is a unique identifier, typically defined by a government authority.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### ParentBrandProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent product of type Brand that the life science marketable product belongs to. Populate this field to make the product visible in the Samples, Direct to Practitioner, and Marketing Items sections of the Visit Engagement page. Products without a parent Brand product don't appear in those sections during a visit.

  This field is a relationship field.

- **Relationship Name**: ParentBrandProduct
- **Refers To**: LifeSciMarketableProduct

### ParentIndicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The indication associated with the parent brand product within the product hierarchy. This field links a Brand-Indication to its parent indication.

  This field is a relationship field.

- **Relationship Name**: ParentIndication
- **Refers To**: LifeSciMarketableProduct

### ParentProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The parent product that the life science marketable product belongs to.

  This field is a relationship field.

- **Relationship Name**: ParentProduct
- **Refers To**: LifeSciMarketableProduct

### ParentTherapeuticAreaId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The indication associated with the parent brand product within the product hierarchy. This field links products to a parent therapeutic area.

  This field is a relationship field.

- **Relationship Name**: ParentTherapeuticArea
- **Refers To**: LifeSciMarketableProduct

### ProductCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product code, which is typically an abbreviated version of the product name.

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The product associated with the life sciences marketable product.

  This field is a relationship field.

- **Relationship Name**: Product
- **Refers To**: Product2

### ProductMetadata

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The additional information about related products that are not aligned to a specific territory. This field helps in identifying on-label and off-label discussions.

### ProductSpecificationType

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Represents the type of specification that is being created.

### ProductionCost

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The cost incurred by the manufacturer to produce the product.

### SignatureRequirementLevel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the product's signature requirement discussed with a healthcare provider during a visit.
- **Possible values**:

  - `Mandatory`
  - `NotRequired`
  - `Optional`

### SortOrder

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The default sort order for products.

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the system from which data is loaded into the object.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: The identifier of the record in the source system.

### StartDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date from when the product is valid.

### StateDstrLicenseCategory

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the State Distributor License (SDL) category of the product.
- **Possible values**:

  - `CategoryII`
  - `CategoryIII`

### TherapeuticArea

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the therapeutic area for which the product is intended, such as cardiology or dermatology.

### TherapeuticClass

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the therapeutic class for which the product is intended, such as narcotics or pain relief. This value is determined by the therapeutic area.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of the life sciences marketable product.
- **Possible values**:

  - `Brand`
  - `BrandIndication`
  - `Indication`
  - `Market`
  - `Product`
  - `TherapeuticArea`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [LifeSciMarketableProductChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

  - : Change events are available for the object.

- [LifeSciMarketableProductFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [LifeSciMarketableProductHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [LifeSciMarketableProductShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
