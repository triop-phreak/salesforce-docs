---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83952f87d05d1f1046e2cfb33323ccf908aae6ed366dbbb4809a29e62c5244aa
title: Send Invoices Through Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_pdf_document_delivery_through_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_pdf_document_delivery_through_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5a74f7c4299a518636a755517dabd1d9e515d139c8be86e099f2dd856a62f02
description: Ensure regional compliance by sending invoices through emails to your customers after the invoices are posted and before the payment due date. Customize your preferences at various levels in your Salesforce org to choose the way emails are delivered to your customers.
products:
  - Revenue Cloud
release: "264"
---
# Send Invoices Through Email

Ensure regional compliance by sending invoices through emails to your customers after the invoices are posted and before the payment due date. Customize your preferences at various levels in your Salesforce org to choose the way emails are delivered to your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the <span>Revenue Cloud</span> Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Sequence of Invoice Email Preferences

When you send invoice emails, the system looks for email preferences in this sequence:

- Billing Account record
- Legal Entity record
- Billing Settings page

If emails are sent based on the preferences on the Billing Settings page and the invoice PDF documents are already generated, the PDF documents are attached to the emails by default.

- **[Turn On Email Delivery of Invoices](https://help.salesforce.com/s/articleView?id=ind.billing_setup_email_delivery.htm&release=264.0.0&type=5)**  
    Send emails with invoice information along with invoice PDF documents to your customers.
- **[Define Invoice Email Delivery Configuration and Preferences](https://help.salesforce.com/s/articleView?id=ind.billing_invoices_email_prerequisites.htm&release=264.0.0&type=5)**  
    Before you send invoices to your customers through email, your Billing admin and Billing Operations user must complete certain tasks.
- **[Send Invoice Emails from Invoice Records](https://help.salesforce.com/s/articleView?id=ind.billing_invoice_document_email.htm&release=264.0.0&type=5)**  
    After invoice PDF documents are generated, send them to your customers through an email.
- **[Send Invoice Emails in Bulk from Invoice Batch Runs](https://help.salesforce.com/s/articleView?id=ind.billing_invc_document_delivery_for_invc_btch_runs.htm&release=264.0.0&type=5)**  
    After an invoice batch run completes and the invoice PDF documents are generated for the posted invoices of the invoice batch run, send invoice emails in bulk to your customers who opted for invoice delivery through email. Attach invoice PDF documents to the emails based on the selected preferences.