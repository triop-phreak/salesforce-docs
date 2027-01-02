---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 04640563eaf03a956e65b865e3f91e9b8f79d91eba5cd6ea5ad8129cdd23063e
title: PaymentInstructionPayment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-paymentinstructionpayment.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-paymentinstructionpayment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c07977dcc711063ca10b5abf720e98fe85f614c1a5102d747c1f6abf8cd0ddb3
products:
  - Public Sector
---

# PaymentInstructionPayment

A junction object that links a Payment to a Payment Instruction, capturing the portion of an Enterprise Resource Planning (ERP) payment applied to that payment instruction. Supports scenarios where a single payment is split across multiple payment instructions. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if Outbound Payments is enabled in your org, and you have access to Outbound Payments entities.

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the payment instruction payment.

### PaymentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: Foreign key relationship to Payment

    This field is a relationship field.

-   **Relationship Name**: Payment
-   **Refers To**: Payment

### PaymentInstructionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the payment instruction record.

    This field is a relationship field.

-   **Relationship Name**: PaymentInstruction
-   **Refers To**: PaymentInstruction

### ProcessedAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: Amount paid from the Payment towards this PaymentInstruction.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [PaymentInstructionPaymentHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

