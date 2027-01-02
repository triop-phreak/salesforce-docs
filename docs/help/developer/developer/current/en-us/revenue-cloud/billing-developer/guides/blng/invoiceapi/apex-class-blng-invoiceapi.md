---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 45da06151c37dcd2d55f3d74e57a289fd9510728f88a5f7af22e1ad71c500ca5
title: InvoiceAPI Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/billing-developer/guides/blng/invoiceapi/apex-class-blng-invoiceapi.md
canonical_url: https://developer.salesforce.com/docs/revenue/billing-developer/guide/apex-class-blng-invoiceapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce43a89ae483a733dc4519b8316a1f2b4fac0836c817002675fa9002d5e16a67
products:
  - Salesforce Billing
---

# InvoiceAPI Class

Global API Apex class for Salesforce Billing. Contains methods that you can call to cancel and rebill an invoice, or to credit an invoice.

## Namespace

blng

## Usage

The `InvoiceAPI` class contains the `creditInvoice` method, which can be used to cancel and rebill an invoice, or to credit an invoice for a specified invoice ID.

-   **[InvoiceAPI Methods](#invoiceapi-methods)**  


    Learn more about the methods available with the InvoiceAPI class.


## InvoiceAPI Methods

Learn more about the methods available with the InvoiceAPI class.

The `InvoiceAPI` class includes these methods.

-   **[creditInvoice(invoiceId, action)](#creditinvoiceinvoiceid-action)**  


    Use this method to cancel or rebill an invoice, or to credit an invoice.


### creditInvoice(invoiceId, action)

Use this method to cancel or rebill an invoice, or to credit an invoice.

#### Signature

`global static String creditInvoice(Id invoiceId, String action)`



#### Parameters

**_invoiceId_:** Type: String ID of the invoice.

**_action_:** Type: String

Action to perform against the invoice. For example, `Credit` or `Cancel and Rebill`.

Valid values are:

-   `Credit`—The invoice must be in the `Posted` status.
-   `Cancel and Rebill`—

    If the invoice is in `Posted` status, then this action creates a credit note equal to the invoice’s total balance. The credit note contains credit note lines that are allocated in full to each of the invoice lines. This action also reverts the billing fields of an order product to their previous values. The status of the invoice is changed to `Rebilled`.

    If the invoice is in `Draft` status, then Salesforce Billing sets the status to `Cancelled` for the invoice and all invoice lines. This action also sets the**Invoice Run Processing Status** field of the order products to `Pending Billing` status.

    See [Cancel and Rebill an Invoice](https://help.salesforce.com/s/articleView?id=sales.blng_cancel_and_rebill.htm&type=5).


#### Return Value

Type: String

#### Usage

Keep these considerations in mind when using this method.

-   The invoice must not have any allocations before the credit invoice action is requested.
-   The associated CreditNote, CreditNoteLine, and CreditNoteAllocation records are created against the posted invoice for both `Credit` and `Cancel and Rebill` actions. The status of the invoice is changed to `Credited`.

For more information about Cancel and Rebill, as well as Credit actions, see [Issuing Credits](https://help.salesforce.com/s/articleView?id=sales.blng_credit_notes.htm).

#### Example


```nolang
blng.InvoiceAPI.creditInvoice('aF15t000000GmjKCAS', 'Cancel and Rebill');

```


```nolang
blng.InvoiceAPI.creditInvoice('aF15t000000GmjKCAS', 'Credit');

```

