---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2410971ad13aea5c7bb6d2eac4fbdbc10b40752e120eba82b12ef6bb10bbf99
title: Considerations for Creating and Maintaining Price Books
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/pricebooks_considerations_for_creating.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.pricebooks_considerations_for_creating.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 655b89d10b305b36bc3a55b223a7d0419ad74a70a50ae2fbd03862de2d3d5f3f
description: Before you create a price book, consider a few key points.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Creating and Maintaining Price Books

Before you create a price book, consider a few key points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Products, product schedules, price books, and quotes available in: both Salesforce Classic and Lightning Experience</td><td class="slds-cell-wrap" style="vertical-align:top;">Orders available in Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Products, product schedules, price books, and orders available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td><td class="slds-cell-wrap" style="vertical-align:top;">Quotes available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

- To create a custom price book by cloning an existing price book, click **Clone** on the price book detail page.
- You can delete products from custom price books without affecting the original product listing or its entries in other price books. When you delete a product from the standard price book, the product is still available and active, but its standard price is deleted and removed from all custom price books. If you delete the product from the standard price book, and it’s still associated with any custom price books, click **OK** to remove it from all custom price books.
- You can add products, quote line items, or order products from a single price book only.
- To include a product on an opportunity, quote, or order, choose a price book that contains the product. The last price book that you used on an opportunity or quote is selected by default. To select a different price book, click **Choose Price Book** in the Products related list on an opportunity or the Quote Line Items related list on a quote. Choose Price Book appears when you have access to more than one price book. If you have access to more than one price book and the option isn’t visible, ask your administrator to add it to your page layout.
- If you change the price book for an opportunity that has products, all products are deleted from the Products related list, but the value in the opportunity’s Amount field remains.