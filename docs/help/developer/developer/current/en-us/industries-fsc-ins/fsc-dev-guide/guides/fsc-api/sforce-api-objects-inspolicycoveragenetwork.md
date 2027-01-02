---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55ea317d9e13cb440e5594d78e9a4c3628eb1a468b3cd3d56d9d8404fd2bd17f
title: InsPolicyCoverageNetwork
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-inspolicycoveragenetwork.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-inspolicycoveragenetwork.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e85728882b5682ae881633e4943ac6ddc9a72d695ccc726ba55318b06a66600
products:
  - Financial Services
---

# InsPolicyCoverageNetwork

Represents information about the insurance policy coverage network. This object is available in API version 62 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: If multiple currencies are enabled, this field contains the currency ISO code associated with the record.
- **Default value**: `USD`
- **Possible values**:

  - `EUR`—Euro
  - `GBP`—British Pound
  - `USD`—U.S. Dollar

### InsurancePolicyCoverageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The insurance policy coverage associated with the policy coverage network.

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
- **Description**: The name of the policy coverage network.

### TierType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The type of network tier.
- **Possible values**:

  - `First Network Tier`
  - `Fourth Network Tier`
  - `Second Network Tier`
  - `Third Network Tier`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsPolicyCoverageNetworkChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [InsPolicyCoverageNetworkHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
