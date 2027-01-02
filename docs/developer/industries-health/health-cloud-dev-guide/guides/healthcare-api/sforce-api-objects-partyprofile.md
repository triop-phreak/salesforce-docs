---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 347de60c36e3ce0184c8c4177f190249387b1d24c13b59c7d1b3cdf8369632be
title: PartyProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-partyprofile.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-partyprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51ef06eaec48485bb2a399efe0a320342173776b316239bce3e0949597203cf9
products:
  - Health
---

# PartyProfile

Represents additional details related to a patient. This object is available in Health Cloud in API version 61.0 and later.

For more information related to the fields that are not used for Health Cloud, see [Financial Services Cloud Developer Guide: PartyProfile](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_partyprofile.htm).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the patient’s account record.

  This field is a relationship field.

- **Relationship Name**: Account
- **Relationship Type**: Lookup
- **Refers To**: Account

### BusLicIssAuthorityName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### BusinessEntityCtryofInc

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### BusinessEntityCtryofRgstr

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### BusinessEntityIncDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### BusinessEntityIncNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### BusinessEntityPreviousNames

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### BusinessEntityRgstrDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### BusinessEntityRgstrNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### BusinessEntityTradeName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### BusinessEntityType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### ContactId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

  This field is a relationship field.

- **Relationship Name**: Contact
- **Relationship Type**: Lookup
- **Refers To**: Contact

### CountryOfDomicile

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### CountryofBirth

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### CreditScore

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### CreditScoreProvider

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### DateOfBirth

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### EmploymentIndustry

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### EmploymentType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### FirstName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### FullName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### FundSource

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Not used for Health Cloud use cases.

### Gender

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### HouseholdAccountId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

  This field is a relationship field.

- **Relationship Name**: HouseholdAccount
- **Relationship Type**: Lookup
- **Refers To**: Account

### Industry

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### IndustryClassificationCode

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### IsAged

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates that the patient is a senior citizen.
- **Default value**: `false`

### IsBusEntyListonStockExch

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Not used for Health Cloud use cases.
- **Default value**: `false`

### IsDisabled

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates that the person has a disability.
- **Default value**: `false`

### IsInstitutionalized

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates that the person receives care at a care facility.
- **Default value**: `false`

### IsLowIncome

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates that the patient is part of a low-income household.
- **Default value**: `false`

### IsMedicaidEligible

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates that the patient is eligible for Medicaid assistance.
- **Default value**: `false`

### IsNetWorthHigh

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Not used for Health Cloud use cases.
- **Default value**: `false`

### IsOffBoarded

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Not used for Health Cloud use cases.
- **Default value**: `false`

### IsRecalculationRequired

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates that the patient’s risk adjust value needs recalculation.
- **Default value**: `false`

### LastName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### LastProfileReviewDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last referenced.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The date and time when the record was last viewed.

### LeadId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

  This field is a relationship field.

- **Relationship Name**: Lead
- **Relationship Type**: Lookup
- **Refers To**: Lead

### LegalEntityIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### MiddleName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the record.

### Nationality

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### NextProfileReviewDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### OffBoardingComments

- **Type**: textarea
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### OffBoardingReason

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the record in the system.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Relationship Type**: Lookup
- **Refers To**: Group, User

### Prefix

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### PrimaryEmail

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### PrimaryIdentificationName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### PrimaryIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### PrimaryIdentifierType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### PrimaryPhone

- **Type**: phone
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### RelatedPartyProfileId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

  This field is a relationship field.

- **Relationship Name**: RelatedPartyProfile
- **Relationship Type**: Lookup
- **Refers To**: PartyProfile

### ResidentType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### ReviewDecision

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### Stage

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### StockExchangeName

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Not used for Health Cloud use cases.

### Suffix

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### SurnameAtBirth

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### TaxpayerIdentificationNumber

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Not used for Health Cloud use cases.

### TaxpayerIdentificationType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**:

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Not used for Health Cloud use cases.
- **Possible values**:

  - `Business`
  - `Individual`

