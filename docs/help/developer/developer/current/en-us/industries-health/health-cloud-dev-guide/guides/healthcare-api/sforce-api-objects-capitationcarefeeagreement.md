---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ba9f76291d8e88f6124041322d711feb81a68b00477514ea2716433423f63c7
title: CapitationCareFeeAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-capitationcarefeeagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-capitationcarefeeagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a58f248564bf7f079f3e6c1b79204c200914ac0671e36ad023e61dc62f94ad1c
products:
  - Health
---

# CapitationCareFeeAgreement

Specifies the payment terms for contracts of Capitation Care Fee Agreement type. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContractPaymentAgreementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contract payment agreement record to which this capitation care fee agreement is associated.

    This is a relationship field.

-   **Relationship Name**: ContractPaymentAgreement
-   **Relationship Type**: Master-Detail
-   **Refers To**: ContractPaymentAgreement

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### MemberAgeRangeLowerLimit

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The lower age limit of the enrolled member for the capitation care fee agreement.

### MemberAgeRangeUpperLimit

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The upper age limit of the enrolled member for the capitation care fee agreement.

### MonthlyBalanceFee

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The balance fee for each member after the monthly withheld fee.

    This is a calculated field.


### MonthlyFee

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The fee agreed upon by the provider and payer for each member per month.

### MonthlyWithheldPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the monthly fee that's withheld by the payer and shared later with the provider based on the performance.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the capitation care fee agreement.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CapitationCareFeeAgreementFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CapitationCareFeeAgreementHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [CapitationCareFeeAgreementChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

