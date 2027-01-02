---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5580bf3e78a43d304b3a3143e22e397ad4d8b543b8331be70751349d282a48a9
title: SharedSavingPaymentAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-sharedsavingpaymentagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-sharedsavingpaymentagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6726249a0257072bb0ab44b17672ef27d9cf38cd1d417351fab03ee0b90245ee
products:
  - Health
---

# SharedSavingPaymentAgreement

Specifies the payment terms for contracts of Shared Saving Payment Agreement type. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenchmarkEndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The end date of the benchmark period based on which the profit or loss is determined for the Shared Saving payment type.

### BenchmarkStartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The start date of the benchmark period based on which the profit or loss is determined for the Shared Saving payment type.

### BenchmarkedExpenditureAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: This is the expenditure amount for the selected benchmark period.

### ContractPaymentAgreementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contract payment agreement record to which this shared savings payment agreement is associated.

    This is a relationship field.

-   **Relationship Name**: ContractPaymentAgreement
-   **Relationship Type**: Master-Detail
-   **Refers To**: ContractPaymentAgreement

### ForecastedExpenditureAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: This is the expenditure amount that's forecasted for the contract payment agreement duration.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### LossPlanDescription

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the shared savings payment agreement in case of a loss.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the shared savings payment agreement.

### ProfitPlanDescription

-   **Type**: textarea
-   **Properties**: Create, Update
-   **Description**: The description of the shared savings payment agreement when a profit is attained.

### QualifyingProfitPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The minimum profit percentage to be reached to share the profit.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SharedSavingPaymentAgreementFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [SharedSavingPaymentAgreementHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [SharedSavingPaymentAgreementChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

