---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 612272a5b46e9b07050d6d37234d325609a68c6c4eb10d48b61636e017cb5b85
title: Product Performance - Actual vs. Planned
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_product_performance_actual_vs_planned_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_product_performance_actual_vs_planned_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc24c8e4307e603081f579a3a52a719270edb48555f1b8f8d5e356008a62dc29
description: Use the Product Performance - Actual vs. Planned dashboard to measure how your products are performing against their planned demand and to pinpoint which accounts are causing the largest actual-to-plan gaps. This dashboard helps key account managers and demand planners find where demand realization is falling short and diagnose whether the cause is concentrated in specific accounts or periods.
products:
  - Manufacturing
release: "264"
---
# Product Performance - Actual vs. Planned

Use the Product Performance - Actual vs. Planned dashboard to measure how your products are performing against their planned demand and to pinpoint which accounts are causing the largest actual-to-plan gaps. This dashboard helps key account managers and demand planners find where demand realization is falling short and diagnose whether the cause is concentrated in specific accounts or periods.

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

Filter by account owner, account type, account name, parent account name, industry, account country, product family, and sales agreement. Toggle between product and product category, between quantity and revenue, and select a date range.

- The summary row shows the number of products, number of product categories, and total Actual Revenue for the selected filters.
- The How are the products doing against their planned demand? section ranks products by demand realization, making it easy to see which products are furthest below their planned demand.
- The Which accounts have caused maximum Actual vs. Planned Difference for the products? section is a product-by-account heatmap that highlights the account/product combinations contributing most to the demand shortfall.
- The When have I had the highest Actual vs. Planned Difference? section plots Actual vs. Planned Revenue, Planned Demand, and Actual Demand over time, so you can see which periods drove the largest gaps.

Next Best Actions: Start with the demand-realization ranking to find the products furthest below plan, then read across the heatmap to identify which accounts are responsible for each product's shortfall. Use the time-series view to confirm whether the gap is worsening before engaging those accounts on a recovery plan.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example For the current fiscal year, Rayler Parts' KAM sees 104 products across 5 categories with $510.6M actual revenue against $17.8B planned demand, an Actual vs. Planned Revenue gap of −$17.3B. The demand-realization ranking shows the weakest product at 15.5% realization, and the heatmap traces most of that shortfall to two accounts. The KAM opens recovery conversations focused on those accounts and that product line.

## Key Metrics

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Actual Revenue | Total realized revenue for the selected products and filters. | Sum of actual revenue for the selected period. |
| Planned Demand | Total planned demand for the selected products. | Sum of planned demand (quantity or revenue). |
| Actual Demand | Total realized demand for the selected products. | Sum of actual demand (quantity or revenue). |
| Actual vs. Planned Difference | Gap between actual and planned demand, by account and by period. | $Actual Demand - Planned Demand$ |