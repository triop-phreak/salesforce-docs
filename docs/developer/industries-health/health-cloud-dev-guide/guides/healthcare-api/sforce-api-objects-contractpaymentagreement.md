---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e41215bf5c4b588cc5284fdf3d140afb5305e5656e964250ad231b826e6614d2
title: ContractPaymentAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-contractpaymentagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-contractpaymentagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3f694e6fb7416506d0e7f2cb7c218ec351047d2946c103c378e4b52a6c9474f
products:
  - Health
---

# ContractPaymentAgreement

Stores information about the contract payment agreement associated with a contract. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AgreementType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The payment type supported in the contract payment agreement.
-   **Possible values**:

    -   `Bundled Care Fee Agreement`
    -   `Capitation Care Fee Agreement`
    -   `Categorized Care Fee Agreement`
    -   `Percentile Based Care Fee Agreement`
    -   `Preventive Care Agreement`
    -   `Shared Saving Payment Agreement`
    -   `Standard Care Fee Agreement`

### ContractId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contract associated with the contract payment agreement.

    This is a relationship field.

-   **Relationship Name**: Contract
-   **Relationship Type**: Master-Detail
-   **Refers To**: Contract

### ContractPaymentAgreementKey

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: A unique key assigned to the Contract Payment Agreement record.

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the contract payment agreement.

### EligibleProcedureCodeList

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The procedure codes that are covered in the contract payment agreement. This value is applicable for Capitation and Shared Savings payment type.

### EndDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The end date until when the contract payment agreement is effective.

### FeeScheduleDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The fee schedule definition record associated with the contract payment agreement. This value is applicable only for Fee-for-Service payment types.

    This is a relationship field.

-   **Relationship Name**: FeeScheduleDefinition
-   **Relationship Type**: Lookup
-   **Refers To**: FeeScheduleDefinition

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user referenced the record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date on which a user viewed the record.

### LineofBusiness

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The line of business to which the contract payment agreement is applicable.
-   **Possible values**:

    -   `Commercial`
    -   `Medi-Cal`
    -   `Medicaid`
    -   `Medicare`

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name of the contract payment agreement associated with the contract.

### StandardFeeCalculationPercentage

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of the baseline fees of the fee schedule definition that's used to calculate the negotiated fees for the Fee-for-Service payment types.

### StartDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The start date from when the contract payment agreement is effective.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The status of the contract payment agreement.
-   **Possible values**:

    -   `ACTIVATED`—Activated
    -   `DEACTIVATED`—Deactivated
    -   `DRAFT`—Draft

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [ContractPaymentAgreementFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [ContractPaymentAgreementHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [ContractPaymentAgreementChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

