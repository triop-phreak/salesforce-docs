---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34b4339b957fb071162c806ed55bf03693638a5aad1bd622afb89d2a42d34e66
title: Document Transaction Types (DTT) (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_document_transaction_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_document_transaction_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e165d96de17def2ae0ba4daf6446933679d377d4ab8473539c02dab9bacf82cf
description: Determine how the Consumer Goods Cloud offline mobile app processes a document, including whether the driver collects payment or the type of printed document. DTT is an attribute in Order Template and for delivery documents, it’s integrated into the Enterprise Resource Planning (ERP) system.
products:
  - Consumer Goods
release: "264"
---
# Document Transaction Types (DTT) (Enhanced Model)

Determine how the Consumer Goods Cloud offline mobile app processes a document, including whether the driver collects payment or the type of printed document. DTT is an attribute in Order Template and for delivery documents, it’s integrated into the Enterprise Resource Planning (ERP) system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

## DTT Options

Here are the various DTT options, categorized based on their Document Type that you can configure as needed.

- - For Document Type - Delivery
        - Delivery Cash Invoice (CashInvoice): Creates an invoice where the driver collects payment.
        - Delivery Credit Invoice (CreditInvoice): Creates an invoice where no payment collection is required.
        - Non Valuated Delivery Note (ValuatedDeliveryNote): Creates a delivery note with pricing as confirmation. The legal invoice is created from the ERP.
        - Valuated Delivery Note (NonValuatedDeliveryNote): Creates a delivery note with products and quantities but no pricing. The legal invoice is created from the ERP.
            
            When you use Valuated Delivery Note or Non Valuated Delivery Note as the Document Transaction Types, the driver can’t see the payment related fields in the delivery document header.
- For Document Type - Order Entry
    - Cash Order (CashOrder): Creates an order confirmation and the user collects the payment.
    - Credit Order (CreditOrder): Creates an order confirmation with no payment collection.
    - No Payment Order (NoPaymentOrder): Creates orders that aren’t payment relevant.
    - Van Sales Cash Invoice (VanSalesCashInvoice): Creates van sales orders where the driver collects payment.
    - Van Sales No Payment Invoice (VanSalesNoPaymentInvoice): Creates van sales orders with no payment collection.
- For Document Type - Inventory
    - Cash Invoice (InvoiceCashInvoice): Creates invoice documents with payment collection for cash customers.
    - Credit Invoice (InvoiceCreditInvoice): Creates invoice documents with payment collection for credit customers that exceed the limit.
    - Credit Memo (CreditMemo): Creates a credit memo for returned products.
    - No Payment (NoPayment): Creates invoice documents that aren’t payment relevant.

## Customer Document TA Types

In certain markets, customers determine the type of printed document and whether cash collection is necessary. Use Customer Document TA Types in Order Template to override the Document Transaction Type (DTT) in Order Template with Document Transaction Type in Customer Extension.

If the Use\_Customer\_Document\_TA\_Type setting is No, then DTT is derived from Order Template.

If Use\_Customer\_Document\_TA\_Type setting is Yes and Document Type is

- Order Entry: Uses DTT in Order Document Transaction Type (Payer Role) in Account Extension.
- Invoice: Uses DTT in Invoice Document Transaction Type (Payer Role) in Account Extension.
- Delivery: Uses DTT in Delivery Document Transaction Type (Payer Role) in Account Extension.

DTT is set as empty if relevant Order Template or Customer Extension settings are empty.