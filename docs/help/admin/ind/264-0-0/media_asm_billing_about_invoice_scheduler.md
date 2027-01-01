---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35592126405304cf4931031d849143c5b4275acc2685d73b025be44de4f8b575
title: Set Up Invoice Scheduler for Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_billing_about_invoice_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_billing_about_invoice_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5ebbd866bbcfd8a07a776a0f69c444881daa99a270a13fd5316dae93cfe137b
description: Setting up an invoice scheduler enables Advertising Sales Management to automatically generate invoices for your billable order products.
products:
  - Media
release: "264"
---
# Set Up Invoice Scheduler for Advertising Sales Management

Setting up an invoice scheduler enables Advertising Sales Management to automatically generate invoices for your billable order products.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

An invoice scheduler uses an invoice run to evaluate whether - and when - an order product gets invoiced. By default, the invoices are created and posted within Advertising Sales Management. However, it is possible to install and configure a PDF generation and delivery tool such as DocuSign, to automatically send the generated invoices to customers as a PDF email attachment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note If there are invoice lines in a draft invoice, then either Cancel or Post the invoice. Do not manually change the status of the invoice line.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note Custom picklist values in the Billing Frequency field are not supported and will prevent invoices from being generated. For a list of supported values, see [Billing Frequency](https://help.salesforce.com/s/articleView?id=sales.blng_billing_frequency.htm&type=5&language=en_US).

For an invoice to be generated, ensure that the following requirements are met:

- The order product must be activated.
- The following fields must be populated for the order product:
    
    - Charge Type
    - Billing Rule
    - Tax Rule
    - Revenue Recognition Rule
    - Hold Billing Field (value must be set to 'No')
    - Next Billing Date
    - Billable Unit Price
    - Invoice Run Processing Status (must be set to 'Pending Billing')
- If the value of the Charge Type field for the Order Line Item is set to Recurring or One-Time, and the Billing Frequency is not Invoice Plan, and the value of the field Pending Billing Amount (without tax) is 0, then no invoice is generated.
- If a line is taxable, the value of the Tax Calculation Status field must be Complete.
- If you're using an invoice scheduler, ensure that:
    
    - The Currency is the same as on the order, or that the Include All Currencies option is selected.
    - The target Date is on or after the Next Billing Date or the Override Next Billing Date on the Order Product.
    - The Batch includes the Batch on the Order. If the value of the Batch field is null, then the invoice scheduler only picks up Orders with a null Batch field.

When your invoice scheduler hits its target, it creates an invoice run. An invoice run searches for all eligible order products. If an unbilled order product matches the invoice run criteria, then it is included in the next invoice. Salesforce Billing stores Invoice Run criteria as a record in the Invoice Run Related List. After your invoice run has evaluated all the available order products, it generates an invoice based on the billing data of the order products eligible for invoicing.

## See Also

[Manage Your Invoices with Salesforce Billing in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_use_salesforce_billing.htm&release=264.0.0&type=5 "Salesforce Billing integrates with Advertising Sales Management to facilitate timely and seamless billing for your services.")

[Invoice Schedulers for Automating Invoice Creation](https://help.salesforce.com/s/articleView?id=sales.blng_invoice_sched.htm&type=5&language=en_US)