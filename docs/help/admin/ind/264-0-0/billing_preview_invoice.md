---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aca50f25409ab2caa352678e68ee8f392c55a74a55fd3ac3f8662c160ee35243
title: Generate Invoice Previews and Preview PDF Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_preview_invoice.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_preview_invoice.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08258f14f62991a0e8588396e12c8c677859b8d51db261ed6623ba9510ab68c3
description: Generate invoice previews without generating an actual invoice and then generate PDF documents for the invoice previews. Share the PDF documents with your customers to reduce billing disputes.
products:
  - Revenue Cloud
release: "264"
---
# Generate Invoice Previews and Preview PDF Documents

Generate invoice previews without generating an actual invoice and then generate PDF documents for the invoice previews. Share the PDF documents with your customers to reduce billing disputes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Prerequisites

Before you generate invoice previews, make sure that your Billing admin completes the prerequisite steps.

- [Set up document generation for Billing](https://help.salesforce.com/s/articleView?id=ind.billing_setup_document_generation.htm&release=264.0.0&type=5 "Before Billing can create PDF documents for invoices, invoice previews, account statements, and other custom documents, enable server-side and batch document generation, then turn on Document Generation in Billing Settings. Batch document generation is required to generate invoice PDF documents from an invoice batch run.").
- To generate invoice previews for Quote records, create a procedure plan, and then use either the [Preview Invoices button](https://help.salesforce.com/s/articleView?id=ind.billing_preview_invoice.htm&release=264.0.0&type=5 "Generate invoice previews without generating an actual invoice and then generate PDF documents for the invoice previews. Share the PDF documents with your customers to reduce billing disputes.") or the [Invoice Preview API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_preview_invoices.htm).

## Limits

Before you generate invoice previews, consider these limits.

- You can generate invoice previews for a maximum of 200 billing schedules of accounts, orders, or billing schedule groups.
- Before generating PDF documents for invoice previews, review the [default limits for document generation requests](https://help.salesforce.com/s/articleView?id=ind.doc_gen_document_generation_limits_docgen_two.htm&language=en_US) and the [process for increasing the maximum number of content versions that are published per day](https://help.salesforce.com/s/articleView?id=000386874&type=1&language=en_US).

- **[Generate Invoice Previews for Orders and Accounts](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_preview_create.htm&release=264.0.0&type=5)**  
    Preview invoices for the next two billing periods of orders and accounts. Generate and download PDF documents of the invoice previews.
- **[Generate Invoice Previews for Billing Schedule Groups](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_preview_billing_schedule_groups.htm&release=264.0.0&type=5)**  
    Preview invoices for the next two billing periods of billing schedule groups.