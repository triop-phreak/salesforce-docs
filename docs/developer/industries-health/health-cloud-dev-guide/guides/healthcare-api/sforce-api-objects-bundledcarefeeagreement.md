---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f5b2156ba3bc9f67a7f523a96f4b4b0e50f0fb8650121ae1a115139782142df
title: BundledCareFeeAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-bundledcarefeeagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-bundledcarefeeagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d1364501dea3109224b4e17027f881c4cfba217fdf8dbfdd39737749f09d9f1
products:
  - Health
---

# BundledCareFeeAgreement

Specifies the payment terms for contracts of Bundled Care Fee Agreement. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BasicTierPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The basic tier price for the procedure bundle.

### ContractPaymentAgreementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contract payment agreement record to which this bundled care fee agreement is associated.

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

### MidTierPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The mid tier price for the procedure bundle.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the bundled care fee agreement.

### PremiumTierPrice

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The premium tier price for the procedure bundle.

### ProcedureBundleCodeId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The code of the bundle including a set of procedures.

    This is a relationship field.

-   **Relationship Name**: ProcedureBundleCode
-   **Relationship Type**: Lookup
-   **Refers To**: CodeSetBundle

### ProcedureBundleDescription

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the procedure bundle.

### ProcedureBundleItemList

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The list of procedures covered in the bundle.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BundledCareFeeAgreementFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [BundledCareFeeAgreementHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [BundledCareFeeAgreementChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

