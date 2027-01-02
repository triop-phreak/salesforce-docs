---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a42106e78f66c5c6910a8643d8933c3d116212984c4ce8c8ad49a5b91e966a1b
title: PercentileBsdCareFeeAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-percentilebsdcarefeeagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-percentilebsdcarefeeagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ba26b9828802cfbb7abb84be16ea7d5185cf92a569fce2c916f2b052a43c96d
products:
  - Health
---

# PercentileBsdCareFeeAgreement

Specifies the payment terms for contracts of Percentile Based Care Fee Agreement. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BracketInformation

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The description of the percentile bracket information.

### ContractPaymentAgreementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contract payment agreement record to which this percentile based care fee agreement is associated.

    This is a relationship field.

-   **Relationship Name**: ContractPaymentAgreement
-   **Relationship Type**: Master-Detail
-   **Refers To**: ContractPaymentAgreement

### FifthBracketPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The price for the procedure if the member falls into the fifth percentile bracket based on the factor considered by the payer.

### FirstBracketPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The price for the procedure if the member falls into the first percentile bracket based on the factor considered by the payer.

### FourthBracketPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The price for the procedure if the member falls into the fourth percentile bracket based on the factor considered by the payer.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the percentile based care fee agreement.

### ProcedureCodeDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the procedure code.

### ProcedureCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The industry standard code for the procedure such as CPT or HCPCS.

    This is a relationship field.

-   **Relationship Name**: ProcedureCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSetBundle

### RelativeValueUnit

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The relative value unit for the procedure.

### SecondBracketPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The price for the procedure if the member falls into the second percentile bracket based on the factor considered by the payer.

### StandardPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The standard price for the procedure defined by the governing body.

### ThirdBracketPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The price for the procedure if the member falls into the third percentile bracket based on the factor considered by the payer.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PercentileBsdCareFeeAgreementFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [PercentileBsdCareFeeAgreementHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PercentileBsdCareFeeAgreementChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

