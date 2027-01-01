---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b527d3655662c00a77d6933e62ae706a31c3b19f2f106036e40b4940fd71c74b
title: Considerations for Deleting Quotes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/quotes_del.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.quotes_del.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b7509302ef9995b8986ca43eee69e31b022ade45dfbd7acd094c86c51db1364
description: Before you delete a quote, it’s a good idea to understand how deleting a quote affects quote-related PDFs and syncing with opportunities.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Deleting Quotes

Before you delete a quote, it’s a good idea to understand how deleting a quote affects quote-related PDFs and syncing with opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">In Sales, also available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

- If you have the appropriate permissions, and you’re an admin, the quote owner, or someone above the quote owner in the organization role hierarchy, you can delete quotes.
- When you delete a quote, here’s what happens. All related PDFs, notes, and attachments are deleted. If the quote is synced with an opportunity, the record is removed from the opportunity’s Quotes related list. The deleted quote is moved to the Recycle Bin.
- If you restore a previously synced quote, it’s no longer synced with the opportunity.