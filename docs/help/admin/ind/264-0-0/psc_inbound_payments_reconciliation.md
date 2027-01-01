---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7c9b3de95e8c479ab6e47f3fdf8d2855f72990e4b731e8be890288ff33baff4
title: How Payment Reconciliation Works
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_reconciliation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_reconciliation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c195c4e4e208ddb4c783e94dbd9b0d481d4ada9272f641baca76d650118e20a
description: Reconciliation links a captured payment back to the invoice and the fee that it belongs to.
products:
  - Public Sector
release: "264"
---
# How Payment Reconciliation Works

Reconciliation links a captured payment back to the invoice and the fee that it belongs to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

A constituent completes a payment through the Licenses and Permits site, or an agency employee processes a payment on their behalf. Salesforce Payments then captures the funds and publishes a PaymentIntentEvent. An out-of-the-box subscriber listens for this event and updates the related fee and invoice records without any custom code.

The subscriber performs these steps in order.

1. Salesforce Payments publishes a PaymentIntentEvent after a successful capture.
2. The subscriber reads the event and looks up the related Payment, Invoice, and Regulatory Transaction Fee records.
3. The subscriber creates a PaymentLineInvoice record that links the Payment to the Invoice.
4. The subscriber updates the Paid Amount field on the fee.
5. The subscriber sets the fee's Status to Paid for a full payment, or Partially Paid for a partial payment.
6. Salesforce sends in-app notifications to the agency user and the constituent.
7. The reconciled transaction appears in the Payments app for tracking and monitoring.