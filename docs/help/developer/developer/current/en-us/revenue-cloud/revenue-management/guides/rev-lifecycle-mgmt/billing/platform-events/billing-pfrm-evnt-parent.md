---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1249426a655f5303be732ea694a7f721ac405df7643a93f49a009be42a9412b1
title: Billing Platform Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/platform-events/billing-pfrm-evnt-parent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-pfrm-evnt-parent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ea080ceef50f46f121bae37c0b363c97b54988cf10903131b9a0a11ebd9bd1c0
products:
  - Revenue Cloud
---

# Billing Platform Events

Salesforce publishes standard platform events in response to an action that occurred in the org or to report errors. For example, the InvoiceProcessedEvent platform event sends notification to the customer when the billing invoice activity is complete. You can subscribe to a standard platform event by using the subscription mechanism that the event supports.

-   **[BillingScheduleCreatedEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-billingschedulecreatedevent.md)**  


    Notifies subscribers when the `/commerce/invoicing/billing-schedules/actions/create` request is complete. This object is available in API version 63.0 and later.

-   **[CreditInvoiceProcessedEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-creditinvoiceprocessedevent.md)**  


    Represents the notification to the customers after the process initiated by the `/commerce/invoicing/invoices/{invoiceId}/actions/credit` request is complete. This object is available in API version 62.0 and later.

-   **[CreditMemoProcessedEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-creditmemoprocessedevent.md)**  


    Represents the notification to the customers after the process initiated by the `/commerce/invoicing/credit-memos` request is complete. This object is available in API version 62.0 and later.

-   **[InvoiceProcessedEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-invoiceprocessedevent.md)**  


    Represents the notification to the customers after the process started by the `/commerce/billing/invoices` request is complete. The process groups billing schedules by grouping keys and creates one invoice per grouping key. The `InvoiceProcessedEvent` platform event is a top-level object that contains a list of `InvoiceProcessedDetailEvents` platform events, where each detail event represents an attempt to create one invoice. This object is available in API version 62.0 and later.

-   **[NegInvcLineProcessedEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-neginvclineprocessedevent.md)**  


    Represents the notification to the customers when a negative invoice line is converted to a credit memo This object is available in API version 62.0 and later.

-   **[SequenceAssignedEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-sequenceassignedevent.md)**  


    Represents the notification to customers about the assignment of a sequence to a target record. This process is initiated by the `/sequences/actions/assign` request. This object is available in API version 65.0 and later.

-   **[VoidInvoiceProcessedEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-voidinvoiceprocessedevent.md)**  


    Represents the notification to the customers after the process started by the `/commerce/invoicing/invoices/{invoiceId}/actions/void` request is complete. The request attempts to void an invoice by crediting an invoice and changing its status to `Voided`, which prevents further changes. This object is available in API version 62.0 and later.


