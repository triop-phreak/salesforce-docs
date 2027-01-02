---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4b516ae6c2ad1e2e6b58391ffae6d33d9d91dfc2414d437ef84e5e00115a9612
title: InsuranceRatePlanCommission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-insurancerateplancommission.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-insurancerateplancommission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0339efe3ddf01009a4273a6b02e3f75e8f37fd81dd43ab001f2e8b388f4dddc
products:
  - Financial Services
---

# InsuranceRatePlanCommission

Represents the commission details for the insurance rate plan. This object is available in API version 62 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AmountEndRange

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The end range of amount for graded percent of premium.

### AmountStartRange

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The start range of amount for graded percent of premium.

### CurrencyIsoCode

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: If multiple currencies are enabled, this field contains the currency ISO code associated with the record.
- **Default value**: `USD`
- **Possible values**:

  - `EUR`—Euro
  - `GBP`—British Pound
  - `USD`—U.S. Dollar

### Fee

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The commission fee when Flat Fee or Capitated Fees are selected.

### FeePercent

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of fee to be earned as commission when flat percentage of fee is selected.

### InsuranceRatePlanId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The insurance rate plan associated with the commission.

  This field is a relationship field.

- **Relationship Name**: InsuranceRatePlan
- **Relationship Type**: Master-detail
- **Refers To**: InsuranceRatePlan (the master object)

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the commission rate plan.

### NumberEndRange

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The end range of the grade volume, which represents the employee count.

### NumberStartRange

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The start range of the grade volume, which represents the employee count.

### PremiumPercent

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The percentage of premium to be earned as commission when graded percent of premium or flat percent of premium is selected.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the type of commission structure.
- **Possible values**:

  - `Capitated Fee`
  - `Flat Fee`
  - `Flat Fee Percentage`
  - `Flat Premium Percentage`
  - `Graded Premium Percentage`
  - `Graded Volume`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [InsuranceRatePlanCommissionChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 62.0 and later.

- [InsuranceRatePlanCommissionHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
