---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0fe0875b80a3d47cd3138a543c2dac45b5a0763a8e988ed626c610f945540202
title: ProviderVisitProdDetailing
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-providervisitproddetailing.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-providervisitproddetailing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86a43222d706415db9200baeae00e7d5714136bb225e4ed2e4023e582e25db70
products:
  - Life Sciences
---

# ProviderVisitProdDetailing

Represents products discussed during a visit with a health care provider, including key details such as the product brand, therapeutic area, and other relevant information. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalInformation

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Information captured on signature capture or provider visit submission for auditability including product name.

### BrandId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The brand discussed during the provider visit.

  This field is a polymorphic relationship field.

- **Relationship Name**: Brand
- **Refers To**: LifeSciMarketableProduct

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The ISO currency code associated with the currency values allowed by the Salesforce org. Available only for Salesforce orgs with the multicurrency feature enabled.
- **Default value**: `USD`
- **Possible values**:

  - `USD`—U.S. Dollar

### IsGeneratedFromPresentation

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the record is generated based on an intelligent content presentation.
- **Default value**: `false`

### IsOffLabel

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates that the product detailing is off-label.
- **Default value**: `false`

### IsSignatureCaptured

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the signature was captured.
- **Default value**: `false`

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

  If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: Name of the provider visit product detailing.

### NextPrvdVisitObjectives

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Next visit objectives for the provider regarding the detailing product.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the owner or creator of this object.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### Priority

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Indicates the order in which the product information is delivered to the provider.

### ProductHierarchyName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The generated name of the brand, indication and therapeutic area combination discussed during the provider visit.

### ProductId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Required. The product discussed during the provider visit.

  This field is a polymorphic relationship field.

- **Relationship Name**: Product
- **Refers To**: LifeSciMarketableProduct, Product2

### ProductIndicationId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Indication discussed during the provider visit.

  This field is a polymorphic relationship field.

- **Relationship Name**: ProductIndication
- **Refers To**: LifeSciMarketableProduct

### ProductTherapeuticAreaId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Therapeutic area discussed during the provider visit.

  This field is a polymorphic relationship field.

- **Relationship Name**: ProductTherapeuticArea
- **Refers To**: LifeSciMarketableProduct

### ProviderVisitAccountId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The account associated with the provider visit. Derived from the related visit (ProviderVisit object).

  This field is a relationship field.

- **Relationship Name**: ProviderVisitAccount
- **Refers To**: Account

### ProviderVisitChannel

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Specifies the channel type for the provider visit. Derived from the related visit (ProviderVisit object).

### ProviderVisitId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: Required. The associated provider visit record.

  This field is a relationship field.

- **Relationship Name**: ProviderVisit
- **Relationship Type**: Master-detail
- **Refers To**: ProviderVisit (the master object)

### ProviderVisitStatus

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The status of the provider visit. Derived from the related visit (ProviderVisit object).
- **Default value**: `Planned`
- **Possible values**:

  - `Abandoned`
  - `Completed`
  - `Error`
  - `InProgress`
  - `None`
  - `Planned`
  - `Unscheduled`

### ProviderVisitTerritoryId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The territory associated with the provider visit. Derived from the related visit (ProviderVisit object).

  This field is a relationship field.

- **Relationship Name**: ProviderVisitTerritory
- **Refers To**: Territory2

### PrvdVisitPlannedEndTime

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The planned end date and time for the provider visit. Derived from the related visit (ProviderVisit object).

### PrvdVisitPlannedStartTime

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The planned start date and time for the provider visit. Derived from the related visit (ProviderVisit object).

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description**: An external ID from the source system for data integrations.

### SourceSystemName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system for data integrations.

### VisitId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Required. Associated visit record.

  This field is a relationship field.

- **Relationship Name**: Visit
- **Refers To**: Visit

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ProviderVisitProdDetailingFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [ProviderVisitProdDetailingHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [ProviderVisitProdDetailingShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
