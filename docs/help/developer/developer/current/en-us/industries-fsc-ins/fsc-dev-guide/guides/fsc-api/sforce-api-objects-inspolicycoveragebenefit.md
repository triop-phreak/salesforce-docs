---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b2b60c3b17afd7bc77881f5963ea5f2ba0974ef1101872dcd778830926d5082
title: InsPolicyCoverageBenefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicycoveragebenefit.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicycoveragebenefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 163b14474efbe11eb2012dcb7f60e5abafd2dd9ae2cdbf718ac809b1902fd7ba
products:
  - Financial Services
---

# InsPolicyCoverageBenefit

Represents information about the insurance policy coverage benefits. This object is available in API version 62 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitTermGroupId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The grouping of similar benefits that are part of the insurance policy coverage.

  This field is a relationship field.

- **Relationship Name**: BenefitTermGroup
- **Refers To**: ProductComponentGroup

### BenefitTermId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The terms for providing the benefit ithat's part of the insurance policy coverage.

  This field is a relationship field.

- **Relationship Name**: BenefitTerm
- **Refers To**: Product2

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: If multiple currencies are enabled, this field contains the currency ISO code associated with the record.
- **Default value**: `USD`
- **Possible values**:

  - `EUR`—Euro
  - `GBP`—British Pound
  - `USD`—U.S. Dollar

### InsPolicyCoverageNetworkId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The policy coverage network associated with the benefit.

  This field is a relationship field.

- **Relationship Name**: InsPolicyCoverageNetwork
- **Refers To**: InsPolicyCoverageNetwork

### InsurancePolicyCoverageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The insurance policy coverage that's associated with the benefit.

  This field is a relationship field.

- **Relationship Name**: InsurancePolicyCoverage
- **Relationship Type**: Master-detail
- **Refers To**: InsurancePolicyCoverage (the master object)

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and `LastReferenceDate` is not null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the insurance policy coverage benefit.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsPolicyCoverageBenefitChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [InsPolicyCoverageBenefitHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
