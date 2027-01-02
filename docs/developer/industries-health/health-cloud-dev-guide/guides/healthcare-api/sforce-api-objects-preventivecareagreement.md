---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f07c1ba598f042b93ea5bf958d485fc00d2f5b88e7fdf577ded5d3ae729ae1a
title: PreventiveCareAgreement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/sforce-api-objects-preventivecareagreement.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-objects-preventivecareagreement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e773102012be69561f293d64191f11eb6322a2770a4a181b5324e82e0a8a91b
products:
  - Health
---

# PreventiveCareAgreement

Specifies the payment terms for contracts of Preventive Care Fee Agreement. This object is available in API version 54.0 and later with the Provider Network Management permission set license.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionalInformation

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional information on the bonus payout and target expectation.

### BonusMeasureDescription

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the bonus measure type.

### BonusMeasureType

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The measure type used to define the bonus payout such as Preventive Readmission Rate and Preventive Admission Rate.

### BonusPayout

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The bonus paid on reaching the target measure percentage.

### ContractPaymentAgreementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The contract payment agreement record to which this preventive care fee agreement is associated.

    This is a relationship field.

-   **Relationship Name**: ContractPaymentAgreement
-   **Relationship Type**: Master-Detail
-   **Refers To**: ContractPaymentAgreement

### CurrentMeasurePercent

-   **Type**: percent
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The current percentage of the specified measure.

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
-   **Description**: The name of the preventive care fee agreement.

### TargetMeasurePercent

-   **Type**: percent
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The expected percentage of the specified measure.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [PreventiveCareAgreementFeed](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-feed.md)

    - : Feed tracking is available for the object.

- [PreventiveCareAgreementHistory](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-history.md)

    - : History is available for tracked fields of the object.

- [PreventiveCareAgreementChangeEvent](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/sforce-api-associated-objects-change-event.md) (API version 61.0)

    - : Change events are available for the object.

