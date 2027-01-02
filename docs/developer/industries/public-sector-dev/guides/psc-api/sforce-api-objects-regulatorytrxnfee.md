---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 914ed8b59e4726b58ad95833882d71d09707d40edba73519c3a14cd4ef34ce9b
title: RegulatoryTrxnFee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/sforce-api-objects-regulatorytrxnfee.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/sforce-api-objects-regulatorytrxnfee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7b2ef1e075ed169da9c54e03134ab5f167a118ec112a13311d580ae2e245fcf
products:
  - Public Sector
---

# RegulatoryTrxnFee

Represents the association of regulatory transaction fees with your applications, inspections, or violations. This object is available in API version 51.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The business or personal account that the fee is calculated for.

### BillingContact

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The designated billing contact for a business account.

### CalculationDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date when the fee is calculated.

### Comments

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Details about the fee.

### Description

-   **Type**: textarea
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The description of the regulatory transaction fee.

### DueAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount that is due.

### DueDate

-   **Type**: dateTime
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The date the fee must be paid by.

### InvoicingStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The invoicing status of the fee.
-   **Possible values**:

    -   `Invoiced and Posted`
    -   `Not Invoiced`

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date that a user referenced this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The most recent date that a user viewed this record.

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: Name of the fee.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: ID of the owner of the record.

### PaidAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The amount that is paid.

### ParentRecordId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent record such as the application, inspection, violation, or license that the fee is calculated for.

    The new Nillable property is available in API version 59.0 and later.


### ParentRegulatoryTrxnFee

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The parent regulatory transaction fee that was disputed, cancelled, or refunded.

### RefundAmount

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The refund amount.

### Status

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the fee.
-   **Possible values**:

    -   `CANCELED`
    -   `DRAFT`
    -   `DUE`
    -   `PAID`
    -   `PARTIALLY_PAID`
    -   `PARTIALLY_REFUNDED`
    -   `REFUNDED`
    -   `REFUND_FAILED`

### TotalFeeAmount

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The sum of the fee.

## Associated Objects

This object has the following associated objects. Unless noted, they’re available in the same API version as this object.

- [RegulatoryTrxnFeeFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed is available for the object.

- [RegulatoryTrxnFeeHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for the object.

- [RegulatoryTrnxFeeOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [RegulatoryTrxnFeeShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

