---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 02730a2ecb17a8f6f943363851a0c8a621a97a65816d4672cb64cb882da503b3
title: BenefitPayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce_api_objects_benefitpayment.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_benefitpayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcdd160959d8175a6015a9bc3a145e70c2e6a92b97939bf7c6f829447226c94c
products:
  - Education
---

# BenefitPayment

Represents a junction between a benefit and a payment to track and allocate payments against financial benefits. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AttributedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The amount attributed to the benefit and its associated payment.

### BenefitId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The benefit that's associated with the benefit payment.

    This field is a relationship field.
-   **Relationship Name**: Benefit
-   **Refers To**: Benefit (the master object)

### CurrencyIsoCode

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The ISO code for the currency.
    Possible values are:
    - USD—U.S. Dollar

    The default value is USD.

### Description

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The description of the benefit payment.

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (LastReferencedDate) but not viewed it.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: An auto-generated string or number assigned to a record.

### PaymentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The payment that's associated with the benefit payment.

    This field is a relationship field.
-   **Relationship Name**: Payment
-   **Refers To**: Payment




