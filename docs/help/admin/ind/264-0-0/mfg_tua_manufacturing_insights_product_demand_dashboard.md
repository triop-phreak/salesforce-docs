---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f936541e929c93e7d38f9896ca08ce61b2ca30f9a508c9b6faf7dec910144ede
title: Product Demand
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_product_demand_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_product_demand_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be0d7d93ea360ac52d604d627b4fdcd3276fe48eb823b1c6203512c4cc290391
description: "Use the Product Demand dashboard to understand which products and accounts carry the highest planned and forecasted demand, so you can plan production capacity accordingly. The dashboard has two tabs: Planned Demand (demand committed through sales agreements) and Forecasted Demand (statistically projected demand)."
products:
  - Manufacturing
release: "264"
---
# Product Demand

Use the Product Demand dashboard to understand which products and accounts carry the highest planned and forecasted demand, so you can plan production capacity accordingly. The dashboard has two tabs: Planned Demand (demand committed through sales agreements) and Forecasted Demand (statistically projected demand).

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

Filter by account owner, account type, account name, parent account, industry, account country, product family, and sales agreement (plus forecast status on the Forecasted Demand tab). Toggle between product and product family, between planned quantity and planned revenue, and select a date range.

On the Planned Demand tab:

- The summary row shows the number of products, number of product categories, and total Planned Revenue.
- The How are products performing against plan? section ranks products by planned demand so you can see where committed volume concentrates.
- The How will the product's planned demand trend over time? and Past Performance of the Planned Demand sections plot planned demand forward and compare actual against planned revenue historically.
- The Top Accounts by Planned Revenue and Top Agreements by Planned Revenue sections rank the accounts and agreements carrying the most committed demand.

On the Forecasted Demand tab:

- The summary row shows the number of products, number of product categories, Gross Forecasted Demand, and Net Forecasted Demand.
- The What's the forecasted demand for my products? section ranks products by forecasted demand.
- The How will the product's forecast trend over time? and Past Performance of the Forecasted Demand sections plot the forecast forward and compare actual order revenue against forecast revenue historically.
- The Top Accounts by Forecasted Revenue and Top Agreements by Forecasted Revenue sections rank accounts and agreements by forecasted revenue, with the agreements panel toggling between sales agreements, orders, and opportunities.

Next Best Actions: Use the Planned Demand tab to align production capacity with committed volume, focusing on the top-ranked products and the accounts and agreements behind them. Use the Forecasted Demand tab to stress-test that plan against projected demand, and compare gross versus net forecasted demand to understand how much projected volume is expected to convert.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example For the current fiscal year, Rayler Parts' demand planner sees $17.8B in Planned Revenue across 104 products, with the top product carrying $317M of planned demand and one account leading the Top Accounts ranking at $11B. Switching to Forecasted Demand, the planner sees $7.5B gross and $6.5B net forecasted demand, and uses the gap to adjust the production plan for the products with the widest planned-to-forecast difference.

## Key Metrics

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Planned Revenue | Total committed demand revenue for the selected products. | Sum of planned revenue (or quantity) for active schedules. |
| Top Accounts by Planned Revenue | Accounts carrying the most committed or projected demand. | Rank accounts by Planned or Forecasted Revenue (descending). |
| Top Agreements by Planned Revenue | Agreements (or orders/opportunities) carrying the most committed or projected demand. | Rank by Planned or Forecasted Revenue (descending). |