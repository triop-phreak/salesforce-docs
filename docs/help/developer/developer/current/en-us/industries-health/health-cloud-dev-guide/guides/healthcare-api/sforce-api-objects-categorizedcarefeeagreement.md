---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 721a6caa46fef002c5da96d264924204e524c6b7236182072cc3b5a5a3a9d763
title: CategorizedCareFeeAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-categorizedcarefeeagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-categorizedcarefeeagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 02ea49370e3e7448d813f3a4f794664d286b89450ecf5f0b115cfb328882546e
products:
  - Health
---

# CategorizedCareFeeAgreement

Specifies the payment terms for contracts of Categorized Care Fee Agreement. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CategorizedCareFeeAgreeKey

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: A unique key assigned to the Categorized Care Fee Agreement record.

### ContractPaymentAgreementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contract payment agreement record to which this categorized care fee agreement is associated.

    This is a relationship field.

-   **Relationship Name**: ContractPaymentAgreement
-   **Relationship Type**: Master-Detail
-   **Refers To**: ContractPaymentAgreement

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the procedure category.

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
-   **Description**: The line of business for which the agreed upon fee is applicable.
-   **Possible values**:

    -   `Commercial`
    -   `Medi-Cal`
    -   `Medicare`

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the categorized care fee agreement.

### PricingInformation

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The agreed upon fee for the procedure category.

### ProcedureCategory

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The category of procedures covered in the Categorized Care Fee Agreement, such as Immunization.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CategorizedCareFeeAgreementChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

- [CategorizedCareFeeAgreementFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [CategorizedCareFeeAgreementHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

