---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b678fddee42ba935a0b777bcb6fe46ae985a2da4b7e12525941329a99e4499fc
title: Share Draft Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_draft_quote_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_draft_quote_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c5d09aec65ac4550a40182893b0eb62b12f50e43691911554c761f49f1725dd
description: Generate a quote PDF and a prefilled email so that your sales reps can review the message and send the draft quote to a customer.
products:
  - Revenue Cloud
release: "264"
---
# Share Draft Quote

Generate a quote PDF and a prefilled email so that your sales reps can review the message and send the draft quote to a customer.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

The Draft Quote Sharing accelerator bundle prepares the quote PDF and email together, saving your sales reps from exporting a PDF and attaching it manually.

When a sales rep clicks Email Draft Quote, the accelerator generates a quote PDF if one doesn't exist. If a PDF already exists, the accelerator generates a new version only if any information on the quote or its line items has changed. Otherwise, it reuses the existing PDF.

The email To field is prefilled with the quote email address. If the quote email address isn't available, it uses the contact email address. When both addresses are available, the quote email address takes priority.

To fit your sales process, configure the email template, the quote template used for the PDF, or the flow. Changing a quote template or selecting a different quote template doesn't trigger PDF regeneration. The updated quote template applies the next time a PDF is generated. Edits in the email composer affect the individual message.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important Install and evaluate the accelerator in a sandbox before assigning it to your sales reps.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example A sales rep updates a draft quote for a cloud services subscription and clicks Email Draft Quote. The action generates a new PDF version and opens a message from the team's email template with the quote email address in the To field. The rep reviews the recipient, adds a review deadline to the message, and sends the PDF to the customer.

- **[Draft Quote Sharing Components](https://help.salesforce.com/s/articleView?id=ind.rev_acc_draft_quote_components.htm&release=264.0.0&type=5)**  
    Review the components that generate a quote PDF, prepare the email, and give your sales reps access to Draft Quote Sharing.
- **[Assign the Draft Quote Sharing Permission Set](https://help.salesforce.com/s/articleView?id=ind.rev_acc_assign_draft_quote_permset.htm&release=264.0.0&type=5)**  
    Give users who generate draft quote PDFs and send them to customers access to the Draft Quote Sharing permission set.
- **[Customize the Send Email with Draft Quote PDF Flow](https://help.salesforce.com/s/articleView?id=ind.rev_acc_config_draft_quote_flow.htm&release=264.0.0&type=5)**  
    Customize the flow to use the email templates and quote PDF templates specific to your requirements.