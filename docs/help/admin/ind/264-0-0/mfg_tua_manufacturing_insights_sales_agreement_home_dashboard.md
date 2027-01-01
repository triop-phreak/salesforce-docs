---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 329d02b55f63f7d0d17d02c81e581f1e1a55c699b9e8e2ce26088a1797a4d2f0
title: Sales Agreement Home (Embedded)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_manufacturing_insights_sales_agreement_home_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_manufacturing_insights_sales_agreement_home_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 916bd39ebe3f90615890aea9fdb6bd39e646ee205011bed7c6ccf5c871436c63
description: Use the Sales Agreement Home dashboard, embedded on the Sales Agreement record, to monitor the performance of a single agreement at the product level and ensure contract terms are being met. This dashboard gives key account managers the granular visibility needed to identify which products are underperforming, whether purchase intervals are being maintained, and whether pricing deviations are contributing to margin erosion.
products:
  - Manufacturing
release: "264"
---
# Sales Agreement Home (Embedded)

Use the Sales Agreement Home dashboard, embedded on the Sales Agreement record, to monitor the performance of a single agreement at the product level and ensure contract terms are being met. This dashboard gives key account managers the granular visibility needed to identify which products are underperforming, whether purchase intervals are being maintained, and whether pricing deviations are contributing to margin erosion.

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

Filter by product, schedule period, and date range to isolate performance for specific line items within the agreement.

- The Product Performance Rank section identifies the highest and lowest performing products within the agreement based on Actual vs. Planned quantity, helping key account managers quickly pinpoint where demand shortfalls are occurring.
- The Schedule Adherence section measures whether the customer is purchasing at the agreed-upon intervals, flagging periods where buying patterns deviate from the contract schedule.
- The Forecast Accuracy section compares the original planned quantities against current buying patterns, showing how reliable the initial forecast has been over the life of the agreement.
- The Unit Price Variance section tracks whether products are being sold at, above, or below the negotiated contract price, enabling early detection of pricing discrepancies that erode margin.

Next Best Actions: Review Product Performance Rank before each order cycle to identify products that need demand generation support or increased account engagement. Use Unit Price Variance to catch and correct pricing deviations early, before they compound across multiple periods and erode margin.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example On Rayler Parts' "Premium Components 2026" agreement ($890K planned), the Sales Agreement Home shows Engine Brackets at the bottom of the Product Performance Rank with Schedule Adherence of 64%, meaning the customer is purchasing well below the agreed cadence. Unit Price Variance shows Engine Brackets are being sold at $0.40 below the negotiated price. The key account manager flags the pricing discrepancy to the pricing team and initiates a schedule recovery discussion with the account.

## Key Metrics

  
| Metric | Description | Calculation |
| --- | --- | --- |
| Product Performance Rank | Identifies highest and lowest performing products in an agreement. | Rank by $(Actual Quantity / Planned Quantity)$ |
| Schedule Adherence | Measures if the customer is buying at the agreed-upon intervals. | $(Actual Qty in Period / Planned Qty in Period)$ |
| Forecast Accuracy | Reliability of initial forecast vs. current buying patterns. | $1 - ( Planned Qty - Actual Qty)$/ Planned Qty |
| Unit Price Variance | Tracks if sale price deviates from negotiated price. | $Actual Unit Price - Negotiated Unit Price$ |