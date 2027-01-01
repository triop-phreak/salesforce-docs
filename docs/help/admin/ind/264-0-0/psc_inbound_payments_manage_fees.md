---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23db1c260352d3a89061c614feaa6667f5b82d92bbe3d4512b951f5c3af102ce
title: Manage Fees and Invoices
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments_manage_fees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_manage_fees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d12114a9e2550c8351dd5ecffeefdca059d362f145f4759acdedad332ca7a5bd
description: Generate invoices, reconcile payments, process adjustments and refunds, and resolve disputes from the Regulatory Transaction Fee record.
products:
  - Public Sector
release: "264"
---
# Manage Fees and Invoices

Generate invoices, reconcile payments, process adjustments and refunds, and resolve disputes from the Regulatory Transaction Fee record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Invoices are the source of truth for payments in Inbound Payments. Generate an invoice from a Regulatory Transaction Fee before a constituent can pay it. Salesforce automatically reconciles constituent payments with fees and invoices, giving instant visibility for agency staff into accurate payment statuses without manual work.

- **[Generate an Invoice for a Regulatory Transaction Fee](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_generate_invoices.htm&release=264.0.0&type=5)**  
    Generate and post an invoice from a Regulatory Transaction Fee so that a constituent can pay the fee.
- **[How Payment Reconciliation Works](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_reconciliation.htm&release=264.0.0&type=5)**  
    Reconciliation links a captured payment back to the invoice and the fee that it belongs to.
- **[Reconcile a Payment Manually](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_manual_reconciliation.htm&release=264.0.0&type=5)**  
    Reconcile a payment by hand when the out-of-the-box subscriber can't process a PaymentIntentEvent.
- **[Manage Fee Adjustments and Refunds](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_adjustments_refunds.htm&release=264.0.0&type=5)**  
    Correct inaccurate fees and address overpayments, duplicate payments, and changes to the underlying service.
- **[Manage Payment Disputes](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_disputes.htm&release=264.0.0&type=5)**  
    Review and resolve the disputes that constituents raise against their fees.
- **[Monitor Payments in the Payments App](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_monitor.htm&release=264.0.0&type=5)**  
    Review transaction status and troubleshoot payment issues in the Payments app.