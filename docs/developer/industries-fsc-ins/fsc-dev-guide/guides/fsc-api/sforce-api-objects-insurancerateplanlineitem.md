---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8df0cce37e58c1d6c154330eee475e5a683d23df65b55813d2437b2c9456c27a
title: InsuranceRatePlanLineItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-insurancerateplanlineitem.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-insurancerateplanlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1849dbd6f7010ac2907635d563b681f504c29fb51cc71609285de3281ab0b187
products:
  - Financial Services
---

# InsuranceRatePlanLineItem

Represents insurance rates information that's provided by carriers specific to employees of certain tiers under certain policy or policy coverage. This object is available in API version 61 and later.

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

### EnrollmentCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of employees that are insured at a specific tier.

### FeeAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The fee amount for the insurance plan for a specific tier.

### InsuranceRatePlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The parent insurance rate plan that's associated with the line item.

  This field is a relationship field.

- **Relationship Name**: InsuranceRatePlan
- **Relationship Type**: Master-detail
- **Refers To**: InsuranceRatePlan (the master object)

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
- **Description**: The name of the line item.

### PremiumAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The premium amount for the insurance plan for a specific tier.

### PremiumEqvAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The premium equivalent amount for the insurance plan for a specific tier.

### Rate

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The rate at which the employer contributes for the insurance for each employee.

### RateBasisAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The basis amount that's used to calculate the insurance rate or fee value.

### RateQualifierAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: A per unit amount that's used to calculate premiums for benefit volume or covered payroll based plans.

### Tier

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the employee tier that's used to determine the plan rate.
- **Possible values**:

  - `Employee & Children`
  - `Employee & Family`
  - `Employee & Spouse`
  - `Employee Only`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsuranceRatePlanLineItemChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [InsuranceRatePlanLineItemHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
