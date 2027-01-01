---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa602f1d8d29e0b0c22ba89346bf8413763fef20ca7876057b9902a64e5a5ae0
title: Draft Quote Sharing Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_draft_quote_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_draft_quote_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c09d0718899c0720682076fab4a43d924e1bd63570879efab1b9f2ff29e4629
description: Review the components that generate a quote PDF, prepare the email, and give your sales reps access to Draft Quote Sharing.
products:
  - Revenue Cloud
release: "264"
---
# Draft Quote Sharing Components

Review the components that generate a quote PDF, prepare the email, and give your sales reps access to Draft Quote Sharing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Installed Components

These components connect the quote record to PDF generation and email sharing.

  
| Component | Name | Description |
| --- | --- | --- |
| Quick action | Email Draft Quote | Starts the installed flow from a quote record |
| Screen flow | Send Email with Draft Quote PDF | Generates or reuses the quote PDF and presents an editable email with the PDF attached and the To field prefilled |
| Email template | Included email template | Supplies the default subject and message. You can change the email template with a flow input. |
| Permission set | Share Draft Quote | Provides access to the installed draft quote sharing components |
| Lightning web components and Apex classes | Draft quote sharing components | Supports template selection, PDF generation, email composition, and sending |

The PDF uses a Salesforce Classic quote template. The quote template is separate from the email template included with the bundle.