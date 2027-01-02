---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f5113039856e7aa44a7d5eb5d6eb6e7d43289b5efe60b433cdc7f48fe59826d9
title: ConnectApi Input Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/billing-apex-input-classes.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/billing-apex-input-classes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 055084a19d550f9cb285d7b0886148906c090e59c9a9701c91a490a67abb827f
products:
  - Revenue Cloud
---

# ConnectApi Input Classes

Billing includes these Apex input classes.

-   **[ConnectApi.ApplicationsRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-apply-application.md)**  


    Connect API representation of an application item input request for credit memo apply api

-   **[ConnectApi.BillingAddressRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-address.md)**  


    Input representation of the details of an address.

-   **[ConnectApi.BillingScheduleRecoveryInputRepresentation](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-billing-schedule-recovery.md)**  


    Input representation of the details of the billing schedules to recover the associated invoice.

-   **[ConnectApi.ConvertNegativeInvoiceLinesInputRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-convert-negative-invoice-lines.md)**  


    Input representation of the request details to convert a negative invoice line into a credit.

-   **[ConnectApi.CreditDetailsApplyInput](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-line-application.md)**  


    Input representation of the request to specify one or more applications to apply a credit memo line for, with each application representing an invoice line.

-   **[ConnectApi.CreditInvoiceInputRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-invoice.md)**  


    Input representation of the details of the request to create a credit memo.

-   **[ConnectApi.CreditInvoiceInvoiceLine](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-invoice-invoice-line.md)**  


    Input representation of the details of the invoice lines to be credited.

-   **[ConnectApi.CreditInvoiceInvoiceLineTax](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-invoice-invoice-line-tax.md)**  


    Input representation of the details of the tax lines to be created manually for the invoice line.

-   **[ConnectApi.CreditMemoAddressesInputRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-addresses.md)**  


    Input representation of the details of the billing and shipping addresses.

-   **[ConnectApi.CreditMemoApplyInputRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-apply.md)**  


    Input representation of the request to apply a credit memo to an invoice.

-   **[ConnectApi.CreditMemoLineApplyInput](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-line-apply.md)**  


    Input representation of the details of the request to apply a credit memo line to an invoice line.

-   **[ConnectApi.CreditMemoLineUnapplyInput](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-line-unapply.md)**  


    Input representation of the details of the request to unapply a credit memo line from an invoice line.

-   **[ConnectApi.CreditMemoUnapplyInputRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-unapply.md)**  


    Input representation of the request to unapply a credit memo from an invoice.

-   **[ConnectApi.InvoiceDraftToPostedInputRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-invoice-draft-to-posted.md)**  


    Input representation of the details of the draft invoice that’s posted.

-   **[ConnectApi.InvoiceInputRepresentation](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-invoice.md)**  


    Input representation of the details of the billing schedule.

-   **[ConnectApi.PaymentLineApplyRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-payment-line-apply.md)**  


    Input representation of the payment line details. This representation covers details on allocation of a payment to a specific invoice line. It also provides additional context through optional fields, such as associated account and effective date.

-   **[ConnectApi.PaymentLineUnapplyRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-payment-line-unapply.md)**  


    Input representation of the payment line details. This representation covers fields that you can specify to revert a payment line application.

-   **[ConnectApi.RefundLineApplyRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-refund-line-apply.md)**  


    Input representation of the details of a transaction refund request. This representation outlines the properties of a refund, including the refund amount and ID of the payment or credit memo record that the refund is applied to.

-   **[ConnectApi.SequenceGapReconciliationInputRepresentation](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-sequence-gap-reconciliation.md)**  


    The details of the input used to identify and reconcile gaps in sequence values based on the sequence policy or target object.

-   **[ConnectApi.SequencesAssignmentInputRepresentation](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-sequences-assignment.md)**  


    The details of the target objects to which the sequence pattern values are assigned.

-   **[ConnectApi.StandaloneCreditMemoChargeInputRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-standalone-credit-memo-charge.md)**  


    Input representation of the details of the charge lines of a credit memo.

-   **[ConnectApi.StandaloneCreditMemoInputRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-standalone-credit-memo.md)**  


    Input representation of the details required to create a standalone credit memo.

-   **[ConnectApi.StandaloneCreditMemoTaxInputRequest](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-standalone-credit-memo-tax.md)**  


    Connect API representation of Tax input request

-   **[ConnectApi.VoidPostedCreditMemoInputRepresentation](https://developer.salesforce.com/docs/revenue/ns-connectapi/input-classes/apex-connectapi-input-void-posted-credit-memo.md)**  


    Input representation of the details of a credit memo to be voided.


