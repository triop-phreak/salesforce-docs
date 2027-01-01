---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 519f04cfa0bc30bcfe7c750ca96628b1a2e8ea1de035dc586417a5e34f918d16
title: Quote Template Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/quotes_template_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.quotes_template_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68d7a2b21da790de4200a8acfb540a56cde1c52ee7eac7f49977316bd4fe0e28
description: If you’re working with quote templates, review details about quote template fields.
products:
  - Sales Cloud
release: "264"
---
# Quote Template Fields

If you’re working with quote templates, review details about quote template fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">In Sales, also available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note To help you understand the information that you get when you select fields for your template, the Template Field Name column in the following table provides additional information that doesn’t appear on PDFs that are created from the template.

   
| Object | Object Field | Template Field Name | PDF Field Name |
| --- | --- | --- | --- |
| User | First Name, Last Name | Prepared By (Name) | Prepared By |
| User | Email | Prepared By (Email) | E-mail |
| User | Phone | Prepared By (Phone) | Phone |
| User | Fax | Prepared By (Fax) | Fax |
| Company Information | Address | Organization (Address) | Company Address |
| Quote Documents | Hidden. The date when the PDF was generated and saved in the quote documents object. | Quote PDF (Created Date) | Created Date |

#### See Also

- [Create, Preview, and Activate Quote Templates](https://help.salesforce.com/s/articleView?id=sales.quotes_template_create.htm&release=264.0.0&type=5 "Define the look of your company’s quote PDFs by creating templates that your sales reps can choose when they create quote PDFs.")