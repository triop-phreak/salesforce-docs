---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d726fed185ec6fd5071e5b9e054660e0973c3aa04f4cc56fdaf67cfd150d9f3a
title: Inbound Payments in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_inbound_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 975bfbf1b5b153db5b96f3c1e0521594f03f6f882752bb528d1efbf7afd564a0
description: Collect fees for services such as licenses, permits, and inspections with a fully integrated payments experience.
products:
  - Public Sector
release: "264"
---
# Inbound Payments in Public Sector

Collect fees for services such as licenses, permits, and inspections with a fully integrated payments experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Inbound Payments combines Salesforce Payments and Revenue Cloud Billing so that your agency can assess fees, generate invoices, and manage payments in a single workflow.

Without an integrated payments experience, agencies collect fees through disparate systems or in-person processing, which disconnects payments from application records. With Inbound Payments, agencies control financial transactions directly in Salesforce. This integration links payments to specific requests, reduces disputes, and lets compliance officers verify payment completion before they authorize services.

Inbound Payments provides these capabilities.

- Define services and fees: Admins create a service and fee catalog by using Product Catalog Management.
- Generate invoices: Salesforce generates an invoice when a Regulatory Transaction Fee becomes due.
- Accept multiple payment methods: Agencies accept payments through native Stripe and Adyen gateway integrations, or they develop custom gateway integrations for credit cards, digital wallets, or ACH.
- Support flexible payments: Constituents consolidate multiple fees into a single transaction, or they pay a single fee partially across multiple transactions. Installment payments depend on your payment gateway provider.
- Reconcile transactions: When Salesforce captures a payment, it updates the related fee and invoice records automatically.
- Manage disputes and refunds: Constituents initiate disputes from the portal, and agency employees resolve those disputes from the fee record. Use the Recompute API to process fee adjustments and refunds.
- Pay fees online: Constituents use a secure digital portal to view eligible fees, add fees to a cart, choose payment amounts, and review transaction history and receipts.

Inbound Payments uses Revenue Cloud Billing to generate invoices, create credit memos, and apply payments to invoices. For more information, see [Revenue Cloud Billing](https://help.salesforce.com/s/articleView?id=ind.billing.htm&type=5&language=en_US).

- **[Set Up Inbound Payments](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_setup.htm&release=264.0.0&type=5)**  
    Configure licenses, org preferences, access, and Experience Cloud components so that agency employees can process fees and constituents can pay them.
- **[Manage Fees and Invoices](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_manage_fees.htm&release=264.0.0&type=5)**  
    Generate invoices, reconcile payments, process adjustments and refunds, and resolve disputes from the Regulatory Transaction Fee record.
- **[Inbound Payments Reference](https://help.salesforce.com/s/articleView?id=ind.psc_inbound_payments_reference.htm&release=264.0.0&type=5)**  
    Review limitations, key behaviors, and reference information for Inbound Payments.