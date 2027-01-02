---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 77e53c15d0e9724634097f6e13bb5b4c8ac12d6153d111bf531e905d1b49e0e6
title: PaymentInstruction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-paymentinstruction.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-paymentinstruction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8a7e1aa9dc6cd20ab4dbb0bd7aab0df3c818b5dd4e7d4df9bba75109bd67254
products:
  - Public Sector
---

# PaymentInstruction

Represents a payment instruction that specifies an amount to be paid using a particular payment instrument. Contains payment status information and links to the source of the instruction and the payment instrument to be used. 

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()` `undelete()`, `update()`, `upsert()`

## Special Access Rules

This object is available only if Outbound Payments is enabled in your org and users have access to Outbound Payments.

## Fields

### Amount

-   **Type**: currency
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The payment amount for this instruction.

### ExpectedPaymentDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date the payment is expected to be complete.

### InstructionIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: An external identifier for the payment instruction, assigned by the external payment system.

### InstructionSourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: Polymorphic foreign key linking to PaymentRequest, BenefitDisbursement, or Claim.

    This field is a polymorphic relationship field.

-   **Relationship Name**: InstructionSource
-   **Refers To**: BenefitDisbursement, Claim, PaymentRequest

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, and LastReferenceDate is not null, the user accessed this record or list view indirectly.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the payment instruction.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of this record.

    This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PaymentInstrumentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The payment instrument used for this payment instruction.

    This field is a relationship field.

-   **Relationship Name**: PaymentInstrument
-   **Refers To**: PaymentInstrument

### PaymentStatus

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Payment status calculated from Amount and PaidAmount comparison. Automatically mirrored to source entity.
-   **Possible values**:

    -   `NotPaid`
    -   `Overpaid`
    -   `Paid`
    -   `Partial`

### ProcessedAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of all PaymentInstructionPayment amounts.

    This field is a calculated field.


### Type

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Type of payment instruction. For outbound payments, the type must be set to Outbound.
-   **Possible values**:

    -   `Outbound`

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [PaymentInstructionHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [PaymentInstructionShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

