---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a970b94cf5b57d9f073710a9b57a789cbe8df45d26733b716a323f5db1360832
title: CoverageType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-coveragetype.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-coveragetype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c10099fa493aa92ff2d4e2fa79c61a0472781a6410d6ef08c9ea46607ec66549
products:
  - Financial Services
---

# CoverageType

Represents the type of coverage, such as liability, earthquake, or collision damage. You see this object only if you have enabled the Access Master List of Coverage Types org pref.

## Supported Calls

`create(), delete(), describeLayout(), describeSObjects(), getDeleted(), getUpdated(), query(), retrieve(), search(), undelete(), update(), upsert()`

## Fields

### BenefitPaymentFrequency

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The frequency of the payment if the benefit or coverage entails a recurring payout to the insured.

### Category

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The category that the coverage belongs to. For example, benefit, clause, deductible, rider.

### CategoryCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A carrier-specific code that identifies the coverage. For example, benefit, clause, or deductible.

### CategoryGroup

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The specific category group. For example, for a liability coverage record, benefit is the category and liability is the category group.

### CategoryGroupType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of the category group.

### CategoryGroupTypeValue

- **Type**: multipicklist
- **Properties**: Create, Filter, Nillable, Update
- **Description**: Identifies the coverage limit type. For example, for a liability coverage of USD 1000 per person and USD 1500 per occurrence, Amount per Person and Amount per Occurrence are the category group type values.

### CoverageCode

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A carrier-specific code that identifies the policy limit code in the source system.

### DeathBenefitOptionType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The method for the payment of death benefit.

### DeductibleAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The deductible amount that the customer must pay.

### Description

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The description of the coverage type.

### Discount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The discount that was given on the coverage or the benefit.

### EffectiveDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date from which the coverage is in effect.

### ExpirationDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date on which the coverage expires.

### IncomeOptionType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The type of the income option given to the policy participant. For example, periodic payment is an income option type, and annuity is an income option.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### LimitAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The limit of the fixed coverage amount. For example, uninsured motorist coverage of USD 1000.

### LimitDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The date from which the coverage limit is in effect. For example, an annuity benefit is valid only after the insured is 60 years old.

### LimitPercentage

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of the actuals covered by this coverage.

### LimitRange

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The range of the coverage limit. For example, bodily injury coverage with limits as USD 100,000 per person and USD 300,000 per accident.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: An auto-generated number assigned to this record.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: ID of the record owner.

### PremiumAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The premium paid by the customer for this coverage.

### SourceSystem

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The name of the source system this record was obtained from.

### SourceSystemIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of this coverage record in the source system.

## Associated Objects

This object has the following associated objects. Unless noted, they are available in the same API version as this object.

- [CoverageTypeChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [CoverageTypeFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [CoverageTypeHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [CoverageTypeOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [CoverageTypeShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
