---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1b1fbc39ef35b4915d1924b57d1e21c41cb22662dd25f9349d9f91971e6e02c
title: ClaimPaymentSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-claimpaymentsummary.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-claimpaymentsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b195472c8d682ed65e67521f93fb076f619648e83468b601c0e9067620a9f049
products:
  - Financial Services
---

# ClaimPaymentSummary

Represents the amount of money that's paid to a claimant or claim participant to cover a claim. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CancellationDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date on which claim payment was canceled.

### ClaimId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the claim associated with this claim payment.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp for when the current user last viewed this record. If this value is null, it’s possible that this record was referenced (LastReferencedDate) and not viewed.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the claim payment summary.

### PaymentAmount

- **Type**: currency
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The amount of the payment.

### PaymentDate

- **Type**: date
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the date when the claim payment was initiated.

### PaymentIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: A unique identifier for the payment record assigned by the financial transaction system.

### PaymentStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the claim payment.
- **Possible values**:

  - `Cancelled`
  - `Paid`
  - `Pending Payment`
  - `Stopped`

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

- [ClaimPaymentSummaryChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object in API version 63.0 and later.
