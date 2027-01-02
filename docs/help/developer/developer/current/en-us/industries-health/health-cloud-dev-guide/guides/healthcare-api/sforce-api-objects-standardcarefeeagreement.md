---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fec517163a972a8909beb383951951294db26a194090685e4d612dd4aa4ec18e
title: StandardCareFeeAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-standardcarefeeagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-standardcarefeeagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c5caf17513b4f04265b7def825e7bbe2094bfe1d1c5c543e22ac24ad7e29d844
products:
  - Health
---

# StandardCareFeeAgreement

Specifies the payment terms for contracts of Standard Care Fee Agreement type. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContractPaymentAgreementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contract payment agreement record to which this standard care fee agreement is associated.

    This is a relationship field.

-   **Relationship Name**: ContractPaymentAgreement
-   **Relationship Type**: Master-Detail
-   **Refers To**: ContractPaymentAgreement

### FacilityPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The fees when the procedure is performed in a facility location such as a hospital or Ambulatory Surgical Center (ASC).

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
-   **Description**: The name of the standard care fee agreement.

### NonFacilityPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The fees when the procedure is performed in a non-facility location such as the physician's office.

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

### StdCareFeeAgreementKey

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: A unique key assigned to the Standard Care Fee Agreement record.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [StandardCareFeeAgreementFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [StandardCareFeeAgreementHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [StandardCareFeeAgreementChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

