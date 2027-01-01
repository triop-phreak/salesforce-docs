---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ac3539fae7c2d041e62c95d6095a9a40c85a56f5914911dad7b5ab6235c88b2
title: Invoice Line Summary on Invoice Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_invoice_line_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_invoice_line_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23b6203d4cb02ad1a133ed2707529bd9253b2a3c995a7745d2f2cc09d3371bc9
description: See invoice lines grouped by product, including usage resources that belong to the same usage product. Invoice Line Summary rolls related lines into one hierarchy, so you can understand and explain one-time, recurring, usage, overage, and milestone charges without scanning the invoice line by line.
products:
  - Revenue Cloud
release: "264"
---
# Invoice Line Summary on Invoice Records

See invoice lines grouped by product, including usage resources that belong to the same usage product. Invoice Line Summary rolls related lines into one hierarchy, so you can understand and explain one-time, recurring, usage, overage, and milestone charges without scanning the invoice line by line.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

On an invoice record, open the **Invoice Line Summary** tab to see each product with its related charges. Open the **Invoice Lines** tab for the ungrouped list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If you don't see the **Invoice Line Summary** tab, ask your Salesforce admin to add the Invoice Line Summary component to the invoice page.

The summary includes:

- **Name**: Product, bundle, or usage resource, with related lines nested under the parent.
- **Charge Type**: Usage, One Time, Milestone Plan, Recurring - Termed, Recurring - Evergreen, or Other.
- **Invoice Line Start Date** and **Invoice Line End Date**: Billing period for the line.
- **Quantity**: Quantity billed on the line. Grouping rows leave quantity blank.
- **Charge Amount**, **Tax Amount**, and **Line Amount**: Amounts for the line.

![Invoice Line Summary tab on an invoice record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/billing/billing_invoice_line_summary_tab.png)

The summary bar shows **Total Amount**, **Total Tax**, and **Total with Tax** from the invoice. The totals stay the same when you hide or filter rows. Switch the summary bar between **Horizontal** and **Vertical**, or select **Auto** to match the available space.

## Review Products, Bundles, and Usage Resources

Invoice Line Summary groups invoice lines so that you can review a product and its related charges together.

- Bundle children nest under the parent invoice line.
- Two or more sibling lines for the same product appear under a product group.
- Usage resources that share an anchor billing schedule group nest under that usage product. When no anchor line exists, two or more floating usage lines for the same product appear under a usage product group. A single floating usage line stays at the top-level.
- Grouping rows show rolled-up amounts and the earliest start date and latest end date. Charge type and quantity stay blank.
- Milestone lines can show the milestone name, percentage, and completion date on the name. Usage lines can show usage charge details when you hover over **Charge Amount**.

## Filter and Hide Zero-Amount Rows

Select **Expand All** or **Collapse All** to open or close the product hierarchy. Use the column filters to find a product, charge type, date, quantity, or amount.

Turn on **Hide Zeros** to hide rows whose line amount is zero.