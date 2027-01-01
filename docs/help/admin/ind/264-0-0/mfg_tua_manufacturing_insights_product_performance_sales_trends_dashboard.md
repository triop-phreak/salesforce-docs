---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6dc0d15f4dc066aaa88694361524fcfe4476fbad14a27aa7502b61fc030cbd14
title: Product Performance - Sales Trends
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_product_performance_sales_trends_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_product_performance_sales_trends_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36aafb563e4bb3b1f7d2bac4b5d3161994d68da3912fddbca7fd3cea0de41414
description: Use the Product Performance - Sales Trends dashboard to identify your top-selling products, see how product sales are trending over time, and understand which accounts and agreements contribute most to a product's sales. This dashboard helps key account managers focus demand-generation effort on the products and relationships driving the most revenue.
products:
  - Manufacturing
release: "264"
---
# Product Performance - Sales Trends

Use the Product Performance - Sales Trends dashboard to identify your top-selling products, see how product sales are trending over time, and understand which accounts and agreements contribute most to a product's sales. This dashboard helps key account managers focus demand-generation effort on the products and relationships driving the most revenue.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              with Manufacturing and Data 360 enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

Filter by account owner, account type, parent account, account name, industry, account country, product family, and sales agreement. Toggle between product and product category, between quantity and revenue, and select a date range.

- The summary row shows the number of products, number of product categories, and Actual Revenue for the selected filters.
- The How are my products performing? section ranks products (or product categories) by actual quantity or revenue, letting you select products to compare their trends and plot actual revenue (or quantity) by month to reveal seasonality and momentum.
- The Top Accounts by Revenue and Top Agreements by Revenue sections rank the accounts and agreements driving the most sales for the selected products, with agreement bars colored by state (activated, cancelled, draft, expired).

Next Best Actions: Review the top-selling ranking each period and use the trend chart to catch products losing momentum before the decline shows up in totals. When a key product dips, use the Top Accounts and Top Agreements panels to see which relationships are driving the change and target them for demand-generation outreach.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Rayler Parts' KAM opens Product Performance - Sales Trends for the current year and sees 100 products across 4 categories generating $345.4M in actual revenue. The top-selling ranking shows the leading product at $12M, but its trend line has softened since June. The Top Accounts panel shows one account driving most of that product's sales, so the KAM schedules a demand-generation conversation with that account.

## Key Metrics

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Actual Revenue | Total realized revenue for the selected products and filters. | Sum of actual revenue for the selected period. |
| Top Selling Products | Products ranked by actual sales. | Rank by Actual Quantity or Actual Revenue (toggle). |
| Top Accounts by Revenue | Accounts driving the most sales for the selected products. | Rank accounts by Actual Revenue or Quantity (descending). |
| Top Agreements by Revenue | Agreements driving the most sales for the selected products. | Rank agreements by Actual Revenue or Quantity (descending). |