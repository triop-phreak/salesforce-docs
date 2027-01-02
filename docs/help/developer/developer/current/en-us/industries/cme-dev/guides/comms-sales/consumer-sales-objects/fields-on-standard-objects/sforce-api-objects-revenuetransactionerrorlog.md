---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 69e117731f742beabab845203b63e2628619923cbc096f76906b4bce136d03fa
title: RevenueTransactionErrorLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/consumer-sales-objects/fields-on-standard-objects/sforce-api-objects-revenuetransactionerrorlog.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/sforce-api-objects-revenuetransactionerrorlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f8ba50cf3a0747d4d144ea0631c4ba98054b8399e3294a042d49f6de9c8815e
products:
  - Industry Solutions
---

# RevenueTransactionErrorLog

Each row represents information about errors that occurred while processing a request. The error record persists until another error with the same category, primary record, and, if necessary, related record occurs. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`

## Special Access Rules

The RevenueTransactionErrorLog object is available with CMERLMB2CAddOn license.

**See Also**  


-   [RevenueTransactionErrorLog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_revenuetransactionerrorlog.htm)

## Fields

### PrimaryRecord2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The ID of the record that’s associated with this error. This field is a polymorphic relationship field.
-   **Relationship Name**: PrimaryRecord2
-   **Refers To**: Account, CreditMemoInvApplication, CreditMemoLine, CreditMemoLineInvoiceLine, CreditMemoLineTax, DebitMemo, DebitMemoLine, InvoiceLine, InvoiceLineTax, LegalEntyAccountingPeriod, Order, PaymentLineInvoice, PaymentLineInvoiceLine, RefundLinePayment, WebCart

### RelatedRecord2Id

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort
-   **Description**: The ID of a record that can provide additional context about the error. For example, if `PrimaryRecordId` is the ID of an order, this field could be the ID of an invoice line. This field is a polymorphic relationship field.
-   **Relationship Name**: RelatedRecord2
-   **Refers To**: CartItem, CreditMemoLine, CreditMemoLineInvoiceLine, CreditMemoLineTax, DebitMemo, GeneralLedgerAccount, GeneralLedgerAcctAsgntRule, InvoiceLine, InvoiceLineTax, Payment, PaymentLineInvoice, PaymentLineInvoiceLine, Refund, RefundLinePayment

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [RevenueTransactionErrorLogChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [RevenueTransactionErrorLogFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [RevenueTransactionErrorLogHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.

- [RevenueTransactionErrorLogOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_ownersharingrule.htm)

    - : Sharing rules are available for the object.

- [RevenueTransactionErrorLogShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

