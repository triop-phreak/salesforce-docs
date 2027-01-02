---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef19234da4ad2623d52b23ac6af544c00b7ab04346e4443d0da160c0d13a5c83
title: BenefitDisbSettlement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce_api_objects_benefitdisbsettlement.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_benefitdisbsettlement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9b91a489a304634f00a0914b706c7118305429307c7abca2a98397858b28c9a9
products:
  - Education
---

# BenefitDisbSettlement

Represents a junction between a benefit disbursement and a credit memo to track disbursements for invoice settlements and credit balance payouts. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### BenefitDisbursementId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The benefit disbursement that's associated with the benefit disbursement settlement.

    This field is a relationship field.
-   **Relationship Name**: BenefitDisbursement
-   **Refers To**: BenefitDisbursement (the master object)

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
-   **Description**: The description of the benefit disbursement settlement.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID assigned by the bank to trace a wire transfer, ACH, or check.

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

### PaymentReceivedId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The payment that's associated with the benefit disbursement settlement to track the payment received for the benefit disbursement.

    This field is a relationship field.
-   **Relationship Name**: PaymentReceived
-   **Refers To**: Payment

### SettlementAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The amount allocated from the benefit disbursement.

### SettlementReferenceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The invoice, invoice line, or credit memo associated with the benefit disbursement that indicates the settlement.

    This field is a polymorphic relationship field.
-   **Relationship Name**: SettlementReference
-   **Refers To**: CreditMemo, Invoice, InvoiceLine

### SettlementType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The type of the settlement from the benefit disbursement.
    Possible values are:
    - CreditBalanceDisbursement—Credit Balance Disbursement
    - InvoiceSettlement—Invoice Settlement
    - Unallocated

### SourceCreditMemoId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The original credit memo created on the student account for the benefit disbursement.

    This field is a relationship field.
-   **Relationship Name**: SourceCreditMemo
-   **Refers To**: CreditMemo




