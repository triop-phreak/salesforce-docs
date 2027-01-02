---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a437f6250d232e499572f8b2150475db886f1eac450a05032dc56f2c6f7783e
title: PaymentAdviceReconciliation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/standard-objects/sforce-api-objects-paymentadvicereconciliation.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-paymentadvicereconciliation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 434aebc49780a1d2119435662a86f34274fa5e861583f9a25358f7e4c7ed1971
products:
  - Revenue Cloud
---

# PaymentAdviceReconciliation

Represents the reconciliation of a payment advice with a bank transaction and a resolved account, including match confidence and the reviewer’s decision. This object is available in API version 68.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

To access this object, you need the Billing permission set licenses and the Billing Admin permission set.

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the customer account record associated with the payment.

This field is a relationship field.

-   **Relationship Name**: Account
-   **Refers To**: Account

### AccountName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account name in the Account record.

### AdviceDirectoryName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Data Cloud directory that stores the payment advice source document. This value is used to generate a presigned URL for document preview. Available in API version 69.0 and later.

### AdviceDocumentPath

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The path to the payment advice source document in the Data Cloud directory. This value is used to generate a presigned URL for document preview. Available in API version 69.0 and later.

### AmountVariancePercent

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage difference between the payment advice amount and the payment proof amount that’s used to determine if the match falls within the configured tolerance.

### BatchRunReference

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the batch run that produced the payment advice reconciliation record.

### Comments

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Additional details about payment advice reconciliation. Available in API version 69.0 and later.

### DateVarianceDaysCount

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The number of days between the payment date stated on the payment advice and the date the bank recorded the transaction.

### MatchMethodType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Indicates the method that produced the payment advice reconciliation.

Valid values are `Manual`, `Reference Number`, `Tolerance`, or `Vector Search`.

### MatchType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. Indicates the completeness of the match based on whether the payment advice, bank transaction, and account are matched or if any component is missing.

Valid values are `Matched`, `Unmatched Account`, `Unmatched Intent`, or `Unmatched Proof`.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Required. The ID of the owner of this record.

This field is a polymorphic relationship field.

-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### PaymentAdviceAccountScoreNbr

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: A confidence score between 0 and 1 that indicates how closely the payer name on the payment advice matched the resolved account.

### PaymentAdvicePayerName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The payer name from the payment advice record.

### PaymentAdvicePaymentDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The payment date from the payment advice record.

### PaymentAdviceReconciliationNumber

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Required. An auto-generated number identifying the payment advice reconciliation.

### PaymentAdviceReferenceNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference number from the payment advice record.

### PaymentAdviceTotalAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount from the payment advice record.

### ProcessingStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the processing status of payment advice reconciliation. Available in API version 69.0 and later.

Valid values are:

-   `Not Started`
-   `Payment Application Failed`
-   `Payment Applied`
-   `Payment Creation Failed`
-   `Processing`
-   `Submitted for Processing`

### ProofAccountScoreNumber

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: A confidence score between 0 and 1 that indicates how closely the payer name on the payment proof matched the resolved account.

### ProofAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The transaction amount from the payment proof record.

### ProofDirectoryName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Data Cloud directory that stores the payment proof source document. This value is used to generate a presigned URL for document preview. Available in API version 69.0 and later.

### ProofDocumentPath

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The path to the payment proof source document in the Data Cloud directory. This value is used to generate a presigned URL for document preview. Available in API version 69.0 and later.

### ProofPayerName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The payer name on the payment proof record as indicated by the bank records.

### ProofPaymentDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The booking date from the payment proof record.

### ProofTransactionDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The transaction date in the payment proof document. Available in API version 69.0 and later.

### ProofTransactionReferenceNbr

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The reference number from the payment proof (bank) transaction.

### RejectionReasonText

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The reason for rejecting the payment advice reconciliation, such as wrong account, wrong proof, or duplicate.

Valid values are `Duplicate`, `Other`, `Wrong Account`, or `Wrong Proof`.

### ResolutionNotesText

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: An explanation about the manual resolution provided by the reviewer.

### ReviewStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Required. The processing status of the payment advice reconciliation record such as pending review, accepted, or rejected.

Valid values are:

-   `Accepted`
-   `Deferred`
-   `Pending`
-   `Rejected`
-   `Resolved Manually`
-   `Superseded`

### ReviewedById

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ID of the user who reviewed the payment advice reconciliation record.

This field is a relationship field.

-   **Relationship Name**: ReviewedBy
-   **Refers To**: User

### ReviewedDateTime

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date and time when a user reviewed the payment advice reconciliation record.

### SourceSystemName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name or identifier of the system from which this record was sourced.

### SourceSystemRecordIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Nillable, Sort, Update
-   **Description**: The unique identifier of this record in the source system from which the data originated.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[PaymentAdviceReconciliationShare](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-share.md):** Sharing is available for the object.

**[PaymentAdviceReconciliationHistory](https://developer.salesforce.com/docs/revenue/associated-objects/sforce-api-associated-objects-history.md):** History is available for tracked fields of the object.

